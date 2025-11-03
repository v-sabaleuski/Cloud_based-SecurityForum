import { useState, useContext, useEffect } from 'react';
import { Link, useLocation, useNavigate, useSearch } from '@tanstack/react-router';
import { styled } from '@mui/material/styles';
import {
  IconButton,
  Drawer,
  InputAdornment,
  Tooltip,
  BottomNavigation,
  BottomNavigationAction,
} from '@mui/material';
import MaterialSymbol from '../MaterialSymbol';
import Identicon from '../Identicon';
import SearchField from '../SearchField';
import { FlexRow } from '../shared/StyledComponents';
import { ThemeModeContext } from '../../routes/__root';
import { useAuth } from '../../context/AuthContext';
import UserMenu from './UserMenu';

const MobileControls = styled(FlexRow)({});

const SearchDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    backgroundColor: theme.palette.background.paper,
    padding: theme.spacing(2),
  },
}));

const StyledBottomNav = styled(BottomNavigation)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: theme.palette.background.paper,
  borderTop: `1px solid ${theme.palette.divider}`,
  zIndex: theme.zIndex.appBar,
}));

const NavAction = styled(BottomNavigationAction)(({ theme }) => ({
  color: theme.palette.text.secondary,
  '&.Mui-selected': {
    color: theme.palette.primary.main,
  },
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const MobileNav = () => {
  const { mode, toggleMode } = useContext(ThemeModeContext);
  const { currentUser, isLoggedIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false });

  const [searchValue, setSearchValue] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [bottomNavValue, setBottomNavValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);

  const isOnHomePage = location.pathname === '/';

  // Sync search value with URL query param
  useEffect(() => {
    setSearchValue(searchParams.q || '');
  }, [searchParams.q]);

  // Sync bottom nav with current route
  useEffect(() => {
    if (location.pathname === '/') {
      setBottomNavValue(0);
    } else if (location.pathname === '/login') {
      setBottomNavValue(isLoggedIn ? 0 : 1); // If logged in, login tab doesn't exist
    }
    // Add more routes as needed
  }, [location.pathname, isLoggedIn]);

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
    setMobileSearchOpen(false);
  };

  const handleUserMenuOpen = (event) => {
    event.stopPropagation(); // Prevent BottomNavigation from handling this
    setAnchorEl(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setAnchorEl(null);
  };

  const handleBottomNavChange = (event, newValue) => {
    // Only update if it's not the profile button (index 2 when logged in)
    const profileIndex = isLoggedIn ? 2 : -1;
    if (newValue !== profileIndex) {
      setBottomNavValue(newValue);
    }
  };

  const handleCreatePost = () => {
    navigate({ to: '/create' });
  };

  return (
    <>
      {/* Mobile Header Controls */}
      <MobileControls>
        <Tooltip title={mode === 'dark' ? 'Light mode' : 'Dark mode'} arrow>
          <IconButton onClick={toggleMode}>
            <MaterialSymbol>
              {mode === 'dark' ? 'light_mode' : 'dark_mode'}
            </MaterialSymbol>
          </IconButton>
        </Tooltip>
        <IconButton onClick={() => setMobileSearchOpen(true)}>
          <MaterialSymbol>search</MaterialSymbol>
        </IconButton>
      </MobileControls>

      {/* Mobile Search Drawer */}
      <SearchDrawer
        anchor="top"
        open={mobileSearchOpen}
        onClose={() => setMobileSearchOpen(false)}
      >
        <SearchField
          placeholder="Search..."
          variant="outlined"
          fullWidth
          autoFocus
          value={searchValue}
          onChange={handleSearchChange}
          onKeyPress={handleSearchKeyPress}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <MaterialSymbol>search</MaterialSymbol>
              </InputAdornment>
            ),
          }}
        />
      </SearchDrawer>

      {/* Mobile Bottom Navigation */}
      <StyledBottomNav
        value={bottomNavValue}
        onChange={handleBottomNavChange}
        showLabels
      >
        {[
          // First button: Notifications
          ...(isLoggedIn
            ? [
                <NavAction
                  key="notifications"
                  label="Notifications"
                  icon={<MaterialSymbol>notifications</MaterialSymbol>}
                />,
              ]
            : []),

          // Second button: Create Post (when on home) OR Home (when not on home)
          isOnHomePage ? (
            <NavAction
              key="create"
              label="Create"
              icon={<MaterialSymbol>add_circle</MaterialSymbol>}
              onClick={handleCreatePost}
            />
          ) : (
            <NavAction
              key="home"
              label="Home"
              icon={<MaterialSymbol>home</MaterialSymbol>}
              component={Link}
              to="/"
            />
          ),

          // Third button: Profile (when logged in) OR Login (when not logged in)
          ...(isLoggedIn
            ? [
                <NavAction
                  key="profile"
                  label="Profile"
                  icon={
                    <Identicon
                      value={currentUser.username || currentUser.name}
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      size={24}
                    />
                  }
                  onClick={handleUserMenuOpen}
                />,
              ]
            : [
                <NavAction
                  key="login"
                  label="Login"
                  icon={<MaterialSymbol>login</MaterialSymbol>}
                  component={Link}
                  to="/login"
                />,
              ]),
        ]}
      </StyledBottomNav>

      {/* User Menu (shared with desktop) */}
      {isLoggedIn && <UserMenu anchorEl={anchorEl} onClose={handleUserMenuClose} />}
    </>
  );
};

export default MobileNav;
