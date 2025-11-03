import { useSearch } from '@tanstack/react-router';
import { Box, Container } from '@mui/material';
import PostList from '../components/PostList';
import postsData from '../mock/posts.json';

const POSTS_PER_PAGE = 10;

// NOTE: Mock API function that simulates backend pagination
const fetchPosts = async (page, searchQuery) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filteredPosts = [...postsData.posts];

  // TODO: Maybe enhance with queries like `from:`, `date:`, etc.
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredPosts = filteredPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query)
    );
  }

  // Calculate pagination
  const startIndex = (page - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);
  const hasMore = endIndex < filteredPosts.length;

  return { posts: paginatedPosts, hasMore };
};

const Index = () => {
  const searchParams = useSearch({ from: '/' });
  const searchQuery = searchParams.q || '';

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
        <PostList
          fetchPosts={fetchPosts}
          searchQuery={searchQuery}
        />
      </Container>
    </Box>
  );
};

export default Index;
