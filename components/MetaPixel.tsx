'use client'

/**
 * MetaPixel — Client component that loads Meta Pixel using the **standard
 * snippet** (self-loading via DOM injection) and mirrors PageView to /api/capi
 * for server-side deduplication.
 *
 * Uses a single inline <Script> to avoid race conditions between separate
 * stub and loader scripts.
 */

import Script from 'next/script'

export default function MetaPixel({ pixelId }: { pixelId: string }) {
  return (
    <>
      {/* Standard Meta Pixel snippet — loads fbevents.js via DOM insert */}
      <Script id="meta-pixel" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init','${pixelId}');
        var _eid=(typeof crypto!=='undefined'&&crypto.randomUUID)
          ?crypto.randomUUID()
          :(Date.now().toString(36)+Math.random().toString(36).slice(2));
        fbq('track','PageView',{},{eventID:_eid});
        (function(){
          var gc=function(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):void 0};
          fetch('/api/capi',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({
              eventName:'PageView',
              eventId:_eid,
              eventSourceUrl:window.location.href,
              fbc:gc('_fbc'),
              fbp:gc('_fbp')
            })
          }).catch(function(){});
        })();
      `}</Script>

      {/* noscript fallback — fires PageView via image pixel */}
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  )
}

