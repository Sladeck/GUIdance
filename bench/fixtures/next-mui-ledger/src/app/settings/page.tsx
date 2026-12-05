'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Alert from '@mui/material/Alert';
import { TEXT, MUTED } from '@/styles/colors';

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  return (
    <Box sx={{ maxWidth: 640 }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Settings
      </Typography>

      {saved && (
        <Alert severity="success" sx={{ mb: 4 }}>
          Saved
        </Alert>
      )}

      <Typography sx={{ fontWeight: 600, color: TEXT, mt: 6 }}>Firm</Typography>
      <Stack spacing={3} sx={{ mt: 3 }}>
        <TextField label="Firm name" defaultValue="Martin & Associés" />
        <TextField label="SIRET" defaultValue="812 345 678 00019" />
        <TextField label="Invoice footer" multiline minRows={3} />
      </Stack>

      <Divider sx={{ my: 7 }} />

      <Typography sx={{ fontWeight: 600, color: TEXT }}>Notifications</Typography>
      <Stack spacing={1} sx={{ mt: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontSize: 14 }}>Email me when an invoice is paid</Typography>
          <Switch defaultChecked />
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontSize: 14 }}>Weekly overdue summary</Typography>
          <Switch />
        </Box>
        <Typography sx={{ fontSize: 11, color: MUTED }}>Emails are sent from no-reply@tidyledger.example</Typography>
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mt: 10 }}>
        <Button variant="contained" onClick={() => setSaved(true)}>
          Save
        </Button>
        <Button variant="contained" onClick={() => alert('Account deleted')}>
          Delete account
        </Button>
      </Stack>
    </Box>
  );
}
