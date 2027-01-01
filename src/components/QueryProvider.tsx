// src/components/QueryProvider.tsx

'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

interface QueryProviderProps {
  children: ReactNode;
}

// 브라우저에서 재사용하는 QueryClient
let browserQueryClient: QueryClient | undefined;

// 서버는 렌더링마다, 브라우저는 한 번만 생성
function getQueryClient() {
  if (typeof window === 'undefined') return new QueryClient();

  browserQueryClient ??= new QueryClient();

  return browserQueryClient;
}

export default function QueryProvider({ children }: QueryProviderProps) {
  return (
    <QueryClientProvider client={getQueryClient()}>
      {children}
    </QueryClientProvider>
  );
}
