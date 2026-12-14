import type { Metadata } from 'next';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/space-grotesk/latin-400.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-600.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import './globals.css';
import './v2.css';
import './v3.css';
import './operations.css';
import './forms.css';
import './splash.css';
import { SplashScreen, introScript } from '@/components/splash-screen';
import { Navbar, Footer } from '@/components/chrome';
import { NovaLauncher } from '@/components/nova-launcher';
import { MotionPreferences } from '@/components/motion-preferences';
import { ImmersivePointer } from '@/components/immersive';
import { person, projects, siteUrl } from '@/data';

const description = `Sowndharya S — Full-Stack Developer, Project Manager and Generative AI enthusiast in Erode, India. Explore ${projects.length} selected web, mobile, enterprise, e-commerce and research projects.`;
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: 'Sowndharya S — Developer, Designer & Project Manager',
    template: '%s | Sowndharya S',
  },
  description,
  applicationName: 'Sowndharya S Portfolio',
  icons: { icon: '/icon.svg' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sowndharya S',
    title: 'Sowndharya S — From concept to code.',
    description,
    ...(siteUrl
      ? {
          images: [
            {
              url: '/og.png',
              width: 1200,
              height: 630,
              alt: 'Sowndharya S — Full-Stack Developer, Project Manager, Generative AI',
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sowndharya S — From concept to code.',
    description,
    ...(siteUrl ? { images: ['/og.png'] } : {}),
  },
  robots: { index: !!siteUrl, follow: !!siteUrl },
};
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')==='light'?'light':'dark';document.documentElement.dataset.motion=matchMedia('(prefers-reduced-motion: reduce)').matches||localStorage.getItem('portfolio-motion')==='reduced'?'reduced':'full'}catch{document.documentElement.dataset.theme='dark';document.documentElement.dataset.motion='reduced'}`;
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + ';' + introScript }} />
      </head>
      <body id="top">
        <SplashScreen />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionPreferences>
          <Navbar />
          {children}
          <Footer />
          <NovaLauncher />
          <ImmersivePointer />
        </MotionPreferences>
      </body>
    </html>
  );
}
