import { useParams } from '@tanstack/react-router';
import { Box, Container, Typography, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useMemo, useCallback } from 'react';
import Identicon from '../components/Identicon';
import PostList from '../components/PostList';
import RoleBadge from '../components/RoleBadge';
import { filterAndSortByDate } from '../utils/dataUtils';
import postsData from '../mock/posts.json';
import usersData from '../mock/users.json';

const POSTS_PER_PAGE = 10;

const UserMeta = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

const User = () => {
  // TODO: Special case for @me
  const { userId } = useParams({ strict: false });

  const user = useMemo(() => {
    return usersData.users.find((user) => user.id === parseInt(userId));
  }, [userId]);

  // Fetch function for PostList component
  const fetchUserPosts = useCallback(async (page) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const allUserPosts = filterAndSortByDate(
      postsData.posts,
      { authorId: parseInt(userId) },
      'createdAt',
      'desc'
    );

    // Calculate pagination
    const startIndex = (page - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    const paginatedPosts = allUserPosts.slice(startIndex, endIndex);
    const hasMore = endIndex < allUserPosts.length;

    return { posts: paginatedPosts, hasMore };
  }, [userId]);

  const totalPosts = useMemo(() => {
    return postsData.posts.filter((post) => post.authorId === parseInt(userId)).length;
  }, [userId]);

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
