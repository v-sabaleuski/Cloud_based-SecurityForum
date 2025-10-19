import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useSearch } from '@tanstack/react-router';
import { styled } from '@mui/material/styles';
import { Box, Button, TextField, InputAdornment, IconButton, Tooltip } from '@mui/material';
import MaterialSymbol from '../MaterialSymbol';
import Identicon from '../Identicon';
import { ThemeModeContext } from '../../routes/__root';
import { useAuth } from '../../context/AuthContext';
import UserMenu from './UserMenu';

const NavContainer = styled(Box)({
  display: 'flex',
  gap: 8,
  alignItems: 'center',
  flexGrow: 1,
});

const Spacer = styled(Box)({
  flexGrow: 1,
});

const SearchField = styled(TextField, {
  shouldForwardProp: (prop) => prop !== 'focused',
})(({ theme, focused }) => ({
  width: focused ? 400 : 250,
  transition: 'width 0.3s ease',
  '& .MuiOutlinedInput-root': {
    backgroundColor: theme.palette.background.default,
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
}));

const NavButton = styled(Button)(({ theme }) => ({
  minWidth: 'auto',
  padding: '6px 16px',
}));

const LoginButton = styled(Button)(({ theme }) => ({
  minWidth: 'auto',
  color: 'inherit',
  '&:hover': {
    color: 'inherit',
  },
}));

const AvatarButton = styled(IconButton)({
  padding: 0,
  '&:hover': { opacity: 0.8 },
});

const DesktopNav = () => {
  const { mode, toggleMode } = useContext(ThemeModeContext);
  const { currentUser, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false });

  const [searchValue, setSearchValue] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  // Sync search value with URL query param
  useEffect(() => {
    setSearchValue(searchParams.q || '');
  }, [searchParams.q]);

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value);
  };

  const handleSearchKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  const handleSearchSubmit = () => {
    const trimmedValue = searchValue.trim();
    navigate({
      to: '/',
      search: trimmedValue ? { q: trimmedValue } : {},
    });
  };

  const handleUserMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <NavContainer>
        <Spacer />

        {/* Dark Mode Toggle */}
        <Tooltip title={mode === 'dark' ? 'Light mode' : 'Dark mode'} arrow>
          <IconButton onClick={toggleMode}>
            <MaterialSymbol>
              {mode === 'dark' ? 'light_mode' : 'dark_mode'}
            </MaterialSymbol>
          </IconButton>
        </Tooltip>

        {/* Searchbar */}
        <SearchField
          placeholder="Search..."
          variant="outlined"
          size="small"
          value={searchValue}
          onChange={handleSearchChange}
          onKeyPress={handleSearchKeyPress}
          focused={searchFocused}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MaterialSymbol>search</MaterialSymbol>
              </InputAdornment>
            ),
          }}
        />

        {/* Navigation Buttons */}
        <NavButton variant="contained">
          <MaterialSymbol>notifications</MaterialSymbol>
        </NavButton>

        {isLoggedIn ? (
          <>
            <Tooltip title={currentUser.name} arrow>
              <AvatarButton onClick={handleUserMenuOpen}>
                <Identicon
                  value={currentUser.username || currentUser.name}
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  size={36}
                />
              </AvatarButton>
            </Tooltip>
            <UserMenu anchorEl={anchorEl} onClose={handleUserMenuClose} />
          </>
        ) : (
          <LoginButton component={Link} to="/login" variant="contained">
            <MaterialSymbol>login</MaterialSymbol>
          </LoginButton>
        )}
      </NavContainer>
    </>
  );
};

export default DesktopNav;
