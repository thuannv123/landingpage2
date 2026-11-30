"use client";

import { useEffect, useRef } from "react";

type FbPlayer = { mute: () => void; play: () => void };
type FbMsg = { type: string; id: string; instance: FbPlayer };
type FbSdk = {
  init: (o: Record<string, unknown>) => void;
  XFBML: { parse: (el?: Element) => void };
  Event: { subscribe: (e: string, cb: (m: FbMsg) => void) => void };
};

declare global {
  interface Window {
    FB?: FbSdk;
    fbAsyncInit?: () => void;
  }
}

const PLAYER_ID = "hero-fb-video";

/**
 * Facebook reel via the official JS SDK, auto-playing muted (browsers only allow muted autoplay).
 * Sound can only be turned on from inside the Facebook player itself — a click on our page cannot
 * un-mute a cross-origin frame — so there is deliberately no custom "unmute" button here.
 */
export function FbVideo({ href, width = 360 }: { href: string; width?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onReady = (fb: FbSdk) => {
      fb.Event.subscribe("xfbml.ready", (msg) => {
        if (msg.type === "video" && msg.id === PLAYER_ID) {
          msg.instance.mute();
          msg.instance.play();
        }
      });
      if (ref.current) fb.XFBML.parse(ref.current.parentElement ?? undefined);
    };

    if (window.FB) {
      onReady(window.FB);
      return;
    }
    window.fbAsyncInit = () => {
      window.FB!.init({ xfbml: false, version: "v19.0" });
      onReady(window.FB!);
    };
    if (!document.getElementById("facebook-jssdk")) {
      const s = document.createElement("script");
      s.id = "facebook-jssdk";
      s.src = "https://connect.facebook.net/vi_VN/sdk.js";
      s.async = true;
      s.defer = true;
      s.crossOrigin = "anonymous";
      document.body.appendChild(s);
    }
  }, []);

  return (
    <div className="aspect-[9/16] w-full overflow-hidden bg-black [&_.fb-video]:!block [&_iframe]:!h-full [&_iframe]:!w-full [&_span]:!h-full [&_span]:!w-full">
      <div
        ref={ref}
        id={PLAYER_ID}
        className="fb-video h-full w-full"
        data-href={href}
        data-width={width}
        data-autoplay="true"
        data-allowfullscreen="true"
        data-show-text="false"
      />
    </div>
  );
}
