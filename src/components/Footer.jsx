import React from 'react';
import { Heart, Github } from 'lucide-react';

export default function Footer({ data }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>© {year} {data?.name || 'Swarnim Pratap Singh'}</span>
            <span className="hidden sm:inline text-gray-700">·</span>
            <span className="hidden sm:inline flex items-center gap-1">
              Built with <Heart size={12} className="text-accent-cyan" /> & React
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={data?.socials?.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-accent-cyan transition-colors"
            >
              <Github size={16} />
              View Source
            </a>
            <a
              href={data?.socials?.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-500 hover:text-accent-violet transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
