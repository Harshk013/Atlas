'use client';

import { useEffect, useState } from 'react';
import { api } from '../lib/api';

type ConnectionStatus = 'Checking...' | 'Connected' | 'Disconnected';

export default function Home() {
  const [status, setStatus] = useState<ConnectionStatus>('Checking...');

  useEffect(() => {
    async function checkHealth() {
      try {
        const response = await api.get('/health');
        if (response.data?.status === 'ok') {
          setStatus('Connected');
        } else {
          setStatus('Disconnected');
        }
      } catch {
        setStatus('Disconnected');
      }
    }

    checkHealth();
  }, []);

  const statusColor =
    status === 'Connected'
      ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400'
      : status === 'Disconnected'
        ? 'bg-rose-500/10 text-rose-600 border-rose-500/20 dark:text-rose-400'
        : 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400';

  const dotColor =
    status === 'Connected'
      ? 'bg-emerald-500'
      : status === 'Disconnected'
        ? 'bg-rose-500'
        : 'bg-amber-500 animate-pulse';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-6 font-sans dark:bg-black">
      <main className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Atlas Backend Status
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Checking <code className="font-mono text-xs">/health</code> endpoint
          </p>
        </div>

        <div
          className={`flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium ${statusColor}`}
        >
          <span className={`h-2.5 w-2.5 rounded-full ${dotColor}`} />
          <span>{status}</span>
        </div>
      </main>
    </div>
  );
}
