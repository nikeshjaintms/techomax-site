"use client";

import { lazy, Suspense, useEffect, useState } from "react";

const ChatAssistant = lazy(() => import("./ChatAssistant"));

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number }
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function DeferredChatAssistant() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const idleWindow = window as IdleWindow;
    if (idleWindow.requestIdleCallback) {
      const handle = idleWindow.requestIdleCallback(() => setReady(true), {
        timeout: 2000,
      });
      return () => idleWindow.cancelIdleCallback?.(handle);
    }

    const handle = window.setTimeout(() => setReady(true), 1000);
    return () => window.clearTimeout(handle);
  }, []);

  return ready ? (
    <Suspense fallback={null}>
      <ChatAssistant />
    </Suspense>
  ) : null;
}
