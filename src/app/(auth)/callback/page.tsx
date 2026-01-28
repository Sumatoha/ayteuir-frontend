'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/auth';
import { useTranslation } from '@/lib/i18n';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((state) => state.login);
  const t = useTranslation();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const handleCallback = async () => {
      // Check for token in URL (from backend redirect)
      const token = searchParams.get('token');
      const errorParam = searchParams.get('error');

      console.log('[Callback] Starting auth flow', {
        hasToken: !!token,
        tokenLength: token?.length,
        errorParam
      });

      if (errorParam) {
        const errorDesc = searchParams.get('error_description') || 'Authentication failed';
        console.log('[Callback] Error param found:', errorParam, errorDesc);
        setStatus('error');
        setError(errorDesc);
        return;
      }

      if (!token) {
        console.log('[Callback] No token in URL');
        setStatus('error');
        setError('No authentication token received');
        return;
      }

      try {
        console.log('[Callback] Calling login with token...');
        const success = await login(token);
        console.log('[Callback] Login result:', success);

        if (success) {
          setStatus('success');
          console.log('[Callback] Success! Redirecting to dashboard in 1.5s...');
          setTimeout(() => {
            router.push('/dashboard');
          }, 1500);
        } else {
          console.log('[Callback] Login returned false - auth verification failed');
          setStatus('error');
          setError('Failed to verify authentication. Please try again.');
        }
      } catch (err) {
        console.error('[Callback] Exception during login:', err);
        setStatus('error');
        setError('Failed to complete authentication');
      }
    };

    handleCallback();
  }, [searchParams, login, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        {status === 'loading' && (
          <>
            <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
            <h1 className="text-2xl font-semibold mb-2">{t.auth.signingIn}</h1>
            <p className="text-muted-foreground">{t.auth.pleaseWait}</p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500" />
            <h1 className="text-2xl font-semibold mb-2">{t.auth.success}</h1>
            <p className="text-muted-foreground">{t.auth.redirecting}</p>
          </>
        )}

        {status === 'error' && (
          <>
            <XCircle className="w-12 h-12 mx-auto mb-4 text-destructive" />
            <h1 className="text-2xl font-semibold mb-2">{t.auth.failed}</h1>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button onClick={() => router.push('/')} variant="outline">
              {t.auth.backToHome}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

export default function CallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
            <h1 className="text-2xl font-semibold mb-2">Loading...</h1>
          </div>
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}
