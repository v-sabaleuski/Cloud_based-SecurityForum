import { styled } from '@mui/material/styles';
import { TextField } from '@mui/material';

/**
 * Styled search field component with configurable focus expansion
 * Used in both Desktop and Mobile navigation
 */
const SearchField = styled(TextField, {
  shouldForwardProp: (prop) => prop !== 'focused' && prop !== 'expandOnFocus' && prop !== 'width' && prop !== 'expandedWidth',
})(({ theme, focused, expandOnFocus = false, width = 250, expandedWidth = 400 }) => ({
  width: expandOnFocus && focused ? expandedWidth : width,
  transition: expandOnFocus ? 'width 0.3s ease' : 'none',
  '& .MuiOutlinedInput-root': {
    backgroundColor: theme.palette.background.default,
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
}));

export default SearchField;
