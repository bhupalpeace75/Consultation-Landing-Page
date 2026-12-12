import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
const font = Plus_Jakarta_Sans({ subsets: ['latin'], display: 'swap' });
const title = 'Free 1-Hour AI Marketing Consultation | Get a Customized Marketing Plan';
const description = 'Book a free one-to-one AI marketing consultation and get a customized digital marketing plan in PDF format for your business.';
export const metadata: Metadata = { title, description, ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}), openGraph: {title, description, type:'website', ...(process.env.NEXT_PUBLIC_SITE_URL ? {url:process.env.NEXT_PUBLIC_SITE_URL} : {})}, twitter:{card:'summary',title,description} };
// TODO: Add a branded favicon and public/og.png.
export const viewport: Viewport = {width:'device-width',initialScale:1,themeColor:'#071510'};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {return <html lang="en"><body className={font.className}><Script id="meta-pixel" strategy="beforeInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1315655139475878');fbq('track','PageView');`}</Script><noscript><img height="1" width="1" style={{display:'none'}} src="https://www.facebook.com/tr?id=1315655139475878&ev=PageView&noscript=1" alt="" /></noscript>{children}</body></html>}
