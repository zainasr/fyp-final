// components/theme4/sections/shared/FontLoader.tsx
"use client";

import { useEffect } from "react";

export default function FontLoader() {
  useEffect(() => {
    // Load Plus Jakarta Sans font
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => {
      // Cleanup if needed
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, []);

  return null;
}