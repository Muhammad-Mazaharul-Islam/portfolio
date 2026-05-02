import React from "react";
import { profile } from "../data/mock";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="px-6 lg:px-8 py-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-[#9CA3AF]">
          © {year} {profile.name}. Crafted with care.
        </p>
        <div className="flex items-center gap-5">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.2em] text-[#9CA3AF] hover:text-[#FF2E2E] transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
