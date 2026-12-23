import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.meetme.community',
  appName: 'Meet Me',
  webDir: 'www',
  android: { allowMixedContent: false },
  server: { androidScheme: 'https' }
};

export default config;
