'use client';

import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  return (
    <div>
      <Navbar styles={theme.navbar} basePath="/preview" />
      <main style={{ minHeight: 'calc(100vh - 80px)' }}>{children}</main>
      <Footer styles={theme.footer} basePath="/preview" />
    </div>
  );
}


