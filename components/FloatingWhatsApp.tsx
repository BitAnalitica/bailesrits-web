"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./Icons";
import { waLink, WA_MESSAGES } from "@/lib/site";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={waLink(WA_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Escuela de Baile Rits por WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={"fixed bottom-4 right-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-[#1f7a4d] pl-4 pr-5 font-semibold text-white shadow-[0_10px_30px_rgba(31,20,23,0.28)] ring-2 ring-white/70 transition-[opacity,transform] duration-300 hover:scale-[1.03] sm:bottom-6 sm:right-6 " + (
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="text-sm">WhatsApp</span>
    </a>
  );
}
