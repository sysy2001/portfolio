"use client";

import { useEffect } from "react";

export function AboutHashRedirect() {
  useEffect(() => {
    if (window.location.hash === "#about") {
      window.location.replace("/about/");
    }
  }, []);

  return null;
}
