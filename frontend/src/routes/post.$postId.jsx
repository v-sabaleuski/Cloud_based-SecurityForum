import { useState, useEffect } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { styled } from '@mui/material/styles';
import {
  Container,
  Paper,
  Typography,
  Box,
  Chip,
  IconButton,
  Divider,
  TextField,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';
import MaterialSymbol from '../components/MaterialSymbol';
import RoleBadge from '../components/RoleBadge';
import Identicon from '../components/Identicon';
import MarkdownContent from '../components/MarkdownContent';
import { formatDate } from '../utils/dateUtils';
import { FlexRow, MetaRow, BorderedPaper } from '../components/shared/StyledComponents';
import { ThreadHeader, ThreadTitle } from '../components/Thread';
import { PageContainer, BackButton } from '../components/shared/StyledComponents';
import { TimelineContainer, TimelineItem, TimelineIcon } from '../components/Timeline';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';
import { postsApi, commentsApi, publicFetch } from '../services/api';

const CommentBubble = styled(BorderedPaper)(({ theme }) => ({
  padding: theme.spacing(2),
  position: 'relative',
}));

const PostBubble = styled(BorderedPaper)(({ theme, isPinned }) => ({
  padding: theme.spacing(3),
  border: isPinned
    ? `2px solid ${theme.palette.primary.main}`
    : `1px solid ${theme.palette.divider}`,
  position: 'relative',
}));

const CommentHeader = styled(FlexRow)(({ theme }) => ({
  marginBottom: theme.spacing(1.5),
  flexWrap: 'wrap',
}));

const PostHeader = styled(FlexRow)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  flexWrap: 'wrap',
}));

const ReplyButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  padding: '4px 12px',
  fontSize: '0.813rem',
}));

const ReplyBox = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
}));

const NewCommentSection = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

const TimelineComment = ({ comment, originalPost, onReply, isReply = false }) => {
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState('');
  const authorRole = comment.authorName == originalPost.authorName ? "author" : comment.authorRole;

  const handleReplySubmit = () => {
    if (replyText.trim()) {
      onReply(comment.id, replyText);
      setReplyText('');
      setShowReply(false);
    }
  };

  return (
    <TimelineItem>
      <TimelineIcon>
        <Identicon
          value={comment.authorName}
          src={comment.authorAvatar}
          alt={comment.authorName}
          size={20}
        />
      </TimelineIcon>

      <CommentBubble elevation={0}>
        <CommentHeader>
          <Typography variant="body2" fontWeight={600}>
            {comment.authorName}
          </Typography>
          <RoleBadge role={authorRole} />
          <Typography variant="caption" color="text.secondary">
            {isReply ? 'replied' : 'commented'} {formatDate(comment.createdAt)}
          </Typography>
        </CommentHeader>

        <Box sx={{ fontSize: '0.875rem' }}>
          <MarkdownContent>{comment.content}</MarkdownContent>
        </Box>

        <MetaRow sx={{ marginTop: 1 }}>
          <ReplyButton
            size="small"
            startIcon={<MaterialSymbol sx={{ fontSize: '16px !important' }}>reply</MaterialSymbol>}
            onClick={() => setShowReply(!showReply)}
          >
            Reply
          </ReplyButton>
        </MetaRow>

        {/* Reply Input */}
        {showReply && (
          <ReplyBox>
            <TextField
              placeholder="Write a reply..."
              multiline
              rows={3}
              fullWidth
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              size="small"
            />
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <Button size="small" onClick={() => setShowReply(false)}>
                Cancel
              </Button>
              <Button
                size="small"
                variant="contained"
                onClick={handleReplySubmit}
                disabled={!replyText.trim()}
              >
                Comment
              </Button>
            </Box>
          </ReplyBox>
        )}
      </CommentBubble>
    </TimelineItem>
  );
};

