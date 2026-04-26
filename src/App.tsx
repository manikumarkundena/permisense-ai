import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { useAppStore } from './store/useAppStore';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { useNetworkMonitoring } from './hooks/useNetworkMonitoring';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export default function App() {
  const isSecureSystemEntered = useAppStore((state) => state.isSecureSystemEntered);
  useNetworkMonitoring();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-cyber-black text-white selection:bg-cyber-cyan selection:text-cyber-black">
        {isSecureSystemEntered ? (
          <Dashboard />
        ) : (
          <LandingPage />
        )}
        <Toaster 
          theme="dark" 
          position="top-right" 
          richColors 
          toastOptions={{
            style: {
              background: 'rgba(5, 7, 13, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 245, 255, 0.2)',
              color: '#fff',
            }
          }}
        />
      </div>
    </QueryClientProvider>
  );
}
