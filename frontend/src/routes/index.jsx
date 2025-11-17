import { useCallback, useState } from 'react';
import { useSearch } from '@tanstack/react-router';
import { Box, Container, Alert } from '@mui/material';
import PostList from '../components/PostList';
import { useApi } from '../hooks/useApi';
import { postsApi, publicFetch } from '../services/api';
import { useAuth } from '../context/AuthContext';

const POSTS_PER_PAGE = 10;

const Index = () => {
  const searchParams = useSearch({ from: '/' });
  const searchQuery = searchParams.q || '';
  const { apiCall } = useApi();
  const { isLoggedIn } = useAuth();
  const [error, setError] = useState(null);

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

  const fetchPosts = useCallback(async (page, searchQuery) => {
    try {
      setError(null);

      const params = {
        page,
        page_size: POSTS_PER_PAGE,
      };

      if (searchQuery) {
        params.search = searchQuery;
      }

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
      console.error('Failed to fetch posts:', err);
      setError(err.message || 'Failed to load posts. Please try again.');
      return { posts: [], hasMore: false };
    }
  }, [apiCall, isLoggedIn]);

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
        {error && (
          <Alert
            severity="error"
            onClose={() => setError(null)}
            sx={{ mb: 2 }}
          >
            {error}
          </Alert>
        )}
        <PostList
          fetchPosts={fetchPosts}
          searchQuery={searchQuery}
        />
      </Container>
    </Box>
  );
};

export default Index;
