import { Box, styled } from '@mui/material';
import { FlexRow } from '../components/shared/StyledComponents';

export const ThreadHeader = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
}));

export const ThreadTitle = styled(FlexRow)(({ theme }) => ({
  alignItems: 'flex-start',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(1),
}));

