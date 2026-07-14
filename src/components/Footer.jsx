import React from 'react';
import { Github } from 'lucide-react';

export default function Footer({ data }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">
            © {year} {data?.name || 'Swarnim Pratap Singh'}
          </p>

          <div className="flex items-center gap-4">
            <a
              href={data?.socials?.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-zinc-500 hover:text-accent transition-colors"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={data?.socials?.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-zinc-500 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
