import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useEffect } from 'react';
import { AcademyShell } from '@/components/AcademyShell';
import { ProgressProvider } from '@/hooks/useProgress';
import '@/styles/globals.css';
import '@/styles/tutor.css';
import '@/styles/lesson-interactions.css';

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        console.error('The Academy offline cache could not be registered.');
      });
    }
  }, []);

  return (
    <ProgressProvider>
      <Head>
        <title>AI Engineer Academy — Learn by building</title>
        <meta name="description" content="A hands-on learning path from your first line of Python to production-ready AI engineering." />
        <meta name="theme-color" content="#0c111b" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="manifest" href="/manifest.json" />
      </Head>
      <AcademyShell><Component {...pageProps} /></AcademyShell>
    </ProgressProvider>
  );
}
