import { useState, useEffect, useRef } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Box, CircularProgress, Typography } from '@mui/material';
import Post from './Post';

/**
 * Reusable PostList component with infinite scroll
 * @param {Function} fetchPosts - Async function (page, searchQuery) => Promise<{ posts, hasMore }>
 * @param {string} searchQuery - Search query to filter posts
 * @param {string} emptyMessage - Message to display when no posts found
 */
const PostList = ({ fetchPosts, searchQuery = '', emptyMessage = 'No posts available' }) => {
  const navigate = useNavigate();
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
  }, [page, searchQuery, fetchPosts]);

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
    <>
      {posts.length === 0 && !loading ? (
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            mt: 4,
            color: 'text.secondary',
          }}
        >
          {searchQuery ? `No posts found for "${searchQuery}"` : emptyMessage}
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
    </>
  );
};

export default PostList;
