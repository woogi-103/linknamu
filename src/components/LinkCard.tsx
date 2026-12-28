"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  const handleClick = () => {
    const body = JSON.stringify({ id });
    // sendBeacon은 페이지를 떠나는 중에도 요청이 끊기지 않습니다.
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/clicks",
        new Blob([body], { type: "application/json" }),
      );
    } else {
      fetch("/api/clicks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      });
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="block w-full rounded-2xl border border-gray-300 bg-white px-5 py-5 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-gray-700 dark:bg-gray-900 dark:hover:bg-gray-800"
    >
      {title}
    </a>
  );
}
