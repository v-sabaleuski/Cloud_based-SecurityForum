import { styled } from '@mui/material/styles';
import { Paper, Typography, Box, Chip, useTheme } from '@mui/material';
import MaterialSymbol from './MaterialSymbol';
import RoleBadge from './RoleBadge';
import Identicon from './Identicon';
import MarkdownContent from './MarkdownContent';

const StyledPost = styled(Paper)(({ theme, isPinned }) => ({
  padding: theme.spacing(3),
  marginBottom: theme.spacing(2),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  cursor: 'pointer',
  transition: 'transform 0.2s, box-shadow 0.2s',
  border: isPinned ? `2px solid ${theme.palette.primary.main}` : 'none',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: theme.shadows[8],
  },
}));

const PostHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  gap: theme.spacing(1.5),
}));

const PostFooter = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(3),
  color: theme.palette.text.secondary,
  fontSize: '0.875rem',
}));

const CommentCount = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
}));

const ContentPreview = styled(Box)(({ theme }) => ({
  maxHeight: '12.5vh',
  overflow: 'hidden',
  position: 'relative',
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '2em',
    background: `linear-gradient(to bottom, transparent, ${theme.palette.background.gradientTarget})`,
    },
}));

const MobileHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(1),
    mb: theme.spacing(1),
}));

const Post = ({ title, content, posterName, posterAvatar, posterRole, date, commentCount, isPinned, onClick }) => {

  const formatDate = (dateString) => {
    const postDate = new Date(dateString);
    const now = new Date();
    const diffMs = now - postDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return postDate.toLocaleDateString();
  };

  return (
    <StyledPost elevation={2} onClick={onClick} isPinned={isPinned}>
      {/* Pinned badge - shown above on mobile */}
      <MobileHeader>
        <Box
          sx={{
            display: { xs: 'flex', sm: 'none' },
            alignItems: 'center',
            gap: 1,
          }}>
          <Identicon
            value={posterName}
            src={posterAvatar}
            alt={posterName}
            size={24}
          />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {posterName}
          </Typography>
          <RoleBadge role={posterRole} />
        </Box>
        {isPinned && (
          <Box sx={{ display: { xs: 'flex', sm: 'none' }}}>
            <Chip
              icon={<MaterialSymbol sx={{ fontSize: '18px !important' }}>push_pin</MaterialSymbol>}
              label="Pinned"
              size="small"
              color="primary"
              sx={{ height: 24 }}
            />
          </Box>
        )}
      </MobileHeader>
      
      {/* Title with pinned indicator (desktop only) */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600, flex: 1 }}>
          {isPinned && (
            <Chip
              icon={<MaterialSymbol sx={{ fontSize: '18px !important' }}>push_pin</MaterialSymbol>}
              label="Pinned"
              size="small"
              color="primary"
              sx={{
                height: 24,
                display: { xs: 'none', sm: 'inline-flex' },
                mr: 1,
                verticalAlign: 'middle',
              }}
            />
          )}
          {title}
        </Typography>
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1,
            mt: '4px',
          }}>
          <Identicon
            value={posterName}
            src={posterAvatar}
            alt={posterName}
            size={24}
          />
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {posterName}
          </Typography>
          <RoleBadge role={posterRole} />
        </Box>
      </Box>

      {/* Content Preview */}
      <ContentPreview>
        <Box sx={{ color: 'text.secondary' }}>
          <MarkdownContent>{content}</MarkdownContent>
        </Box>
      </ContentPreview>

      {/* Footer: Poster info and stats */}
      <PostFooter>
        <Typography variant="body2">
          {formatDate(date)}
        </Typography>
        <CommentCount>
          <MaterialSymbol sx={{ fontSize: '18px' }}>comment</MaterialSymbol>
          <Typography variant="body2">{commentCount}</Typography>
        </CommentCount>
      </PostFooter>
    </StyledPost>
  );
};

export default Post;
