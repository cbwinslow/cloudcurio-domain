import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/components/auth/AuthProvider';
import { Navigation } from '@/components/navigation/Navigation';
import { ThemeProvider } from '@/lib/theme/provider';
import { AppThemeProvider } from '@/lib/theme-manager';
import OctopusMascot from '@/components/mascot/octopus-mascot';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CloudPuzzles.cc - AI-Powered Research Platform',
  description: 'Advanced research tools, blog, and knowledge management platform powered by AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="theme-cloud">
      <body className={cn('min-h-screen bg-background font-sans antialiased', inter.className)}>
        <ThemeProvider>
          <AppThemeProvider>
            <AuthProvider>
              <div className="relative flex min-h-screen flex-col">
                <Navigation />
                <main className="flex-1">{children}</main>
                <OctopusMascot />
              </div>
            </AuthProvider>
          </AppThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}