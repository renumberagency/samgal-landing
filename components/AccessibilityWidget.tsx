"use client";

// תפריט הנגישות (public/a11y.js). נטען אחרי שהדף מוכן, פעם אחת.
import { useEffect } from "react";

export default function AccessibilityWidget() {
  useEffect(() => {
    if (document.getElementById("a11y-script")) return;
    (window as unknown as { CM_A11Y?: object }).CM_A11Y = {
      color: "#17553A",
      side: "left",
      lang: "he",
      statement: "/accessibility",
      avoid: "",
      credit: false,
    };
    const s = document.createElement("script");
    s.id = "a11y-script";
    s.src = "/a11y.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);
  return null;
}
