import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.stitch.app',
  appName: 'Stitch',
  webDir: 'out',
  server: {
    url: 'https://stitch.org.in',
    cleartext: true,
    allowNavigation: [
      'stitch.org.in',
      '*.stitch.org.in',
      '*.google.com',
      '*.googleusercontent.com',
      '*.razorpay.com'
    ]
  }
};

export default config;
