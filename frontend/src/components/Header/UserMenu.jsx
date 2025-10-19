import { Menu, MenuItem, Box, Divider, useTheme } from '@mui/material';
import { useNavigate } from '@tanstack/react-router';
import MaterialSymbol from '../MaterialSymbol';
import { useAuth } from '../../context/AuthContext';

const UserMenu = ({ anchorEl, onClose }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onClose();
    navigate({ to: '/' });
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={onClose}
      sx={{
        '& .MuiPaper-root': {
          backgroundColor: theme.palette.background.paper,
          minWidth: 200,
        },
      }}
    >
      <MenuItem disabled>
        <Box>
          <Box sx={{ fontWeight: 600 }}>{currentUser?.name}</Box>
          <Box sx={{ fontSize: '0.875rem', color: theme.palette.text.secondary }}>
            @{currentUser?.username}
          </Box>
        </Box>
      </MenuItem>
      <Divider />
      <MenuItem onClick={onClose}>
        <MaterialSymbol sx={{ mr: 1, fontSize: '20px' }}>person</MaterialSymbol>
        Profile
      </MenuItem>
      <MenuItem onClick={onClose}>
        <MaterialSymbol sx={{ mr: 1, fontSize: '20px' }}>settings</MaterialSymbol>
        Settings
      </MenuItem>
      <Divider />
      <MenuItem onClick={handleLogout}>
        <MaterialSymbol sx={{ mr: 1, fontSize: '20px' }}>logout</MaterialSymbol>
        Logout
      </MenuItem>
    </Menu>
  );
};

export default UserMenu;
