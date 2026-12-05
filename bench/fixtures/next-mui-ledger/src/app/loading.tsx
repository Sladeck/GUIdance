import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

export default function Loading() {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', height: '60vh' }}>
      <CircularProgress size={56} thickness={2} />
    </Box>
  );
}
