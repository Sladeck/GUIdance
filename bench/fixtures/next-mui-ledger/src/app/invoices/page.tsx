import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import InvoiceTable, { Invoice } from '@/components/InvoiceTable';
import { MUTED } from '@/styles/colors';

const invoices: Invoice[] = [
  { id: 'INV-1042', client: 'Moreau & Fils', amount: 1840, due: '2026-11-02', status: 'paid' },
  { id: 'INV-1041', client: 'Atelier Brun', amount: 620.5, due: '2026-11-28', status: 'draft' },
  { id: 'INV-1039', client: 'Boulangerie Roux', amount: 312, due: '2026-11-07', status: 'overdue' },
  { id: 'INV-1037', client: 'Garage Petit', amount: 2290, due: '2026-12-01', status: 'paid' },
  { id: 'INV-1036', client: 'Cabinet Lemaire', amount: 980, due: '2026-10-30', status: 'overdue' },
];

export default function InvoicesPage() {
  return (
    <Box sx={{ maxWidth: 1100 }}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4">Invoices</Typography>
          <Typography sx={{ color: MUTED, fontSize: 12 }}>{invoices.length} invoices, 2 overdue</Typography>
        </Box>
        <Button variant="contained" href="/invoices/new">
          + New
        </Button>
      </Stack>

      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <TextField size="small" placeholder="Search invoices" />
        <Chip label="All" color="primary" />
        <Chip label="Overdue" variant="outlined" />
        <Chip label="Drafts" variant="outlined" />
        <Button variant="contained" disabled>
          Bulk send
        </Button>
      </Stack>

      <InvoiceTable invoices={invoices} />
    </Box>
  );
}
