import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { Box, Container, CircularProgress, Typography } from '@mui/material';
import Post from '../components/Post';
import postsData from '../mock/posts.json';

const POSTS_PER_PAGE = 10;

// NOTE: Mock API function that simulates backend pagination
const fetchPosts = async (page, searchQuery) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filteredPosts = [...postsData.posts];

  // TODO: Maybe enchance with queries like `from:`, `date:`, etc.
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
  const navigate = useNavigate();
  const searchParams = useSearch({ from: '/' });
  const searchQuery = searchParams.q || '';

  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const observerTarget = useRef(null);

  const handlePostClick = (postId) => {
    navigate({ to: `/post/${postId}` });
  };

  // Load posts when page or search query changes
  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      const { posts: newPosts, hasMore: more } = await fetchPosts(page, searchQuery);

      if (page === 1) {
        setPosts(newPosts);
      } else {
        setPosts((prev) => [...prev, ...newPosts]);
      }
      setHasMore(more);
      setLoading(false);
    };

    loadPosts();
  }, [page, searchQuery]);

  // Reset to page 1 when search query changes
  useEffect(() => {
    setPage(1);
    setPosts([]);
  }, [searchQuery]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, loading]);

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
        {posts.length === 0 && !loading ? (
          <Typography
            variant="body1"
            sx={{
              textAlign: 'center',
              mt: 4,
              color: 'text.secondary',
            }}
          >
            {searchQuery ? `No posts found for "${searchQuery}"` : 'No posts available'}
          </Typography>
        ) : (
          <>
            {posts.map((post) => (
              <Post
                key={post.id}
                title={post.title}
                content={post.content}
                posterName={post.authorName}
                posterAvatar={post.authorAvatar}
                posterRole={post.authorRole}
                date={post.createdAt}
                commentCount={post.commentCount}
                isPinned={post.isPinned}
                onClick={() => handlePostClick(post.id)}
              />
            ))}

            {/* Loading indicator */}
            {loading && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  py: 4,
                }}
              >
                <CircularProgress />
              </Box>
            )}

            {/* Intersection observer target */}
            {hasMore && !loading && (
              <Box
                ref={observerTarget}
                sx={{
                  height: 20,
                  mt: 2,
                }}
              />
            )}

            {/* End of results message */}
            {!hasMore && posts.length > 0 && (
              <Typography
                variant="body2"
                sx={{
                  textAlign: 'center',
                  py: 4,
                  color: 'text.secondary',
                }}
              >
                No more posts to load
              </Typography>
            )}
          </>
        )}
      </Container>
    </Box>
  );
};

export default Index;
