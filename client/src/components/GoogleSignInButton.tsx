'use client';

import { useEffect, useRef, useState } from 'react';
import { Info } from 'lucide-react';

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (opts: {
            client_id: string;
            callback: (response: { credential: string }) => void;
          }) => void;
          renderButton: (
            element: HTMLElement,
            opts: Record<string, unknown>,
          ) => void;
        };
      };
    };
  }
}

const GIS_SRC = 'https://accounts.google.com/gsi/client';

/** Load the Google Identity Services script once per page (shared across
 * logins/registers and SPA navigations). Resolves when `google.accounts.id`
 * is ready, rejects on network failure. */
let gisPromise: Promise<void> | null = null;
function loadGis(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.google?.accounts?.id) return Promise.resolve();
  if (gisPromise) return gisPromise;
  gisPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${GIS_SRC}"]`,
    );
    if (existing) {
      // Script tag exists (e.g. added by another mount) — wait for it.
      if (window.google?.accounts?.id) return resolve();
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => {
          gisPromise = null;
          reject(new Error('Google script failed to load'));
        },
        { once: true },
      );
      // Fallback poll in case load already fired before we listened.
      const started = Date.now();
      const poll = window.setInterval(() => {
        if (window.google?.accounts?.id) {
          window.clearInterval(poll);
          resolve();
        } else if (Date.now() - started > 10000) {
          window.clearInterval(poll);
          gisPromise = null;
          reject(new Error('Google script timed out'));
        }
      }, 200);
      return;
    }
    const script = document.createElement('script');
    script.src = GIS_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      gisPromise = null;
      reject(new Error('Google script failed to load'));
    };
    document.head.appendChild(script);
  });
  return gisPromise;
}

/**
 * Official Google Sign-In button (Google Identity Services).
 * If NEXT_PUBLIC_GOOGLE_CLIENT_ID is not configured, shows a muted
 * placeholder instead — no client ID is ever invented or hardcoded.
 */
export default function GoogleSignInButton({
  onToken,
}: {
  onToken: (idToken: string) => void;
}) {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? '';
  const buttonRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    if (!clientId || !buttonRef.current) return;
    let cancelled = false;
    setFailed(false);
    loadGis()
      .then(() => {
        if (cancelled || !buttonRef.current) return;
        const gis = window.google?.accounts?.id;
        if (!gis) {
          setFailed(true);
          return;
        }
        try {
          buttonRef.current.innerHTML = '';
          gis.initialize({
            client_id: clientId,
            callback: (response) => {
              if (response.credential) onTokenRef.current(response.credential);
            },
          });
          gis.renderButton(buttonRef.current, {
            theme: 'outline',
            size: 'large',
            width: 320,
          });
        } catch {
          if (!cancelled) setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [clientId]);

  if (!clientId) {
    return (
      <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-500">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
        <span>Google sign-in will be available once it is configured.</span>
      </div>
    );
  }

  if (failed) {
    return (
      <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-800">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        <span>
          Could not load Google sign-in. Check your connection and refresh the
          page.
        </span>
      </div>
    );
  }

  return (
    <div className="flex min-h-[44px] items-center justify-center">
      <div ref={buttonRef} className="[&>div]:!w-full" />
    </div>
  );
}
