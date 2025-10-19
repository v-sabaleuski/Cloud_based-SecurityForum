import { Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import MaterialSymbol from './MaterialSymbol';

const StyledChip = styled(Chip)(({ theme, role }) => {
  const getRoleColors = () => {
    switch (role) {
      case 'admin':
        return {
          backgroundColor: theme.palette.error.main,
          color: '#FFFFFF',
        };
      case 'moderator':
        return {
          backgroundColor: theme.palette.success.main,
          color: '#FFFFFF',
        };
        case 'author':
        return {
          backgroundColor: theme.palette.primary.main,
          color: '#FFFFFF',
        };
      default:
        return {};
    }
  };

  return {
    height: 20,
    fontSize: '0.75rem',
    fontWeight: 600,
    ...getRoleColors(),
  };
});

const RoleBadge = ({ role }) => {
  if (!role || role === 'user') return null;

  const getRoleConfig = () => {
    switch (role) {
      case 'admin':
        return {
          label: 'ADMIN',
          icon: 'shield',
        };
      case 'moderator':
        return {
          label: 'MOD',
          icon: 'verified',
        };
       case 'author':
        return {
          label: 'AUTHOR',
          icon: 'edit',
        };
      default:
        return null;
    }
  };

  const config = getRoleConfig();
  if (!config) return null;

  return (
    <StyledChip
      role={role}
      label={config.label}
      size="small"
      icon={<MaterialSymbol sx={{ fontSize: '16px !important' }}>{config.icon}</MaterialSymbol>}
    />
  );
};

export default RoleBadge;
