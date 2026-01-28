'use client';

import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  const t = useTranslation();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-6 sm:mb-8 -ml-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.common.back}
          </Button>
        </Link>

        <h1 className="text-2xl sm:text-4xl font-bold mb-2">{t.privacy.title}</h1>
        <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8">{t.privacy.lastUpdated}: 20.01.2025</p>

        <div className="prose prose-invert max-w-none space-y-6 sm:space-y-8">
          {/* Introduction */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.intro.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{t.privacy.sections.intro.content}</p>
          </section>

          {/* Data Collection */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.dataCollection.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{t.privacy.sections.dataCollection.description}</p>
            <ul className="list-disc list-inside space-y-1.5 sm:space-y-2 text-sm sm:text-base text-muted-foreground">
              {t.privacy.sections.dataCollection.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Data Usage */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.dataUsage.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{t.privacy.sections.dataUsage.description}</p>
            <ul className="list-disc list-inside space-y-1.5 sm:space-y-2 text-sm sm:text-base text-muted-foreground">
              {t.privacy.sections.dataUsage.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Third Party Services */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.thirdParty.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{t.privacy.sections.thirdParty.description}</p>
            <ul className="list-disc list-inside space-y-1.5 sm:space-y-2 text-sm sm:text-base text-muted-foreground">
              {t.privacy.sections.thirdParty.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Data Storage */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.dataStorage.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{t.privacy.sections.dataStorage.content}</p>
          </section>

          {/* User Rights */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.userRights.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{t.privacy.sections.userRights.description}</p>
            <ul className="list-disc list-inside space-y-1.5 sm:space-y-2 text-sm sm:text-base text-muted-foreground">
              {t.privacy.sections.userRights.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Data Retention */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.dataRetention.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{t.privacy.sections.dataRetention.content}</p>
          </section>

          {/* Security */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.security.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{t.privacy.sections.security.content}</p>
          </section>

          {/* Changes */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.changes.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{t.privacy.sections.changes.content}</p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">{t.privacy.sections.contact.title}</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4">{t.privacy.sections.contact.description}</p>
            <div className="bg-muted/30 rounded-lg p-4 sm:p-6 space-y-1.5 sm:space-y-2">
              <p className="text-sm sm:text-base text-foreground font-medium">ИП Ayteuir</p>
              <p className="text-sm sm:text-base text-muted-foreground break-all">Email: kakenov.tokmyrza@gmail.com</p>
              <p className="text-sm sm:text-base text-muted-foreground">{t.privacy.sections.contact.location}: Казахстан, Алматы</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
