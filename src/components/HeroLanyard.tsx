"use client";

import { Component, type ReactNode, Suspense } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const Lanyard = dynamic(() => import("@/components/Lanyard"), {
  ssr: false,
  loading: () => <LanyardFallback />,
});

function LanyardFallback() {
  return (
    <div className="flex h-full w-full items-start justify-end p-2 pt-3">
      <Image
        src="/pcxs2.png"
        alt=""
        width={120}
        height={120}
        className="h-auto w-[55%] max-w-[140px] object-contain drop-shadow-md"
        aria-hidden
      />
    </div>
  );
}

class LanyardErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return <LanyardFallback />;
    return this.props.children;
  }
}

export function HeroLanyard() {
  return (
    <LanyardErrorBoundary>
      <Suspense fallback={<LanyardFallback />}>
        <Lanyard attachToTopEdge />
      </Suspense>
    </LanyardErrorBoundary>
  );
}
