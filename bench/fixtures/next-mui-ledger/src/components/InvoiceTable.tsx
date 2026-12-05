'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import ArchiveIcon from '@mui/icons-material/Archive';
import ConfirmDialog from './ConfirmDialog';
import { SUCCESS, DANGER, WARNING } from '@/styles/colors';

export type Invoice = {
  id: string;
  client: string;
  amount: number;
  due: string;
  status: 'paid' | 'overdue' | 'draft';
};

const statusColor = { paid: SUCCESS, overdue: DANGER, draft: WARNING };

export default function InvoiceTable({ invoices }: { invoices: Invoice[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(invoices);
  const [archiving, setArchiving] = useState<string | null>(null);
  const [toast, setToast] = useState<Invoice | null>(null);

  const remove = (inv: Invoice) => {
    setRows((r) => r.filter((x) => x.id !== inv.id));
    setToast(inv);
  };

  const undo = () => {
    if (toast) setRows((r) => [...r, toast]);
    setToast(null);
  };

  return (
    <>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Invoice</TableCell>
            <TableCell>Client</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Due</TableCell>
            <TableCell />
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((inv) => (
            <TableRow
              key={inv.id}
              hover
              onClick={() => router.push(`/invoices/${inv.id}`)}
              sx={{ cursor: 'pointer', '& .row-actions': { opacity: 0 }, '&:hover .row-actions': { opacity: 1 } }}
            >
              <TableCell>{inv.id}</TableCell>
              <TableCell>{inv.client}</TableCell>
              <TableCell>{inv.amount.toFixed(2)} €</TableCell>
              <TableCell>{inv.due}</TableCell>
              <TableCell>
                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: statusColor[inv.status] }} />
              </TableCell>
              <TableCell align="right">
                <Box className="row-actions" sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      setArchiving(inv.id);
                    }}
                  >
                    <ArchiveIcon fontSize="inherit" />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(inv);
                    }}
                  >
                    <DeleteIcon fontSize="inherit" />
                  </IconButton>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <ConfirmDialog
        open={archiving !== null}
        onNo={() => setArchiving(null)}
        onYes={() => {
          setRows((r) => r.filter((x) => x.id !== archiving));
          setArchiving(null);
        }}
      />

      <Snackbar
        open={toast !== null}
        autoHideDuration={3000}
        onClose={() => setToast(null)}
        message={toast ? `Invoice ${toast.id} deleted` : ''}
        action={
          <Button color="secondary" size="small" onClick={undo}>
            Undo
          </Button>
        }
      />
    </>
  );
}
