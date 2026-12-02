/**
 * Konfigurace propojení webové aplikace s nativním Android/iOS projektem.
 * appId je jedinečný identifikátor balíčku; appName je zobrazovaný název.
 * webDir určuje složku, do které Angular vytváří sestavenou webovou aplikaci.
 */
import type { CapacitorConfig } from '@capacitor/cli';

// Tyto hodnoty se používají při synchronizaci přes npx cap sync.
const config: CapacitorConfig = {
  appId: 'cz.utb.fai.scientificcalculator',
  appName: 'Scientific Calculator',
  webDir: 'www',
};

export default config;
