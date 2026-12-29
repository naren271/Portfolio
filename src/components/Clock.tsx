"use client";

import { useEffect, useState } from "react";

/** The time where Naren is. Empty until the page runs, so the exported file never shows a wrong time. */
export default function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const show = () => setNow(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dubai" }).format(new Date()));
    show();
    const id = setInterval(show, 10_000);
    return () => clearInterval(id);
  }, []);
  return <span className="clock">{now && `${now} local time`}</span>;
}
