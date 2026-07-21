import React from 'react';
import { companyInfo } from '../data/company';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-brand-border bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-serif text-xl font-bold tracking-tight text-brand-text">
          Gards<span className="text-brand-accent">.</span>
        </p>

        <p className="text-[11px] text-brand-muted tracking-wide">
          © {new Date().getFullYear()} Gards Creative. All rights reserved.
        </p>

        <div className="flex gap-6 text-xs text-brand-muted uppercase tracking-widest">
          <a href={companyInfo.contact.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-brand-accent">Instagram</a>
          <a href={companyInfo.contact.socials.vimeo} target="_blank" rel="noreferrer" className="hover:text-brand-accent">Vimeo</a>
          <a href={companyInfo.contact.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-brand-accent">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}