import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0, // Always verify cached data in the background against Supabase
      gcTime: 10 * 60 * 1000, // Keep in garbage collection cache for 10 minutes
      refetchOnMount: 'always',
      refetchOnWindowFocus: true, // Sync silently in background when switching tabs/windows
      refetchOnReconnect: true,
      retry: 1,
    },
  },
});
