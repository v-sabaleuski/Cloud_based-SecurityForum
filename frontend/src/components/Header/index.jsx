import { useNavigate } from '@tanstack/react-router';
import { styled } from '@mui/material/styles';
import { AppBar, Toolbar, Box, useMediaQuery, useTheme } from '@mui/material';
import DesktopNav from './DesktopNav';
import MobileNav from './MobileNav';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  boxShadow: 'none',
}));

const StyledToolbar = styled(Toolbar)({
  gap: 16,
  justifyContent: 'space-between',
});

const Logo = styled('img')(({ isMobile }) => ({
  height: isMobile ? 32 : 40,
  width: 'auto',
  cursor: 'pointer',
}));

const Header = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <>
      {/* Fixed Header */}
      <StyledAppBar position="fixed">
        <StyledToolbar>
          {/* Logo - Clickable */}
          <Logo
            src="/assets/logo.png"
            alt="Logo"
            onClick={() => navigate({ to: '/' })}
            isMobile={isMobile}
          />

          {/* Navigation - Desktop or Mobile */}
          {isMobile ? <MobileNav /> : <DesktopNav />}
        </StyledToolbar>
      </StyledAppBar>

      {/* Spacer to push content below fixed header */}
      <Toolbar />
    </>
  );
};

export default Header;
