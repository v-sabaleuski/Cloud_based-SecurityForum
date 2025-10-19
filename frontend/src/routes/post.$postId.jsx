import { useState, useMemo } from 'react';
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
} from '@mui/material';
import MaterialSymbol from '../components/MaterialSymbol';
import RoleBadge from '../components/RoleBadge';
import Identicon from '../components/Identicon';
import MarkdownContent from '../components/MarkdownContent';
import { formatDate } from '../utils/dateUtils';
import { filterAndSortByDate } from '../utils/dataUtils';
import { FlexRow, MetaRow, BorderedPaper } from '../components/shared/StyledComponents';
import postsData from '../mock/posts.json';
import commentsData from '../mock/comments.json';

const PageContainer = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(3),
}));

const ThreadHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

const ThreadTitle = styled(FlexRow)(({ theme }) => ({
  alignItems: 'flex-start',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(1),
}));

const BackButton = styled(IconButton)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));

const TimelineContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  paddingLeft: theme.spacing(6),
  [theme.breakpoints.down('sm')]: {
    paddingLeft: theme.spacing(4),
  },
}));

const TimelineItem = styled(Box)(({ theme }) => ({
  position: 'relative',
  paddingBottom: theme.spacing(3),
  '&::before': {
    content: '""',
    position: 'absolute',
    left: -33,
    top: 40,
    bottom: -12,
    width: 2,
    backgroundColor: theme.palette.divider,
    [theme.breakpoints.down('sm')]: {
      left: -25,
    },
  },
  '&:last-child::before': {
    display: 'none',
  },
}));

const TimelineIcon = styled(Box)(({ theme }) => ({
  position: 'absolute',
  left: -44,
  top: 8,
  width: 24,
  height: 24,
  borderRadius: '50%',
  backgroundColor: theme.palette.background.paper,
  border: `2px solid ${theme.palette.divider}`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1,
  [theme.breakpoints.down('sm')]: {
    left: -36,
    width: 22,
    height: 22,
  },
}));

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

const getPostComments = (postId) => {
  return filterAndSortByDate(
    commentsData.comments,
    { postId: postId, parentCommentId: null },
    'createdAt',
    'asc'
  );
};

const getCommentReplies = (commentId) => {
  return filterAndSortByDate(
    commentsData.comments,
    { parentCommentId: commentId },
    'createdAt',
    'asc'
  );
};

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

  const post = useMemo(() => {
    return postsData.posts.find(p => p.id === parseInt(postId));
  }, [postId]);

  const allComments = useMemo(() => {
    const postIdNum = parseInt(postId);
    const topLevelComments = getPostComments(postIdNum);

    // Flatten the comment tree into chronological timeline
    const timeline = [];
    topLevelComments.forEach(comment => {
      timeline.push({ ...comment, isReply: false });
      const replies = getCommentReplies(comment.id);
      replies.forEach(reply => {
        timeline.push({ ...reply, isReply: true });
      });
    });

    return timeline;
  }, [postId]);

  const [comments, setComments] = useState(allComments);
  const [newComment, setNewComment] = useState('');

  // If post not found, show error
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

  const handleCommentSubmit = () => {
    if (newComment.trim()) {
      const newCommentObj = {
        id: `c${comments.length + 1}`,
        author: 'CurrentUser', // Replace with actual user
        authorAvatar: null,
        authorRole: 'user',
        content: newComment,
        date: new Date().toISOString(),
      };
      setComments([...comments, newCommentObj]);
      setNewComment('');
    }
  };

  const handleReply = (commentId, replyText) => {
    // In a real app, this would make an API call
    const newReply = {
      id: `r${Date.now()}`,
      author: 'CurrentUser',
      authorAvatar: null,
      authorRole: 'user',
      content: replyText,
      date: new Date().toISOString(),
    };
    setComments([...comments, newReply]);
  };

  return (
    <PageContainer maxWidth="md">
      {/* Back Button */}
      <BackButton onClick={() => navigate({ to: '/' })}>
        <MaterialSymbol>arrow_back</MaterialSymbol>
      </BackButton>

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
            isReply={comment.isReply}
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
            <TextField
              placeholder="Write a comment..."
              multiline
              rows={4}
              fullWidth
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              sx={{ mb: 1 }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant="contained"
                onClick={handleCommentSubmit}
                disabled={!newComment.trim()}
                startIcon={<MaterialSymbol>send</MaterialSymbol>}
              >
                Comment
              </Button>
            </Box>
          </NewCommentSection>
        </TimelineItem>
      </TimelineContainer>
    </PageContainer>
  );
};

export default PostDetails;
