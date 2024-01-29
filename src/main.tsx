import { AuthProvider } from '@momokado/auth/hooks/use-auth/auth.provider';
import { NotificationProvider } from '@momokado/common/notifications/notification.provider';
import '@momokado/index.css';
import { router } from '@momokado/router';
import { Theme } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';

const queryClient = new QueryClient();
axios.defaults.withCredentials = true;

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <Theme
            accentColor="ruby"
            panelBackground="solid"
            radius="large"
        >
            <AuthProvider>
                <QueryClientProvider client={queryClient}>
                    <NotificationProvider>
                        <RouterProvider router={router} />
                    </NotificationProvider>
                </QueryClientProvider>
            </AuthProvider>
        </Theme>
    </React.StrictMode>,
);
