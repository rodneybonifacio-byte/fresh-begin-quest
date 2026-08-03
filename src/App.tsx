import { BrowserRouter } from 'react-router-dom';
import { LoaderProvider } from './providers/LoadingSpinnerContext';
import { GlobalConfigProvider } from './providers/GlobalConfigContext';
import { RouterBase } from './router';

import { InstallButton } from './components/InstallButton';
import { useEffect } from 'react';
import Clarity from '@microsoft/clarity';

// Auto-reload on chunk load failure (stale PWA cache)
// Unregisters service worker + clears caches, then reloads (max 1x per 30s)
const handleChunkError = () => {
    const last = Number(sessionStorage.getItem('chunk-reload') || 0);
    if (Date.now() - last < 30000) return;
    sessionStorage.setItem('chunk-reload', String(Date.now()));

    const cleanup: Promise<unknown>[] = [];
    if ('serviceWorker' in navigator) {
        cleanup.push(
            navigator.serviceWorker.getRegistrations()
                .then((regs) => Promise.all(regs.map((r) => r.unregister())))
                .catch(() => undefined)
        );
    }
    if ('caches' in window) {
        cleanup.push(
            caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).catch(() => undefined)
        );
    }
    Promise.all(cleanup).finally(() => {
        // cache-busting reload to force a fresh index.html + manifest
        const url = new URL(window.location.href);
        url.searchParams.set('_cb', String(Date.now()));
        window.location.replace(url.toString());
    });
};


window.addEventListener('error', (event) => {
    if (
        event.message?.includes('Failed to fetch dynamically imported module') ||
        event.message?.includes('Importing a module script failed') ||
        event.message?.includes('dynamically imported module')
    ) {
        handleChunkError();
    }
});

window.addEventListener('unhandledrejection', (event) => {
    const msg = event.reason?.message || '';
    if (
        msg.includes('Failed to fetch dynamically imported module') ||
        msg.includes('Importing a module script failed') ||
        msg.includes('dynamically imported module')
    ) {
        handleChunkError();
    }
});


export default function App() {

    useEffect(() => {
        // enviar somente se o ambiente for produção
        if (process.env.NODE_ENV === 'production' && import.meta.env.VITE_CLARITY_ID) {
            try {
                Clarity.init(import.meta.env.VITE_CLARITY_ID);
            } catch (e) {
                console.warn('Clarity init failed:', e);
            }
        }
    }, []);

    const locationPath = '/';
    return (
        <BrowserRouter basename={locationPath}>
            <LoaderProvider>
                <GlobalConfigProvider>
                    <RouterBase />
                    <InstallButton />
                </GlobalConfigProvider>
            </LoaderProvider>
        </BrowserRouter>
    );
}