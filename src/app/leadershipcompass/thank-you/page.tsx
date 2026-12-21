import Script from 'next/script';
import { createMetadata } from '@/lib/metadata';
import { ThankYouClient } from '@/components/leadership-compass/ThankYouClient';

export const metadata = createMetadata({
  title: 'Thank You — The Leadership Compass',
  description:
    'Your enrollment in The Leadership Compass is confirmed. Redirecting you to EvolveLab.',
  path: '/leadershipcompass/thank-you',
  noIndex: true,
});

export default function LeadershipCompassThankYouPage() {
  return (
    <>
      <Script id="meta-pixel-leadership-compass-thankyou" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '3270002419860322');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src="https://www.facebook.com/tr?id=3270002419860322&ev=PageView&noscript=1"
          alt=""
        />
      </noscript>
      <ThankYouClient />
    </>
  );
}
