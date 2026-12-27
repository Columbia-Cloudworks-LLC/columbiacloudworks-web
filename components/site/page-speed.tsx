"use client";

import type { BeforeSendMiddleware } from "@vercel/speed-insights";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

const key = "ccw.speed-insights.disabled";
const changed = "ccw:speed-insights-change";
// Only pages owned by this site. Rewritten project paths are deliberately excluded.
const pages = new Set(["/", "/about", "/privacy", "/projects", "/terms"]);

function preference() {
  try {
    return window.localStorage.getItem(key) === null ? "on" : "off";
  } catch {
    return "unavailable";
  }
}

function subscribe(refresh: () => void) {
  window.addEventListener(changed, refresh);
  window.addEventListener("storage", refresh);
  return () => {
    window.removeEventListener(changed, refresh);
    window.removeEventListener("storage", refresh);
  };
}

function usePreference() {
  return useSyncExternalStore(subscribe, preference, () => "loading" as const);
}

// The script can remain loaded after opt-out or navigation. Recheck every report.
const filterVital: BeforeSendMiddleware = (event) => {
  if (preference() !== "on" || !pages.has(window.location.pathname))
    return null;
  if (event.route && !pages.has(event.route)) return null;
  try {
    const url = new URL(event.url);
    if (url.origin !== window.location.origin || !pages.has(url.pathname))
      return null;
    return { ...event, url: url.origin + url.pathname };
  } catch {
    return null;
  }
};

export function PageSpeed() {
  const path = usePathname();
  const enabled = usePreference() === "on";
  return enabled &&
    pages.has(path) &&
    window.location.origin === "https://columbiacloudworks.com" ? (
    <SpeedInsights sampleRate={1} beforeSend={filterVital} />
  ) : null;
}

export function SpeedPreference() {
  const status = usePreference();
  const [failed, setFailed] = useState(false);
  if (status === "loading") return null;
  if (status === "unavailable")
    return (
      <p>
        Performance reporting is off because browser storage is unavailable.
      </p>
    );

  function toggle() {
    try {
      if (status === "on") window.localStorage.setItem(key, "1");
      else window.localStorage.removeItem(key);
      window.dispatchEvent(new Event(changed));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="space-y-2">
      <p role="status">Performance reporting is {status} in this browser.</p>
      <button
        type="button"
        className="text-foreground hover:text-primary cursor-pointer underline underline-offset-4"
        onClick={toggle}
      >
        Turn {status === "on" ? "off" : "on"} performance reporting
      </button>
      {failed && (
        <p role="alert">
          Your browser could not save this choice. Please check your storage
          settings.
        </p>
      )}
    </div>
  );
}
