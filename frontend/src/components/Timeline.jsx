import { Box, Typography, styled } from '@mui/material';

export const TimelineContainer = styled(Box)(({ theme }) => ({
  position: 'relative',
  paddingLeft: theme.spacing(6),
  [theme.breakpoints.down('sm')]: {
    paddingLeft: theme.spacing(4),
  },
}));

export const TimelineItem = styled(Box)(({ theme }) => ({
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

export const TimelineIcon = styled(Box)(({ theme }) => ({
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
