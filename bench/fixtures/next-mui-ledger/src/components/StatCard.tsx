'use client';

import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { MUTED, HEADING } from '@/styles/colors';

const Wrapper = styled(Card)({
  borderRadius: 16,
  padding: 12,
});

const IconTile = styled(Box)({
  width: 40,
  height: 40,
  borderRadius: 16,
  display: 'grid',
  placeItems: 'center',
  marginBottom: 10,
});

type Props = {
  label: string;
  value: string;
  delta: string;
  up: boolean;
  icon: React.ReactNode;
  tint: string;
};

export default function StatCard({ label, value, delta, up, icon, tint }: Props) {
  return (
    <Wrapper>
      <IconTile sx={{ bgcolor: tint }}>{icon}</IconTile>
      <Typography sx={{ fontSize: 11, color: MUTED, textTransform: 'uppercase' }}>{label}</Typography>
      <Typography sx={{ fontSize: 28, fontWeight: 700, color: HEADING }}>{value}</Typography>
      <Typography sx={{ fontSize: 12, color: up ? '#4caf50' : '#f44336' }}>{delta}</Typography>
    </Wrapper>
  );
}
