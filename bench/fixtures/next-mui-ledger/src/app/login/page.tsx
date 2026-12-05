'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'demo') router.push('/dashboard');
    else setError(true);
  };

  return (
    <Box sx={{ minHeight: '80vh', display: 'grid', placeItems: 'center' }}>
      <Paper component="form" onSubmit={submit} sx={{ p: 8, width: 380 }}>
        <Typography variant="h5" sx={{ mb: 6 }}>
          Sign in to Tidy Ledger
        </Typography>

        <TextField
          fullWidth
          label="Email"
          autoComplete="off"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 4 }}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          autoComplete="off"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          slotProps={{ htmlInput: { onPaste: (e: React.ClipboardEvent) => e.preventDefault() } }}
        />

        {error && <Typography sx={{ color: '#f44336', fontSize: 12, mt: 2 }}>Error 401</Typography>}

        <Box sx={{ display: 'flex', alignItems: 'center', mt: 3 }}>
          <Checkbox size="small" />
          <Typography sx={{ fontSize: 13 }}>Keep me signed in</Typography>
        </Box>

        <Button fullWidth type="submit" variant="contained" sx={{ mt: 5 }}>
          Sign in
        </Button>

        <Typography sx={{ mt: 4, fontSize: 12, color: '#9e9e9e', textAlign: 'center' }}>
          <Link href="/forgot">Forgot password?</Link>
        </Typography>
      </Paper>
    </Box>
  );
}
