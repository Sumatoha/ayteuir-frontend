'use client';

import { useI18n, Language } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'kk', name: 'Қазақша', flag: '🇰🇿' },
];

interface LanguageSwitcherProps {
  collapsed?: boolean;
  variant?: 'default' | 'minimal';
}

export function LanguageSwitcher({ collapsed = false, variant = 'default' }: LanguageSwitcherProps) {
  const { language, setLanguage } = useI18n();
  const currentLang = languages.find((l) => l.code === language) || languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size={collapsed ? 'icon' : 'default'}
          className={cn(
            'text-muted-foreground hover:text-foreground',
            collapsed ? 'w-9 h-9' : 'justify-start gap-2'
          )}
        >
          {variant === 'minimal' ? (
            <Globe className="w-4 h-4" />
          ) : (
            <>
              <span className="text-base">{currentLang.flag}</span>
              {!collapsed && <span className="text-sm">{currentLang.name}</span>}
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={cn(
              'cursor-pointer',
              language === lang.code && 'bg-accent'
            )}
          >
            <span className="mr-2">{lang.flag}</span>
            <span>{lang.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
