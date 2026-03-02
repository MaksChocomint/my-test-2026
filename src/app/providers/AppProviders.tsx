import React, { PropsWithChildren } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider } from 'antd';
import { queryClient } from './query-client';
import { antdTheme } from './antd-theme';
import { GlobalStyle } from '../styles/global';

export const AppProviders: React.FC<PropsWithChildren<{}>> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider theme={antdTheme}>
        <GlobalStyle />
        {children}
      </ConfigProvider>
    </QueryClientProvider>
  );
};
