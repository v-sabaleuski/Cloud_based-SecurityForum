import { useEffect, useRef } from 'react';
import { toSvg } from 'jdenticon';
import { styled } from '@mui/material/styles';
import { Avatar } from '@mui/material';

const IdenticonAvatar = styled(Avatar)(({ theme }) => ({
  '& svg': {
    width: '100%',
    height: '100%',
  },
}));

const Identicon = ({ value, size = 40, alt, src, sx = {} }) => {
  const svgRef = useRef(null);

  useEffect(() => {
    if (svgRef.current && !src) {
      // Generate identicon based on the value (username, email, etc.)
      const svgString = toSvg(value || 'default', size);
      svgRef.current.innerHTML = svgString;
    }
  }, [value, size, src]);

  // If a custom avatar image is provided, use it instead
  if (src) {
    return (
      <IdenticonAvatar
        src={src}
        alt={alt}
        sx={{ width: size, height: size, ...sx }}
      />
    );
  }

  // Otherwise, show the identicon
  return (
    <IdenticonAvatar
      ref={svgRef}
      alt={alt}
      sx={{ width: size, height: size, ...sx }}
    />
  );
};

export default Identicon;
