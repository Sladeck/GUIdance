'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Collapse from '@mui/material/Collapse';

export default function NewInvoicePage() {
  const [client, setClient] = useState('');
  const [amount, setAmount] = useState('');
  const [due, setDue] = useState('');
  const [showBilling, setShowBilling] = useState(false);
  const [touched, setTouched] = useState(false);

  const amountValid = /^\d+(\.\d{1,2})?$/.test(amount);
  const valid = client.length > 0 && amountValid && due.length > 0;

  return (
    <Box sx={{ maxWidth: 900 }}>
      <Typography variant="h4" sx={{ mb: 5 }}>
        New invoice
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4 }}>
        <TextField placeholder="Client name *" value={client} onChange={(e) => setClient(e.target.value)} />
        <TextField
          placeholder="Amount *"
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setTouched(true);
          }}
          error={touched && !amountValid}
        />
        <TextField placeholder="Due date *" value={due} onChange={(e) => setDue(e.target.value)} />
        <TextField select label="VAT rate" defaultValue="20">
          <MenuItem value="20">20%</MenuItem>
          <MenuItem value="10">10%</MenuItem>
          <MenuItem value="5.5">5.5%</MenuItem>
          <MenuItem value="0">0%</MenuItem>
        </TextField>
        <TextField label="Client email" />
        <TextField label="Reference" />
      </Box>

      <Typography sx={{ mt: 6, mb: 2, fontWeight: 600 }}>Client address</Typography>
      <Stack spacing={3}>
        <TextField label="Street" />
        <TextField label="Postcode and city" />
      </Stack>

      <Button sx={{ mt: 4 }} onClick={() => setShowBilling(!showBilling)}>
        Billing address
      </Button>
      <Collapse in={showBilling} timeout={750}>
        <Stack spacing={3} sx={{ mt: 2 }}>
          <TextField label="Billing street" />
          <TextField label="Billing postcode and city" />
        </Stack>
      </Collapse>

      <Stack direction="row" spacing={2} sx={{ mt: 8 }}>
        <Button variant="contained" disabled={!valid}>
          Create invoice
        </Button>
        <Button variant="outlined">Save draft</Button>
      </Stack>
    </Box>
  );
}
