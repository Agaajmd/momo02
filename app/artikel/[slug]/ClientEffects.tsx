"use client";

import { useEffect, useState } from "react";

export default function DynamicClientEffects() {
  const [scrollY, setScrollY] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;

      setScrollY(scrollTop);
      setProgress((scrollTop / docHeight) * 100);
      setShowTopBtn(scrollTop > 300);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-purple-600 z-50 transition-all duration-300"
        style={{ width: `${progress}%` }}
      />

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700 transition-colors z-50 animate-pulse"
        >
          ↑
        </button>
      )}
    </>
  );
}
