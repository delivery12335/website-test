"use client";

import { useEffect } from "react";

type AnalyticsDetail = {
  event: string;
  label?: string;
};

function sessionId() {
  const key = "syntra_session";
  const current = sessionStorage.getItem(key);
  if (current) return current;

  const next = crypto.randomUUID();
  sessionStorage.setItem(key, next);
  return next;
}

function send(detail: AnalyticsDetail) {
  const payload = JSON.stringify({
    ...detail,
    path: window.location.pathname,
    referrer: document.referrer,
    sessionId: sessionId(),
  });

  if (navigator.sendBeacon) {
    navigator.sendBeacon(
      "/api/analytics",
      new Blob([payload], { type: "application/json" }),
    );
    return;
  }

  void fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  });
}

export function Analytics() {
  useEffect(() => {
    send({ event: "page_view" });

    const click = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        "[data-track]",
      );
      if (!target) return;
      send({
        event: target.dataset.track ?? "cta_click",
        label: target.dataset.trackLabel ?? target.textContent?.trim().slice(0, 80),
      });
    };
    const custom = (event: Event) =>
      send((event as CustomEvent<AnalyticsDetail>).detail);

    document.addEventListener("click", click);
    window.addEventListener("syntra:analytics", custom);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("syntra:analytics", custom);
    };
  }, []);

  return null;
}
