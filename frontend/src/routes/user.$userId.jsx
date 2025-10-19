import { useNavigate, useParams } from '@tanstack/react-router';
import { Box, Container, Typography, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useMemo } from 'react';
import Identicon from '../components/Identicon';
import Post from '../components/Post';
import RoleBadge from '../components/RoleBadge';
import { filterAndSortByDate } from '../utils/dataUtils';
import postsData from '../mock/posts.json';
import usersData from '../mock/users.json';

const UserMeta = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

const getUserPosts = (userId) => {
  return filterAndSortByDate(
    postsData.posts,
    { authorId: parseInt(userId) },
    'createdAt',
    'asc'
  );
};

const User = () => {
  // TODO: Special case for @me
  const { userId } = useParams({ strict: false });
  const navigate = useNavigate();
  console.log('User ID:', userId);

  const handlePostClick = (postId) => {
    navigate({ to: `/post/${postId}` });
  };
  const user = useMemo(() => {
    return usersData.users.find((user) => user.id === parseInt(userId));
  }, [userId]);
  
  const posts = useMemo(() => {
    return getUserPosts(userId);
  }, [userId]);

  // Sort posts: pinned first, then by date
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
            Posts: {posts.length} | Joined on {new Date(user.joinDate).toLocaleDateString()}
            </Typography>
          </Box>
        </UserMeta>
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
      </Container>
    </Box>
  );
};

export default User;
