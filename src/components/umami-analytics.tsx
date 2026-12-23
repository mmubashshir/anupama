import Script from 'next/script';

import { env } from '~/env';

function UmamiAnalytics() {
  const url = env.NEXT_PUBLIC_UMAMI_URL;
  const websiteId = env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

  if (env.NEXT_PUBLIC_MODE !== 'production' || !url || !websiteId) {
    return <></>;
  }

  return (
    <Script
      data-website-id={websiteId}
      src={`${url}/script.js`}
      strategy="afterInteractive"
    />
  );
}

export default UmamiAnalytics;
