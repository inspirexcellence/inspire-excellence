import Script from 'next/script';
import { createMetadata } from '@/lib/metadata';
import { LeadershipCompassLanding } from '@/components/leadership-compass/LeadershipCompassLanding';

export const metadata = createMetadata({
  title: 'The Leadership Compass — A Digital Leadership Experience',
  description:
    'A guided digital experience that helps founders, entrepreneurs and senior leaders gain clarity, realign, and lead with greater intention.',
  path: '/leadershipcompass',
});

export default function LeadershipCompassOverviewPage() {
  return (
    <>
      <Script id="meta-pixel-leadership-compass" strategy="afterInteractive">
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
      <LeadershipCompassLanding />
    </>
  );
}
