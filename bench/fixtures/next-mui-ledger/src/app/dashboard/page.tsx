import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import PaymentsIcon from '@mui/icons-material/Payments';
import GroupIcon from '@mui/icons-material/Group';
import StatCard from '@/components/StatCard';
import styles from './Dashboard.module.css';

const activity = [
  { id: 1, text: 'INV-1042 paid by Moreau & Fils', when: '2h ago' },
  { id: 2, text: 'INV-1039 is 14 days overdue', when: '5h ago' },
  { id: 3, text: 'New client: Atelier Brun', when: 'yesterday' },
  { id: 4, text: 'INV-1037 sent to Garage Petit', when: 'yesterday' },
];

export default function DashboardPage() {
  return (
    <Box className={styles.fadeIn}>
      <div className="legacy-banner">NEW: RECURRING INVOICES ARE HERE</div>

      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mt: 5, mb: '18px' }}>
        <Typography variant="h4">Overview</Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" href="/invoices/new">
            New invoice
          </Button>
          <Button variant="contained" color="secondary">
            Export
          </Button>
          <Button variant="contained" color="success">
            Send reminders
          </Button>
        </Stack>
      </Stack>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 3 }}>
        <StatCard label="Outstanding" value="€18,420" delta="+4.2%" up icon={<ReceiptLongIcon />} tint="#e3f2fd" />
        <StatCard label="Overdue" value="€3,150" delta="+12%" up={false} icon={<WarningAmberIcon />} tint="#ffebee" />
        <StatCard label="Paid this month" value="€26,800" delta="+8.1%" up icon={<PaymentsIcon />} tint="#e8f5e9" />
        <StatCard label="Active clients" value="64" delta="+2" up icon={<GroupIcon />} tint="#f3e5f5" />
      </Box>

      <section className={styles.panel}>
        <h6 className={styles.panelTitle}>Recent activity</h6>
        <ul className={styles.activity}>
          {activity.map((a) => (
            <li key={a.id}>
              {a.text}
              <time>{a.when}</time>
            </li>
          ))}
        </ul>
      </section>

      <Box sx={{ mt: 10, p: 5, bgcolor: 'background.paper', borderRadius: 3 }}>
        <Typography sx={{ fontWeight: 600, mb: 2 }}>Cash flow</Typography>
        <Box sx={{ display: 'flex', gap: 3.5, alignItems: 'flex-end', height: 120 }}>
          {[40, 65, 52, 80, 71, 95].map((h, i) => (
            <Box key={i} sx={{ width: 28, height: `${h}%`, bgcolor: ['#2a7de1', '#ff7043', '#4caf50', '#ffb300', '#9c27b0', '#00bcd4'][i] }} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
