import App from '@momokado/App.tsx';
import '@momokado/index.css';
import { Theme } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';
import React from 'react';
import ReactDOM from 'react-dom/client';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <Theme
            accentColor="ruby"
            panelBackground="solid"
            radius="large"
        >
            <App />
        </Theme>
    </React.StrictMode>,
);
