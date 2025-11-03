declare global {
  declare module '*.svg' {
    import type * as React from 'react';

    const content: React.FC<React.SVGProps<SVGElement> & { title?: string }>;
    export default content;
  }

  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_URL: string;
      EXPO_PUBLIC_MIXPANEL_TOKEN: string;
    }
  }
}

export {};
