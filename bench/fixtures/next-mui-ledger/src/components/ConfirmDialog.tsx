'use client';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';

type Props = {
  open: boolean;
  onYes: () => void;
  onNo: () => void;
};

export default function ConfirmDialog({ open, onYes, onNo }: Props) {
  return (
    <Dialog open={open} onClose={onNo}>
      <DialogTitle>Are you sure?</DialogTitle>
      <DialogContent>This action cannot be undone.</DialogContent>
      <DialogActions>
        <Button onClick={onNo}>No</Button>
        <Button variant="contained" onClick={onYes} autoFocus>
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
