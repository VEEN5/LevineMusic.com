import { useSyncExternalStore } from "react";

function subscribe(callback) {
  window.addEventListener("popstate", callback);
  window.addEventListener("enivel:navigate", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("enivel:navigate", callback);
  };
}

function getPath() {
  return window.location.pathname || "/";
}

export function usePath() {
  return useSyncExternalStore(subscribe, getPath, () => "/");
}

export function navigate(to, { replace = false } = {}) {
  const next = to.startsWith("/") ? to : `/${to}`;
  if (replace) {
    window.history.replaceState({}, "", next);
  } else {
    window.history.pushState({}, "", next);
  }
  window.dispatchEvent(new Event("enivel:navigate"));
  window.scrollTo(0, 0);
}

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
