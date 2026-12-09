import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nomzerabibliadesafio.app',
  appName: 'Bíblia: Desafio de Palavras',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#090b14',
  },
};

export default config;
