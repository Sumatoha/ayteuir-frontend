'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth';
import { useTranslation } from '@/lib/i18n';
import { api } from '@/lib/api';
import { Zap, MessageSquare, Bot, ArrowRight, Sparkles, Shield } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { LanguageSwitcher } from '@/components/language-switcher';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuthStore();
  const t = useTranslation();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleLogin = () => {
    window.location.href = api.getOAuthUrl();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <nav className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Image
                src="/icons/icon-192.png"
                alt="Ayteuir"
                width={36}
                height={36}
                className="rounded-xl sm:w-10 sm:h-10"
              />
              <span className="text-lg sm:text-xl font-semibold">ayteuir</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <LanguageSwitcher variant="minimal" />
              <Button onClick={handleLogin} variant="outline" className="rounded-full text-sm px-3 sm:px-4 h-9 sm:h-10">
                {t.landing.hero.cta}
              </Button>
            </div>
          </nav>
        </header>

        {/* Hero */}
        <main className="container mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-16 sm:pb-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 sm:mb-8">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
              <span className="text-xs sm:text-sm text-muted-foreground">{t.landing.features.auto.title}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-4 sm:mb-6">
              {t.landing.hero.title}
            </h1>

            <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-12 px-2">
              {t.landing.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button
                onClick={handleLogin}
                size="lg"
                className="w-full sm:w-auto rounded-full px-6 sm:px-8 h-12 sm:h-14 text-base sm:text-lg glow-primary"
              >
                {t.landing.hero.cta}
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto rounded-full px-6 sm:px-8 h-12 sm:h-14 text-base sm:text-lg"
              >
                {t.landing.hero.learnMore}
              </Button>
            </div>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mt-16 sm:mt-32 max-w-5xl mx-auto">
            <FeatureCard
              icon={<Bot className="w-5 h-5 sm:w-6 sm:h-6" />}
              title={t.landing.features.ai.title}
              description={t.landing.features.ai.description}
            />
            <FeatureCard
              icon={<MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />}
              title={t.landing.features.templates.title}
              description={t.landing.features.templates.description}
            />
            <FeatureCard
              icon={<Zap className="w-5 h-5 sm:w-6 sm:h-6" />}
              title={t.landing.features.auto.title}
              description={t.landing.features.auto.description}
            />
          </div>
        </main>

        {/* Footer */}
        <footer className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 border-t border-border/50">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <span>&copy; 2025 Ayteuir</span>
            </div>
            <div className="flex items-center gap-4 sm:gap-6">
              <Link
                href="/privacy"
                className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {t.privacy.title}
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-card/50 border border-border/50 hover:border-primary/50 transition-all duration-300">
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-base sm:text-lg font-semibold mb-1.5 sm:mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-muted-foreground">{description}</p>
    </div>
  );
}
