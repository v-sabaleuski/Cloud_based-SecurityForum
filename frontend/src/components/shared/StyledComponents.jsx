import { styled } from '@mui/material/styles';
import { Box, Typography, Paper, Container, IconButton } from '@mui/material';

/**
 * Generic flex row container with gap
 */
export const FlexRow = styled(Box)(({ theme, gap = 1 }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(gap),
}));

/**
 * Generic flex column container with gap
 */
export const FlexColumn = styled(Box)(({ theme, gap = 1 }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(gap),
}));

/**
 * Secondary text for metadata (dates, counts, etc.)
 */
export const MetaText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '0.875rem',
}));

/**
 * Flexible spacer to push content apart
 */
export const Spacer = styled(Box)({
  flexGrow: 1,
});

/**
 * Generic bordered paper container
 * Can be used for comments, posts, forms, etc.
 */
export const BorderedPaper = styled(Paper)(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
}));

/**
 * Metadata row with secondary text styling
 * Common pattern for post footers, comment metadata, etc.
 */
export const MetaRow = styled(FlexRow)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '0.875rem',
}));

/**
 * Page container with consistent vertical padding
 */
export const PageContainer = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(3),
}));

/**
  * Back button with bottom margin
  */
export const BackButton = styled(IconButton)(({ theme }) => ({
  marginBottom: theme.spacing(2),
}));
