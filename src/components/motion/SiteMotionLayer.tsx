"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function SiteMotionLayer({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[100] h-[3px] pointer-events-none bg-transparent"
      >
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${progress}%`,
            background:
              "linear-gradient(90deg, var(--brand-primary), var(--brand-accent))",
          }}
        />
      </div>
      <div key={pathname} className="page-stage">
        {children}
      </div>
    </>
  );
}
