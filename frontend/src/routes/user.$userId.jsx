import { useParams } from '@tanstack/react-router';
import { Box, Container, Typography, Paper, CircularProgress, Alert } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState, useEffect, useCallback } from 'react';
import Identicon from '../components/Identicon';
import PostList from '../components/PostList';
import RoleBadge from '../components/RoleBadge';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';
import { profilesApi, postsApi, publicFetch } from '../services/api';

const POSTS_PER_PAGE = 10;

const UserMeta = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

const User = () => {
  const { userId } = useParams({ strict: false });
  const { apiCall } = useApi();
  const { isLoggedIn } = useAuth();

  const [user, setUser] = useState(null);
  const [totalPosts, setTotalPosts] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        setError(null);

        let userData;

        if (isLoggedIn) {
          userData = await profilesApi.getById(apiCall, userId);
        } else {
          userData = await publicFetch(`/api/v1/profiles/${userId}/`);
        }

        const transformedUser = {
          id: userData.id,
          username: userData.user?.username || 'Unknown',
          avatar: userData.avatar_url || null,
          role: userData.role || 'user',
          joinDate: userData.user?.date_joined || new Date().toISOString(),
          bio: userData.bio || '',
        };

        setUser(transformedUser);

        const params = {
          author: userId,
          page: 1,
          page_size: 1,
        };

        let postsResponse;
        if (isLoggedIn) {
          postsResponse = await postsApi.getAll(apiCall, params);
        } else {
          const queryString = new URLSearchParams(params).toString();
          postsResponse = await publicFetch(`/api/v1/posts/?${queryString}`);
        }

        setTotalPosts(postsResponse.count || 0);

      } catch (err) {
        console.error('Failed to load user:', err);
        if (err.message.includes('404')) {
          setError('User not found');
        } else {
          setError(err.message || 'Failed to load user profile. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [userId, apiCall, isLoggedIn]);

  /**
   * Transform API post data to PostList component format
   */
  const transformPost = (post) => ({
    id: post.id,
    title: post.title,
    content: post.body,
    authorName: post.author?.username || 'Unknown',
    authorAvatar: post.author?.avatar_url || null,
    authorRole: post.author?.role || 'user',
    createdAt: post.created_at,
    commentCount: post.comment_count || 0,
    isPinned: post.is_pinned || false,
  });

  const fetchUserPosts = useCallback(async (page) => {
    try {
      const params = {
        author: userId,
        page,
        page_size: POSTS_PER_PAGE,
      };

      let response;

      if (isLoggedIn) {
        response = await postsApi.getAll(apiCall, params);
      } else {
        const queryString = new URLSearchParams(params).toString();
        response = await publicFetch(`/api/v1/posts/?${queryString}`);
      }

      const transformedPosts = response.results.map(transformPost);

      const hasMore = response.next !== null;

      return { posts: transformedPosts, hasMore };
    } catch (err) {
      console.error('Failed to fetch user posts:', err);
      return { posts: [], hasMore: false };
    }
  }, [userId, apiCall, isLoggedIn]);

  if (loading) {
    return (
      <Box
        sx={{
          width: '100%',
          minHeight: '100vh',
          py: 3,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          width: '100%',
          minHeight: '100vh',
          py: 3,
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            maxWidth: 1440,
            px: { xs: 2, sm: 3 },
          }}
        >
          <Alert severity="error">{error}</Alert>
        </Container>
      </Box>
    );
  }

  if (!user) {
    return (
      <Box
        sx={{
          width: '100%',
          minHeight: '100vh',
          py: 3,
        }}
      >
        <Container
          maxWidth={false}
          sx={{
            maxWidth: 1440,
            px: { xs: 2, sm: 3 },
          }}
        >
          <Typography variant="h5">User not found</Typography>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        py: 3,
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: 1440,
          px: { xs: 2, sm: 3 },
        }}
      >
        <UserMeta>
          <Identicon
            value={user.username}
            src={user.avatar}
            alt={user.username}
            size={64}
          />
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 0.5,
            justifyContent: 'space-between',
            width: '100%',
          }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
            }}>
              <Typography variant="h4" sx={{ fontWeight: 500 }}>
                {user.username}
              </Typography>
              <RoleBadge role={user.role} />
            </Box>
            <Typography variant="body1" color="text.secondary">
              Posts: {totalPosts} | Joined on {new Date(user.joinDate).toLocaleDateString()}
            </Typography>
          </Box>
        </UserMeta>

        <PostList
          fetchPosts={fetchUserPosts}
          emptyMessage={`${user.username} hasn't posted anything yet`}
        />
      </Container>
    </Box>
  );
};

export default User;
