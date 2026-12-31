import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export type AdSlotName =
  | 'header-banner'
  | 'below-header-banner'
  | 'left-sidebar'
  | 'right-sidebar'
  | 'left-sidebar-top'
  | 'left-sidebar-bottom'
  | 'right-sidebar-top'
  | 'right-sidebar-bottom'
  | 'in-feed-native'
  | 'bottom-banner'
  | 'footer-responsive'
  | 'mobile-top-banner'
  | 'mobile-mid-banner'
  | 'mobile-sticky-bottom';

interface AdSlotProps {
  slot: AdSlotName;
  width: number;
  height: number;
  label?: string;
  className?: string;
  sticky?: boolean;
}

export default function AdSlot({ slot, width, height, className = '', sticky = false }: AdSlotProps) {
  const adRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);

  useEffect(() => {
    const el = adRef.current;
    if (!el || pushedRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !pushedRef.current) {
          pushedRef.current = true;
          try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
          } catch {
            // AdSense script not loaded yet or blocked by client
          }
          observer.disconnect();
        }
      },
      { rootMargin: '400px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [slot]);

  return (
    <div
      role="complementary"
      aria-label="Advertisement"
      data-ad-slot={slot}
      className={`ad-slot flex items-center justify-center overflow-hidden ${
        sticky ? 'fixed left-0 right-0 bottom-0 z-30' : ''
      } ${className}`}
      style={{
        width: '100%',
        maxWidth: width,
        minHeight: height,
        margin: sticky ? 0 : '0 auto',
      }}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', minHeight: height }}
        data-ad-client="ca-pub-9152398635458459"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
