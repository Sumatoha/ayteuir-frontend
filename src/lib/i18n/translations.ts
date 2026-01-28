export const translations = {
  en: {
    // Common
    common: {
      loading: 'Loading...',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      create: 'Create',
      update: 'Update',
      refresh: 'Refresh',
      retry: 'Retry',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      search: 'Search',
      filter: 'Filter',
      all: 'All',
      active: 'Active',
      inactive: 'Inactive',
      enabled: 'Enabled',
      disabled: 'Disabled',
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      confirm: 'Confirm',
      yes: 'Yes',
      no: 'No',
    },

    // Landing page
    landing: {
      hero: {
        title: 'Automate Your Threads Replies',
        subtitle: 'AI-powered auto-replies for your Threads mentions. Save time and engage with your audience 24/7.',
        cta: 'Connect with Threads',
        learnMore: 'Learn More',
      },
      features: {
        title: 'Features',
        ai: {
          title: 'AI-Powered Analysis',
          description: 'Automatically analyze mentions for sentiment, intent, and urgency using GPT-4.',
        },
        templates: {
          title: 'Smart Templates',
          description: 'Create response templates for different types of mentions - complaints, questions, praise.',
        },
        auto: {
          title: 'Auto-Reply',
          description: 'Automatically respond to mentions based on AI analysis and your templates.',
        },
        analytics: {
          title: 'Analytics',
          description: 'Track your mentions, response times, and engagement metrics.',
        },
      },
    },

    // Auth
    auth: {
      signingIn: 'Signing you in...',
      pleaseWait: 'Please wait while we complete the authentication',
      success: 'Success!',
      redirecting: 'Redirecting to dashboard...',
      failed: 'Authentication Failed',
      backToHome: 'Back to Home',
    },

    // Dashboard
    dashboard: {
      title: 'Dashboard',
      subtitle: 'Overview of your auto-reply activity',
      autoReply: {
        title: 'Auto-Reply',
        enabled: 'Enabled',
        disabled: 'Disabled',
        description: 'Automatically respond to mentions',
      },
      stats: {
        totalMentions: 'Total Mentions',
        replied: 'Replied',
        pending: 'Pending',
        failed: 'Failed',
      },
      recentMentions: 'Recent Mentions',
      viewAll: 'View All',
      noMentions: 'No mentions yet',
      noMentionsDesc: 'When someone mentions you on Threads, it will appear here.',
    },

    // Templates
    templates: {
      title: 'Templates',
      subtitle: 'Create response templates for different types of mentions',
      newTemplate: 'New Template',
      editTemplate: 'Edit Template',
      createFirst: 'Create your first template',
      noTemplates: 'No templates yet',
      noTemplatesDesc: 'Create templates to automatically respond to different types of mentions. Use variables like {{.Username}} for dynamic content.',
      form: {
        name: 'Name',
        namePlaceholder: 'e.g., Complaint Response',
        type: 'Mention Type',
        content: 'Response Template',
        contentPlaceholder: 'Hi @{{.Username}}, thank you for reaching out...',
        priority: 'Priority (lower = higher)',
        active: 'Active',
      },
      types: {
        complaint: 'Complaint',
        positive: 'Positive',
        question: 'Question',
        neutral: 'Neutral',
      },
      variables: {
        title: 'Template Variables',
        subtitle: 'Use these variables in your templates',
        username: "Author's username",
        displayName: "Author's display name",
        content: 'Original mention content',
        mentionType: 'Type of mention',
        sentiment: 'Sentiment score',
      },
      messages: {
        created: 'Template created',
        updated: 'Template updated',
        deleted: 'Template deleted',
        createError: 'Failed to create template',
        updateError: 'Failed to update template',
        deleteError: 'Failed to delete template',
      },
    },

    // Mentions
    mentions: {
      title: 'Mentions',
      subtitle: 'View and manage all mentions from your Threads account',
      searchPlaceholder: 'Search mentions...',
      filterByStatus: 'Filter by status',
      allStatuses: 'All statuses',
      pullFromThreads: 'Pull from Threads',
      syncing: 'Syncing...',
      syncComplete: 'Sync complete: {new} new mentions found ({checked} threads checked, {skipped} skipped)',
      syncError: 'Failed to sync mentions',
      noMentions: 'No mentions found',
      retryInitiated: 'Retry initiated',
      retryError: 'Failed to retry',
      status: {
        pending: 'Pending',
        processing: 'Processing',
        replied: 'Replied',
        skipped: 'Skipped',
        failed: 'Failed',
      },
      detail: {
        title: 'Mention Details',
        from: 'From',
        content: 'Content',
        aiAnalysis: 'AI Analysis',
        type: 'Type',
        sentiment: 'Sentiment',
        urgency: 'Urgency',
        intent: 'Intent',
        status: 'Status',
        received: 'Received',
        processed: 'Processed',
        viewOnThreads: 'View on Threads',
      },
    },

    // Settings
    settings: {
      title: 'Settings',
      subtitle: 'Configure your auto-reply preferences',
      saveChanges: 'Save Changes',
      saving: 'Saving...',
      saved: 'Settings saved',
      saveError: 'Failed to save settings',
      account: {
        title: 'Account',
        subtitle: 'Your Threads account information',
      },
      replySettings: {
        title: 'Reply Settings',
        subtitle: 'Configure how auto-replies work',
        delay: 'Reply Delay (seconds)',
        delayDesc: 'Wait this long before sending an auto-reply',
        maxReplies: 'Max Replies per Hour',
        maxRepliesDesc: 'Rate limit to avoid spam and API limits',
        ignoreVerified: 'Ignore Verified Accounts',
        ignoreVerifiedDesc: "Don't auto-reply to verified accounts",
      },
      ignoreKeywords: {
        title: 'Ignore Keywords',
        subtitle: 'Skip auto-replies for mentions containing these words',
        addPlaceholder: 'Add keyword...',
        noKeywords: 'No keywords added yet',
        alreadyExists: 'Keyword already exists',
      },
      dangerZone: {
        title: 'Danger Zone',
        subtitle: 'Irreversible actions that affect your account',
        deleteAccount: 'Delete Account',
        deleteConfirmTitle: 'Are you absolutely sure?',
        deleteConfirmDesc: 'This action cannot be undone. This will permanently delete your account and remove all your data including templates and mention history.',
        deleted: 'Account deleted',
        deleteError: 'Failed to delete account',
      },
      language: {
        title: 'Language',
        subtitle: 'Choose your preferred language',
      },
    },

    // Sidebar
    sidebar: {
      dashboard: 'Dashboard',
      templates: 'Templates',
      mentions: 'Mentions',
      keywords: 'Keywords',
      settings: 'Settings',
      logout: 'Logout',
    },

    // Privacy Policy
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated',
      sections: {
        intro: {
          title: 'Introduction',
          content: 'IE Ayteuir ("we", "our", or "us") operates the Ayteuir service for automating responses to mentions on the Threads social network. This Privacy Policy explains how we collect, use, disclose, and protect your information when you use our service.',
        },
        dataCollection: {
          title: 'Information We Collect',
          description: 'When you use our service, we collect the following information:',
          items: [
            'Threads account data: username, display name, profile picture URL',
            'Authentication tokens: access and refresh tokens for Threads API access',
            'Mentions: content of posts that mention your account',
            'Templates: response templates you create',
            'Settings: your auto-reply preferences and configuration',
            'Usage data: interaction logs with our service',
          ],
        },
        dataUsage: {
          title: 'How We Use Your Information',
          description: 'We use your information for the following purposes:',
          items: [
            'To provide and maintain the auto-reply service',
            'To analyze mentions using AI and generate appropriate responses',
            'To personalize your experience based on your settings',
            'To improve our service and develop new features',
            'To communicate with you about service updates',
          ],
        },
        thirdParty: {
          title: 'Third-Party Services',
          description: 'We use the following third-party services to operate Ayteuir:',
          items: [
            'Meta/Threads API: for accessing your Threads account and posting replies',
            'OpenAI API: for AI-powered analysis of mentions (GPT-4)',
            'MongoDB Atlas: for secure data storage',
            'AWS: for hosting and infrastructure',
          ],
        },
        dataStorage: {
          title: 'Data Storage and Security',
          content: 'Your data is stored securely on MongoDB Atlas servers. Access tokens are encrypted. We implement industry-standard security measures to protect your information from unauthorized access, alteration, or destruction.',
        },
        userRights: {
          title: 'Your Rights',
          description: 'You have the following rights regarding your data:',
          items: [
            'Access: view all data we have about you',
            'Correction: update your information',
            'Deletion: delete your account and all associated data',
            'Export: request a copy of your data',
            'Opt-out: disable auto-replies at any time',
          ],
        },
        dataRetention: {
          title: 'Data Retention',
          content: 'We retain your data for as long as your account is active. When you delete your account, all your data including templates, mentions history, and settings are permanently deleted within 30 days.',
        },
        security: {
          title: 'Security',
          content: 'We take the security of your data seriously. All data is transmitted over HTTPS. Access tokens are encrypted at rest. We regularly review and update our security practices.',
        },
        changes: {
          title: 'Changes to This Policy',
          content: 'We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.',
        },
        contact: {
          title: 'Contact Us',
          description: 'If you have any questions about this Privacy Policy, please contact us:',
          location: 'Location',
        },
      },
    },
  },

  ru: {
    // Common
    common: {
      loading: 'Загрузка...',
      save: 'Сохранить',
      cancel: 'Отмена',
      delete: 'Удалить',
      edit: 'Редактировать',
      create: 'Создать',
      update: 'Обновить',
      refresh: 'Обновить',
      retry: 'Повторить',
      back: 'Назад',
      next: 'Далее',
      previous: 'Назад',
      search: 'Поиск',
      filter: 'Фильтр',
      all: 'Все',
      active: 'Активно',
      inactive: 'Неактивно',
      enabled: 'Включено',
      disabled: 'Выключено',
      success: 'Успешно',
      error: 'Ошибка',
      warning: 'Предупреждение',
      confirm: 'Подтвердить',
      yes: 'Да',
      no: 'Нет',
    },

    // Landing page
    landing: {
      hero: {
        title: 'Автоматизируйте ответы в Threads',
        subtitle: 'ИИ-автоответы на упоминания в Threads. Экономьте время и взаимодействуйте с аудиторией 24/7.',
        cta: 'Подключить Threads',
        learnMore: 'Узнать больше',
      },
      features: {
        title: 'Возможности',
        ai: {
          title: 'ИИ-анализ',
          description: 'Автоматический анализ упоминаний на тональность, намерение и срочность с помощью GPT-4.',
        },
        templates: {
          title: 'Умные шаблоны',
          description: 'Создавайте шаблоны ответов для разных типов упоминаний — жалоб, вопросов, похвалы.',
        },
        auto: {
          title: 'Автоответы',
          description: 'Автоматические ответы на упоминания на основе ИИ-анализа и ваших шаблонов.',
        },
        analytics: {
          title: 'Аналитика',
          description: 'Отслеживайте упоминания, время ответа и метрики вовлечённости.',
        },
      },
    },

    // Auth
    auth: {
      signingIn: 'Выполняется вход...',
      pleaseWait: 'Пожалуйста, подождите, пока мы завершим авторизацию',
      success: 'Успешно!',
      redirecting: 'Перенаправление в панель управления...',
      failed: 'Ошибка авторизации',
      backToHome: 'На главную',
    },

    // Dashboard
    dashboard: {
      title: 'Панель управления',
      subtitle: 'Обзор активности автоответов',
      autoReply: {
        title: 'Автоответы',
        enabled: 'Включены',
        disabled: 'Выключены',
        description: 'Автоматически отвечать на упоминания',
      },
      stats: {
        totalMentions: 'Всего упоминаний',
        replied: 'Отвечено',
        pending: 'В ожидании',
        failed: 'Ошибки',
      },
      recentMentions: 'Последние упоминания',
      viewAll: 'Смотреть все',
      noMentions: 'Пока нет упоминаний',
      noMentionsDesc: 'Когда кто-то упомянет вас в Threads, это появится здесь.',
    },

    // Templates
    templates: {
      title: 'Шаблоны',
      subtitle: 'Создавайте шаблоны ответов для разных типов упоминаний',
      newTemplate: 'Новый шаблон',
      editTemplate: 'Редактировать шаблон',
      createFirst: 'Создайте первый шаблон',
      noTemplates: 'Пока нет шаблонов',
      noTemplatesDesc: 'Создавайте шаблоны для автоматических ответов. Используйте переменные вроде {{.Username}} для динамического контента.',
      form: {
        name: 'Название',
        namePlaceholder: 'например, Ответ на жалобу',
        type: 'Тип упоминания',
        content: 'Шаблон ответа',
        contentPlaceholder: 'Привет @{{.Username}}, спасибо за обращение...',
        priority: 'Приоритет (меньше = выше)',
        active: 'Активен',
      },
      types: {
        complaint: 'Жалоба',
        positive: 'Позитив',
        question: 'Вопрос',
        neutral: 'Нейтральный',
      },
      variables: {
        title: 'Переменные шаблона',
        subtitle: 'Используйте эти переменные в шаблонах',
        username: 'Имя пользователя автора',
        displayName: 'Отображаемое имя автора',
        content: 'Текст упоминания',
        mentionType: 'Тип упоминания',
        sentiment: 'Оценка тональности',
      },
      messages: {
        created: 'Шаблон создан',
        updated: 'Шаблон обновлён',
        deleted: 'Шаблон удалён',
        createError: 'Не удалось создать шаблон',
        updateError: 'Не удалось обновить шаблон',
        deleteError: 'Не удалось удалить шаблон',
      },
    },

    // Mentions
    mentions: {
      title: 'Упоминания',
      subtitle: 'Просмотр и управление упоминаниями из вашего аккаунта Threads',
      searchPlaceholder: 'Поиск упоминаний...',
      filterByStatus: 'Фильтр по статусу',
      allStatuses: 'Все статусы',
      pullFromThreads: 'Загрузить из Threads',
      syncing: 'Синхронизация...',
      syncComplete: 'Синхронизация завершена: {new} новых упоминаний ({checked} тредов проверено, {skipped} пропущено)',
      syncError: 'Не удалось синхронизировать',
      noMentions: 'Упоминания не найдены',
      retryInitiated: 'Повтор запущен',
      retryError: 'Не удалось повторить',
      status: {
        pending: 'Ожидание',
        processing: 'Обработка',
        replied: 'Отвечено',
        skipped: 'Пропущено',
        failed: 'Ошибка',
      },
      detail: {
        title: 'Детали упоминания',
        from: 'От',
        content: 'Содержание',
        aiAnalysis: 'ИИ-анализ',
        type: 'Тип',
        sentiment: 'Тональность',
        urgency: 'Срочность',
        intent: 'Намерение',
        status: 'Статус',
        received: 'Получено',
        processed: 'Обработано',
        viewOnThreads: 'Открыть в Threads',
      },
    },

    // Settings
    settings: {
      title: 'Настройки',
      subtitle: 'Настройте параметры автоответов',
      saveChanges: 'Сохранить',
      saving: 'Сохранение...',
      saved: 'Настройки сохранены',
      saveError: 'Не удалось сохранить',
      account: {
        title: 'Аккаунт',
        subtitle: 'Информация о вашем аккаунте Threads',
      },
      replySettings: {
        title: 'Настройки ответов',
        subtitle: 'Настройте работу автоответов',
        delay: 'Задержка ответа (секунды)',
        delayDesc: 'Подождать это время перед отправкой автоответа',
        maxReplies: 'Максимум ответов в час',
        maxRepliesDesc: 'Ограничение для избежания спама и лимитов API',
        ignoreVerified: 'Игнорировать верифицированных',
        ignoreVerifiedDesc: 'Не отвечать автоматически верифицированным аккаунтам',
      },
      ignoreKeywords: {
        title: 'Игнорируемые слова',
        subtitle: 'Пропускать упоминания с этими словами',
        addPlaceholder: 'Добавить слово...',
        noKeywords: 'Слова не добавлены',
        alreadyExists: 'Слово уже добавлено',
      },
      dangerZone: {
        title: 'Опасная зона',
        subtitle: 'Необратимые действия с вашим аккаунтом',
        deleteAccount: 'Удалить аккаунт',
        deleteConfirmTitle: 'Вы абсолютно уверены?',
        deleteConfirmDesc: 'Это действие необратимо. Все данные, включая шаблоны и историю упоминаний, будут удалены.',
        deleted: 'Аккаунт удалён',
        deleteError: 'Не удалось удалить аккаунт',
      },
      language: {
        title: 'Язык',
        subtitle: 'Выберите предпочтительный язык',
      },
    },

    // Sidebar
    sidebar: {
      dashboard: 'Панель',
      templates: 'Шаблоны',
      mentions: 'Упоминания',
      keywords: 'Ключевые слова',
      settings: 'Настройки',
      logout: 'Выйти',
    },

    // Privacy Policy
    privacy: {
      title: 'Политика конфиденциальности',
      lastUpdated: 'Последнее обновление',
      sections: {
        intro: {
          title: 'Введение',
          content: 'ИП Ayteuir («мы», «наш» или «нас») управляет сервисом Ayteuir для автоматизации ответов на упоминания в социальной сети Threads. Настоящая Политика конфиденциальности объясняет, как мы собираем, используем, раскрываем и защищаем вашу информацию при использовании нашего сервиса.',
        },
        dataCollection: {
          title: 'Информация, которую мы собираем',
          description: 'При использовании нашего сервиса мы собираем следующую информацию:',
          items: [
            'Данные аккаунта Threads: имя пользователя, отображаемое имя, URL фото профиля',
            'Токены аутентификации: токены доступа и обновления для работы с Threads API',
            'Упоминания: содержимое постов, в которых упоминается ваш аккаунт',
            'Шаблоны: созданные вами шаблоны ответов',
            'Настройки: ваши предпочтения и конфигурация автоответов',
            'Данные использования: логи взаимодействия с нашим сервисом',
          ],
        },
        dataUsage: {
          title: 'Как мы используем вашу информацию',
          description: 'Мы используем вашу информацию для следующих целей:',
          items: [
            'Для предоставления и поддержки сервиса автоответов',
            'Для анализа упоминаний с помощью ИИ и генерации подходящих ответов',
            'Для персонализации вашего опыта на основе настроек',
            'Для улучшения нашего сервиса и разработки новых функций',
            'Для связи с вами по поводу обновлений сервиса',
          ],
        },
        thirdParty: {
          title: 'Сторонние сервисы',
          description: 'Мы используем следующие сторонние сервисы для работы Ayteuir:',
          items: [
            'Meta/Threads API: для доступа к вашему аккаунту Threads и публикации ответов',
            'OpenAI API: для ИИ-анализа упоминаний (GPT-4)',
            'MongoDB Atlas: для безопасного хранения данных',
            'AWS: для хостинга и инфраструктуры',
          ],
        },
        dataStorage: {
          title: 'Хранение и безопасность данных',
          content: 'Ваши данные надёжно хранятся на серверах MongoDB Atlas. Токены доступа зашифрованы. Мы применяем стандартные меры безопасности для защиты вашей информации от несанкционированного доступа, изменения или уничтожения.',
        },
        userRights: {
          title: 'Ваши права',
          description: 'У вас есть следующие права в отношении ваших данных:',
          items: [
            'Доступ: просмотр всех данных, которые мы храним о вас',
            'Исправление: обновление вашей информации',
            'Удаление: удаление аккаунта и всех связанных данных',
            'Экспорт: запрос копии ваших данных',
            'Отказ: отключение автоответов в любое время',
          ],
        },
        dataRetention: {
          title: 'Срок хранения данных',
          content: 'Мы храним ваши данные, пока ваш аккаунт активен. При удалении аккаунта все ваши данные, включая шаблоны, историю упоминаний и настройки, будут безвозвратно удалены в течение 30 дней.',
        },
        security: {
          title: 'Безопасность',
          content: 'Мы серьёзно относимся к безопасности ваших данных. Все данные передаются по HTTPS. Токены доступа зашифрованы при хранении. Мы регулярно проверяем и обновляем наши практики безопасности.',
        },
        changes: {
          title: 'Изменения в политике',
          content: 'Мы можем время от времени обновлять эту Политику конфиденциальности. Мы уведомим вас о любых изменениях, опубликовав новую политику на этой странице и обновив дату «Последнее обновление».',
        },
        contact: {
          title: 'Связаться с нами',
          description: 'Если у вас есть вопросы по поводу этой Политики конфиденциальности, свяжитесь с нами:',
          location: 'Местоположение',
        },
      },
    },
  },

  kk: {
    // Common
    common: {
      loading: 'Жүктелуде...',
      save: 'Сақтау',
      cancel: 'Болдырмау',
      delete: 'Жою',
      edit: 'Өңдеу',
      create: 'Құру',
      update: 'Жаңарту',
      refresh: 'Жаңарту',
      retry: 'Қайталау',
      back: 'Артқа',
      next: 'Келесі',
      previous: 'Алдыңғы',
      search: 'Іздеу',
      filter: 'Сүзгі',
      all: 'Барлығы',
      active: 'Белсенді',
      inactive: 'Белсенді емес',
      enabled: 'Қосулы',
      disabled: 'Өшірулі',
      success: 'Сәтті',
      error: 'Қате',
      warning: 'Ескерту',
      confirm: 'Растау',
      yes: 'Иә',
      no: 'Жоқ',
    },

    // Landing page
    landing: {
      hero: {
        title: 'Threads жауаптарын автоматтандырыңыз',
        subtitle: 'Threads-тағы атауларға AI-автожауаптар. Уақытты үнемдеңіз және аудиториямен 24/7 байланыста болыңыз.',
        cta: 'Threads қосу',
        learnMore: 'Толығырақ',
      },
      features: {
        title: 'Мүмкіндіктер',
        ai: {
          title: 'AI-талдау',
          description: 'GPT-4 көмегімен атауларды тональділік, ниет және шұғылдық бойынша автоматты талдау.',
        },
        templates: {
          title: 'Ақылды үлгілер',
          description: 'Әртүрлі атаулар үшін жауап үлгілерін жасаңыз — шағымдар, сұрақтар, мақтау.',
        },
        auto: {
          title: 'Автожауаптар',
          description: 'AI-талдау және үлгілер негізінде атауларға автоматты жауаптар.',
        },
        analytics: {
          title: 'Аналитика',
          description: 'Атауларды, жауап уақытын және белсенділік метрикаларын бақылаңыз.',
        },
      },
    },

    // Auth
    auth: {
      signingIn: 'Кіру орындалуда...',
      pleaseWait: 'Авторизацияны аяқтағанша күте тұрыңыз',
      success: 'Сәтті!',
      redirecting: 'Басқару панеліне бағыттау...',
      failed: 'Авторизация қатесі',
      backToHome: 'Басты бетке',
    },

    // Dashboard
    dashboard: {
      title: 'Басқару панелі',
      subtitle: 'Автожауаптар белсенділігіне шолу',
      autoReply: {
        title: 'Автожауаптар',
        enabled: 'Қосулы',
        disabled: 'Өшірулі',
        description: 'Атауларға автоматты жауап беру',
      },
      stats: {
        totalMentions: 'Барлық атаулар',
        replied: 'Жауап берілді',
        pending: 'Күтуде',
        failed: 'Қателер',
      },
      recentMentions: 'Соңғы атаулар',
      viewAll: 'Барлығын көру',
      noMentions: 'Әзірге атаулар жоқ',
      noMentionsDesc: 'Біреу сізді Threads-та атағанда, ол осында пайда болады.',
    },

    // Templates
    templates: {
      title: 'Үлгілер',
      subtitle: 'Әртүрлі атаулар үшін жауап үлгілерін жасаңыз',
      newTemplate: 'Жаңа үлгі',
      editTemplate: 'Үлгіні өңдеу',
      createFirst: 'Бірінші үлгіні жасаңыз',
      noTemplates: 'Әзірге үлгілер жоқ',
      noTemplatesDesc: 'Автоматты жауаптар үшін үлгілер жасаңыз. Динамикалық мазмұн үшін {{.Username}} сияқты айнымалыларды қолданыңыз.',
      form: {
        name: 'Атауы',
        namePlaceholder: 'мысалы, Шағымға жауап',
        type: 'Атау түрі',
        content: 'Жауап үлгісі',
        contentPlaceholder: 'Сәлем @{{.Username}}, хабарласқаныңызға рахмет...',
        priority: 'Басымдық (аз = жоғары)',
        active: 'Белсенді',
      },
      types: {
        complaint: 'Шағым',
        positive: 'Позитив',
        question: 'Сұрақ',
        neutral: 'Бейтарап',
      },
      variables: {
        title: 'Үлгі айнымалылары',
        subtitle: 'Бұл айнымалыларды үлгілерде қолданыңыз',
        username: 'Автордың пайдаланушы аты',
        displayName: 'Автордың көрсетілетін аты',
        content: 'Атау мәтіні',
        mentionType: 'Атау түрі',
        sentiment: 'Тональділік бағасы',
      },
      messages: {
        created: 'Үлгі жасалды',
        updated: 'Үлгі жаңартылды',
        deleted: 'Үлгі жойылды',
        createError: 'Үлгіні жасау мүмкін болмады',
        updateError: 'Үлгіні жаңарту мүмкін болмады',
        deleteError: 'Үлгіні жою мүмкін болмады',
      },
    },

    // Mentions
    mentions: {
      title: 'Атаулар',
      subtitle: 'Threads аккаунтыңыздағы атауларды қарау және басқару',
      searchPlaceholder: 'Атауларды іздеу...',
      filterByStatus: 'Мәртебе бойынша сүзу',
      allStatuses: 'Барлық мәртебелер',
      pullFromThreads: 'Threads-тан жүктеу',
      syncing: 'Синхрондау...',
      syncComplete: 'Синхрондау аяқталды: {new} жаңа атау ({checked} тред тексерілді, {skipped} өткізілді)',
      syncError: 'Синхрондау мүмкін болмады',
      noMentions: 'Атаулар табылмады',
      retryInitiated: 'Қайталау басталды',
      retryError: 'Қайталау мүмкін болмады',
      status: {
        pending: 'Күтуде',
        processing: 'Өңделуде',
        replied: 'Жауап берілді',
        skipped: 'Өткізілді',
        failed: 'Қате',
      },
      detail: {
        title: 'Атау мәліметтері',
        from: 'Кімнен',
        content: 'Мазмұны',
        aiAnalysis: 'AI-талдау',
        type: 'Түрі',
        sentiment: 'Тональділік',
        urgency: 'Шұғылдық',
        intent: 'Ниет',
        status: 'Мәртебе',
        received: 'Алынды',
        processed: 'Өңделді',
        viewOnThreads: 'Threads-та ашу',
      },
    },

    // Settings
    settings: {
      title: 'Баптаулар',
      subtitle: 'Автожауап параметрлерін баптаңыз',
      saveChanges: 'Сақтау',
      saving: 'Сақталуда...',
      saved: 'Баптаулар сақталды',
      saveError: 'Сақтау мүмкін болмады',
      account: {
        title: 'Аккаунт',
        subtitle: 'Threads аккаунтыңыз туралы ақпарат',
      },
      replySettings: {
        title: 'Жауап баптаулары',
        subtitle: 'Автожауаптар жұмысын баптаңыз',
        delay: 'Жауап кідірісі (секунд)',
        delayDesc: 'Автожауап жібермес бұрын осынша күту',
        maxReplies: 'Сағатына максимум жауап',
        maxRepliesDesc: 'Спам және API лимиттерін болдырмау үшін шектеу',
        ignoreVerified: 'Верификацияланғандарды елемеу',
        ignoreVerifiedDesc: 'Верификацияланған аккаунттарға автоматты жауап бермеу',
      },
      ignoreKeywords: {
        title: 'Еленбейтін сөздер',
        subtitle: 'Бұл сөздері бар атауларды өткізу',
        addPlaceholder: 'Сөз қосу...',
        noKeywords: 'Сөздер қосылмаған',
        alreadyExists: 'Сөз бұрыннан бар',
      },
      dangerZone: {
        title: 'Қауіпті аймақ',
        subtitle: 'Аккаунтыңызға қайтарылмайтын әрекеттер',
        deleteAccount: 'Аккаунтты жою',
        deleteConfirmTitle: 'Сіз толық сенімдісіз бе?',
        deleteConfirmDesc: 'Бұл әрекетті қайтару мүмкін емес. Барлық деректер, соның ішінде үлгілер мен атаулар тарихы жойылады.',
        deleted: 'Аккаунт жойылды',
        deleteError: 'Аккаунтты жою мүмкін болмады',
      },
      language: {
        title: 'Тіл',
        subtitle: 'Қалаған тілді таңдаңыз',
      },
    },

    // Sidebar
    sidebar: {
      dashboard: 'Панель',
      templates: 'Үлгілер',
      mentions: 'Атаулар',
      keywords: 'Кілт сөздер',
      settings: 'Баптаулар',
      logout: 'Шығу',
    },

    // Privacy Policy
    privacy: {
      title: 'Құпиялылық саясаты',
      lastUpdated: 'Соңғы жаңарту',
      sections: {
        intro: {
          title: 'Кіріспе',
          content: 'ЖК Ayteuir («біз», «біздің» немесе «бізге») Threads әлеуметтік желісіндегі атауларға жауаптарды автоматтандыру үшін Ayteuir сервисін басқарады. Бұл Құпиялылық саясаты біздің сервисті пайдаланған кезде сіздің ақпаратыңызды қалай жинайтынымызды, пайдаланатынымызды, ашатынымызды және қорғайтынымызды түсіндіреді.',
        },
        dataCollection: {
          title: 'Біз жинайтын ақпарат',
          description: 'Біздің сервисті пайдаланған кезде біз келесі ақпаратты жинаймыз:',
          items: [
            'Threads аккаунт деректері: пайдаланушы аты, көрсетілетін ат, профиль суреті URL',
            'Аутентификация токендері: Threads API-мен жұмыс істеу үшін кіру және жаңарту токендері',
            'Атаулар: сіздің аккаунтыңыз атайтын посттардың мазмұны',
            'Үлгілер: сіз жасаған жауап үлгілері',
            'Баптаулар: автожауап параметрлері мен конфигурациясы',
            'Пайдалану деректері: біздің сервиспен өзара әрекеттесу журналдары',
          ],
        },
        dataUsage: {
          title: 'Ақпаратыңызды қалай пайдаланамыз',
          description: 'Біз сіздің ақпаратыңызды келесі мақсаттарда пайдаланамыз:',
          items: [
            'Автожауап сервисін қамтамасыз ету және қолдау',
            'AI көмегімен атауларды талдау және сәйкес жауаптар жасау',
            'Баптауларыңыз негізінде тәжірибеңізді жекелендіру',
            'Сервисімізді жақсарту және жаңа мүмкіндіктер әзірлеу',
            'Сервис жаңартулары туралы сізбен байланысу',
          ],
        },
        thirdParty: {
          title: 'Үшінші тарап сервистері',
          description: 'Ayteuir жұмысы үшін біз келесі үшінші тарап сервистерін қолданамыз:',
          items: [
            'Meta/Threads API: Threads аккаунтыңызға кіру және жауаптар жариялау үшін',
            'OpenAI API: атауларды AI-талдау үшін (GPT-4)',
            'MongoDB Atlas: деректерді қауіпсіз сақтау үшін',
            'AWS: хостинг және инфрақұрылым үшін',
          ],
        },
        dataStorage: {
          title: 'Деректерді сақтау және қауіпсіздік',
          content: 'Сіздің деректеріңіз MongoDB Atlas серверлерінде қауіпсіз сақталады. Кіру токендері шифрланған. Біз сіздің ақпаратыңызды рұқсатсыз кіруден, өзгертуден немесе жоюдан қорғау үшін стандартты қауіпсіздік шараларын қолданамыз.',
        },
        userRights: {
          title: 'Сіздің құқықтарыңыз',
          description: 'Деректеріңізге қатысты келесі құқықтарыңыз бар:',
          items: [
            'Кіру: біз сіз туралы сақтайтын барлық деректерді қарау',
            'Түзету: ақпаратыңызды жаңарту',
            'Жою: аккаунтыңызды және барлық байланысты деректерді жою',
            'Экспорт: деректеріңіздің көшірмесін сұрау',
            'Бас тарту: кез келген уақытта автожауаптарды өшіру',
          ],
        },
        dataRetention: {
          title: 'Деректерді сақтау мерзімі',
          content: 'Аккаунтыңыз белсенді болғанша деректеріңізді сақтаймыз. Аккаунтты жойған кезде барлық деректеріңіз, соның ішінде үлгілер, атаулар тарихы және баптаулар 30 күн ішінде біржола жойылады.',
        },
        security: {
          title: 'Қауіпсіздік',
          content: 'Деректеріңіздің қауіпсіздігіне байыпты қараймыз. Барлық деректер HTTPS арқылы тасымалданады. Кіру токендері сақтау кезінде шифрланады. Қауіпсіздік тәжірибелерімізді үнемі тексеріп, жаңартамыз.',
        },
        changes: {
          title: 'Саясаттағы өзгерістер',
          content: 'Біз бұл Құпиялылық саясатын мезгіл-мезгіл жаңартуымыз мүмкін. Кез келген өзгерістер туралы осы бетте жаңа саясатты жариялап, «Соңғы жаңарту» күнін жаңарту арқылы хабарлаймыз.',
        },
        contact: {
          title: 'Бізбен байланысу',
          description: 'Бұл Құпиялылық саясаты бойынша сұрақтарыңыз болса, бізбен байланысыңыз:',
          location: 'Орналасқан жері',
        },
      },
    },
  },
} as const;

export type Language = keyof typeof translations;
export type TranslationKeys = (typeof translations)[Language];
