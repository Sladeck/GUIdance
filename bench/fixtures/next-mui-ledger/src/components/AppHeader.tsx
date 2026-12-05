'use client';

import { useContext } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import NotificationsIcon from '@mui/icons-material/Notifications';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlineOutlined';
import Tooltip from '@mui/material/Tooltip';
import { DarkModeContext } from '@/app/providers';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/invoices', label: 'Invoices' },
  { href: '/settings', label: 'Settings' },
];

export default function AppHeader() {
  const { toggle } = useContext(DarkModeContext);

  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
      <Toolbar sx={{ gap: 5, minHeight: 56 }}>
        <Link href="/dashboard">
          <Image src="/logo.svg" alt="" width={120} height={28} />
        </Link>
        <Box component="nav" sx={{ display: 'flex', gap: 6, ml: 6 }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} style={{ fontSize: 13, color: '#777' }}>
              {l.label}
            </Link>
          ))}
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        <Tooltip title="Help and support">
          <IconButton aria-label="Help and support" href="/help">
            <HelpOutlineIcon />
          </IconButton>
        </Tooltip>
        <IconButton onClick={toggle}>
          <DarkModeIcon fontSize="small" />
        </IconButton>
        <IconButton>
          <Badge badgeContent={3} color="error">
            <NotificationsIcon fontSize="small" />
          </Badge>
        </IconButton>
        <Avatar sx={{ width: 26, height: 26, fontSize: 12 }}>JM</Avatar>
      </Toolbar>
    </AppBar>
  );
}
