import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  IconButton,
  InputBase,
  CircularProgress,
  Alert,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MaterialSymbol from '../components/MaterialSymbol';
import Identicon from '../components/Identicon';
import RoleBadge from '../components/RoleBadge';
import MarkdownContent from '../components/MarkdownContent';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import { postsApi } from '../services/api';
import { FlexRow, BorderedPaper } from '../components/shared/StyledComponents';
import { ThreadHeader, ThreadTitle } from '../components/Thread';
import { PageContainer, BackButton } from '../components/shared/StyledComponents';
import { TimelineContainer, TimelineItem, TimelineIcon } from '../components/Timeline';

const PostBubble = styled(BorderedPaper)(({ theme }) => ({
  padding: theme.spacing(3),
  position: 'relative',
}));

const PostHeader = styled(FlexRow)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  flexWrap: 'wrap',
}));

const TitleInput = styled(InputBase)(({ theme }) => ({
  fontSize: '1.5rem',
  fontWeight: 600,
  marginBottom: theme.spacing(2),
  width: '100%',
  '& input': {
    padding: 0,
  },
}));

const ContentInput = styled(TextField)(({ theme }) => ({
  '& .MuiInputBase-root': {
    padding: 0,
    fontSize: '0.875rem',
  },
  '& .MuiInputBase-input': {
    padding: 0,
  },
  '& fieldset': {
    border: 'none',
  },
}));

const PreviewBubble = styled(BorderedPaper)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: theme.palette.action.hover,
  position: 'relative',
}));

const CreatePost = () => {
  const navigate = useNavigate();
  const { currentUser, isLoggedIn } = useAuth();
  const { apiCall } = useApi();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Redirect to login if not authenticated
   */
  useEffect(() => {
    if (!isLoggedIn) {
      navigate({ to: '/login', search: { redirect: '/create' } });
    }
  }, [isLoggedIn, navigate]);

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const postData = {
        title: title.trim(),
        body: content.trim(),
      };

      const createdPost = await postsApi.create(apiCall, postData);

      // Navigate to the newly created post
      navigate({ to: `/post/${createdPost.id}` });

    } catch (err) {
      console.error('Failed to create post:', err);
      setError(err.message || 'Failed to create post. Please try again.');
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate({ to: '/' });
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <PageContainer maxWidth="md">
      {/* Back Button */}
      <BackButton onClick={handleCancel}>
        <MaterialSymbol>arrow_back</MaterialSymbol>
      </BackButton>

      {/* Error Alert */}
      {error && (
        <Alert
          severity="error"
          onClose={() => setError(null)}
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      )}

      {/* Thread Header */}
      <ThreadHeader>
        <ThreadTitle>
          <MaterialSymbol sx={{ color: 'primary.main', fontSize: '28px' }}>
            edit
          </MaterialSymbol>
          <TitleInput
            placeholder="Post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={submitting}
            autoFocus
          />
        </ThreadTitle>
        <Typography variant="body2" color="text.secondary">
          Share your thoughts with the community
        </Typography>
      </ThreadHeader>

      {/* Timeline */}
      <TimelineContainer>
        {/* New Post */}
        <TimelineItem>
          <TimelineIcon sx={{ backgroundColor: 'primary.main', borderColor: 'primary.main' }}>
            <Identicon
              value={currentUser?.username || currentUser?.name || 'User'}
              src={currentUser?.avatar}
              alt={currentUser?.name || 'User'}
              size={20}
            />
          </TimelineIcon>

          <PostBubble elevation={0}>
            <PostHeader>
              <Typography variant="body2" fontWeight={600}>
                {currentUser?.name || 'You'}
              </Typography>
              <RoleBadge role={currentUser?.role || 'user'} />
              <Typography variant="caption" color="text.secondary">
                starting this discussion
              </Typography>
            </PostHeader>

            <ContentInput
              placeholder="Write your post content here... (Markdown supported)"
              fullWidth
              multiline
              minRows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={submitting}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
              <Button
                size="small"
                onClick={() => setShowPreview(!showPreview)}
                disabled={submitting}
                startIcon={<MaterialSymbol>{showPreview ? 'visibility_off' : 'visibility'}</MaterialSymbol>}
              >
                {showPreview ? 'Hide' : 'Show'} Preview
              </Button>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button onClick={handleCancel} color="inherit" disabled={submitting}>
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  disabled={!title.trim() || !content.trim() || submitting}
                  onClick={handleSubmit}
                  startIcon={submitting ? <CircularProgress size={16} /> : <MaterialSymbol>send</MaterialSymbol>}
                >
                  {submitting ? 'Publishing...' : 'Publish'}
                </Button>
              </Box>
            </Box>
          </PostBubble>
        </TimelineItem>

        {/* Preview */}
        {showPreview && (title || content) && (
          <TimelineItem>
            <TimelineIcon>
              <MaterialSymbol sx={{ fontSize: '16px', color: 'text.secondary' }}>
                visibility
              </MaterialSymbol>
            </TimelineIcon>

            <PreviewBubble elevation={0}>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
                Preview
              </Typography>
              {title && (
                <Typography variant="h5" fontWeight={600} sx={{ mb: 2 }}>
                  {title}
                </Typography>
              )}
              {content && <MarkdownContent>{content}</MarkdownContent>}
            </PreviewBubble>
          </TimelineItem>
        )}
      </TimelineContainer>
    </PageContainer>
  );
};

export default CreatePost;
