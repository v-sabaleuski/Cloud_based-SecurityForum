import { useNavigate } from '@tanstack/react-router';
import { Box, Container } from '@mui/material';
import Post from '../components/Post';
import postsData from '../mock/posts.json';

const Index = () => {
  const navigate = useNavigate();

  const handlePostClick = (postId) => {
    navigate({ to: `/post/${postId}` });
  };

  // Sort posts: pinned first, then by date
  const sortedPosts = [...postsData.posts].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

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
        {sortedPosts.map((post) => (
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
      </Container>
    </Box>
  );
};

export default Index;