const PostDetails = () => {
  const { postId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { apiCall } = useApi();
  const { isLoggedIn, currentUser } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const transformComment = (comment) => ({
    id: comment.id,
    authorName: comment.author?.username || 'Unknown',
    authorAvatar: comment.author?.avatar_url || null,
    authorRole: comment.author?.role || 'user',
    content: comment.body,
    createdAt: comment.created_at,
  });

  useEffect(() => {
    const loadPostData = async () => {
      try {
        setLoading(true);
        setError(null);

        let postData;
        if (isLoggedIn) {
          postData = await postsApi.getById(apiCall, postId);
        } else {
          postData = await publicFetch(`/api/v1/posts/${postId}/`);
        }

        const transformedPost = {
          id: postData.id,
          title: postData.title,
          content: postData.body,
          authorName: postData.author?.username || 'Unknown',
          authorAvatar: postData.author?.avatar_url || null,
          authorRole: postData.author?.role || 'user',
          createdAt: postData.created_at,
          isPinned: postData.is_pinned || false,
        };

        setPost(transformedPost);

        let commentsData;
        if (isLoggedIn) {
          commentsData = await postsApi.getComments(apiCall, postId);
        } else {
          commentsData = await publicFetch(`/api/v1/posts/${postId}/comments/`);
        }

        const transformedComments = commentsData.map(transformComment);
        setComments(transformedComments);

      } catch (err) {
        console.error('Failed to load post:', err);
        if (err.message.includes('404')) {
          setError('Post not found');
        } else {
          setError(err.message || 'Failed to load post. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    loadPostData();
  }, [postId, apiCall, isLoggedIn]);

  const handleCommentSubmit = async () => {
    if (!isLoggedIn) {
      navigate({ to: '/login', search: { redirect: `/post/${postId}` } });
      return;
    }

    if (!newComment.trim()) return;

    try {
      setSubmitting(true);
      setError(null);

      const commentData = {
        author_id: currentUser.id,
        post: postId,
        body: newComment.trim(),
      };

      const createdComment = await postsApi.addComment(apiCall, postId, commentData);

      const transformedComment = transformComment(createdComment);
      setComments([...comments, transformedComment]);
      setNewComment('');

    } catch (err) {
      console.error('Failed to submit comment:', err);
      setError(err.message || 'Failed to post comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReply = async (commentId, replyText) => {
    if (!isLoggedIn) {
      navigate({ to: '/login', search: { redirect: `/post/${postId}` } });
      return;
    }

    if (!replyText.trim()) return;

    try {
      setError(null);

      const commentData = {
        body: replyText.trim(),
      };

      const createdComment = await postsApi.addComment(apiCall, postId, commentData);

      const transformedComment = transformComment(createdComment);
      setComments([...comments, transformedComment]);

    } catch (err) {
      console.error('Failed to submit reply:', err);
      setError(err.message || 'Failed to post reply. Please try again.');
    }
  };

  if (loading) {
    return (
      <PageContainer maxWidth="md">
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      </PageContainer>
    );
  }

  if (error && !post) {
    return (
      <PageContainer maxWidth="md">
        <BackButton onClick={() => navigate({ to: '/' })}>
          <MaterialSymbol>arrow_back</MaterialSymbol>
        </BackButton>
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      </PageContainer>
    );
  }

  if (!post) {
    return (
      <PageContainer maxWidth="md">
        <BackButton onClick={() => navigate({ to: '/' })}>
          <MaterialSymbol>arrow_back</MaterialSymbol>
        </BackButton>
        <Typography variant="h5">Post not found</Typography>
      </PageContainer>
    );
  }

  return (
    <PageContainer maxWidth="md">
      {/* Back Button */}
      <BackButton onClick={() => navigate({ to: '/' })}>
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
          {post.isPinned && (
            <MaterialSymbol sx={{ color: 'primary.main', fontSize: '28px' }}>
              push_pin
            </MaterialSymbol>
          )}
          <Typography variant="h4" component="h1" fontWeight={700}>
            {post.title}
          </Typography>
        </ThreadTitle>

        <MetaRow sx={{ flexWrap: 'wrap' }}>
          <MaterialSymbol sx={{ fontSize: '18px' }}>comment</MaterialSymbol>
          <Typography variant="body2">
            {comments.length + 1} {comments.length + 1 === 1 ? 'message' : 'messages'}
          </Typography>
        </MetaRow>
      </ThreadHeader>

      {/* Timeline */}
      <TimelineContainer>
        <TimelineItem>
          <TimelineIcon>
            <Identicon
              value={post.authorName}
              src={post.authorAvatar}
              alt={post.authorName}
              size={20}
            />
          </TimelineIcon>

          <PostBubble elevation={0} isPinned={post.isPinned}>
            <PostHeader>
              <Typography variant="body2" fontWeight={600}>
                {post.authorName}
              </Typography>
              <RoleBadge role={post.authorRole} />
              <Typography variant="caption" color="text.secondary">
                started this discussion {formatDate(post.createdAt)}
              </Typography>
            </PostHeader>

            <MarkdownContent>{post.content}</MarkdownContent>
          </PostBubble>
        </TimelineItem>

        {comments.map((comment) => (
          <TimelineComment
            key={comment.id}
            comment={comment}
            originalPost={post}
            onReply={handleReply}
            isReply={false}
          />
        ))}

        {/* New Comment */}
        <TimelineItem>
          <TimelineIcon sx={{ backgroundColor: 'primary.main', borderColor: 'primary.main' }}>
            <MaterialSymbol sx={{ fontSize: '16px', color: 'white' }}>add</MaterialSymbol>
          </TimelineIcon>

          <NewCommentSection>
            <Typography variant="body2" fontWeight={600} gutterBottom>
              Add a comment
            </Typography>
            {!isLoggedIn && (
              <Alert severity="info" sx={{ mb: 2 }}>
                You must be logged in to comment.{' '}
                <Button
                  size="small"
                  onClick={() => navigate({ to: '/login', search: { redirect: `/post/${postId}` } })}
                >
                  Log in
                </Button>
              </Alert>
            )}
            <TextField
              placeholder={isLoggedIn ? "Write a comment..." : "Log in to comment..."}
              multiline
              rows={4}
              fullWidth
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              disabled={!isLoggedIn || submitting}
              sx={{ mb: 1 }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant="contained"
                onClick={handleCommentSubmit}
                disabled={!isLoggedIn || !newComment.trim() || submitting}
                startIcon={submitting ? <CircularProgress size={16} /> : <MaterialSymbol>send</MaterialSymbol>}
              >
                {submitting ? 'Posting...' : 'Comment'}
              </Button>
            </Box>
          </NewCommentSection>
        </TimelineItem>
      </TimelineContainer>
    </PageContainer>
  );
};

export default PostDetails;
