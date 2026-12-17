import { useEffect, useState } from 'react';
import chixusIcon from '../assets/icons/chixus-icon.png';
import loomaIconSvg from '../assets/icons/looma-icon.svg';
import loomaIconPng from '../assets/icons/looma-icon.png';
import gloweaveIcon from '../assets/icons/gloweave-icon.png';
import qorvexIcon from '../assets/icons/qorvex-icon.png';
import shopspurtIcon from '../assets/icons/shopspurt-icon.jpg';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectIconProps {
  projectId: ProjectItem['id'];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-11 h-11 rounded-xl',
  md: 'w-14 h-14 rounded-2xl',
  lg: 'w-16 h-16 rounded-2xl',
};

const FALLBACK_ASSETS: Record<ProjectItem['id'], string> = {
  chixus: chixusIcon,
  looma: loomaIconPng,
  gloweave: '/assets/aistudio/file_00000000f8d081f4b9c54166c8314eca_001118e7.png',
  qorvex: '/assets/aistudio/qordex-icon_8f8673c3.png',
  shopspurt: '/assets/aistudio/IMG_20261024_144015_14f8bb9a.jpg',
  'atlas-data-analyst': 'https://raw.githubusercontent.com/chinazasuccess437-cloud/atlas-data-analyst/main/public/icons/atlas.svg',
  'vision-label-studio': 'https://raw.githubusercontent.com/chinazasuccess437-cloud/vision-label-studio/main/public/icons/vision.svg',
  'neural-playground': 'https://raw.githubusercontent.com/chinazasuccess437-cloud/neural-playground/main/public/icons/neural.svg',
  'prompt-arena': 'https://raw.githubusercontent.com/chinazasuccess437-cloud/prompt-arena/main/public/icons/prompt-arena.svg',
  meiter: 'https://raw.githubusercontent.com/chinazasuccess437-cloud/Meiter-frontend/main/public/meiter-icon.svg',
};

const PRIMARY_ASSETS: Record<ProjectItem['id'], { src: string; alt: string; frameClass: string }> = {
  chixus: {
    src: chixusIcon,
    alt: 'CHIXUS application icon',
    frameClass: 'border-[#35D6E8]/35 bg-[#090D14] shadow-[0_8px_24px_-6px_rgba(53,214,232,0.35)]',
  },
  looma: {
    src: loomaIconSvg,
    alt: 'Looma application icon',
    frameClass: 'border-[#35D6E8]/30 bg-[#090B10] shadow-[0_8px_24px_-6px_rgba(59,130,246,0.3)]',
  },
  gloweave: {
    src: gloweaveIcon,
    alt: 'Gloweave application icon',
    frameClass: 'border-[#8B70FF]/35 bg-[#090D14] shadow-[0_8px_24px_-6px_rgba(139,112,255,0.3)]',
  },
  qorvex: {
    src: qorvexIcon,
    alt: 'Qorvex application icon',
    frameClass: 'border-[#35D6E8]/30 bg-[#090D14] shadow-[0_8px_24px_-6px_rgba(53,214,232,0.28)]',
  },
  shopspurt: {
    src: shopspurtIcon,
    alt: 'ShopSpurt application icon',
    frameClass: 'border-[#B8C5D6]/30 bg-[#101722] shadow-[0_8px_24px_-6px_rgba(184,197,214,0.25)]',
  },
  'atlas-data-analyst': {
    src: 'https://atlas-data-analyst.vercel.app/icons/atlas.svg',
    alt: 'Atlas Data Analyst application icon',
    frameClass: 'border-[#6D9EFF]/35 bg-[#090D14] shadow-[0_8px_24px_-6px_rgba(109,158,255,0.3)]',
  },
  'vision-label-studio': {
    src: 'https://raw.githubusercontent.com/chinazasuccess437-cloud/vision-label-studio/main/public/icons/vision.svg',
    alt: 'Vision Label Studio application icon',
    frameClass: 'border-[#9B83FF]/35 bg-[#090D14] shadow-[0_8px_24px_-6px_rgba(155,131,255,0.3)]',
  },
  'neural-playground': {
    src: 'https://raw.githubusercontent.com/chinazasuccess437-cloud/neural-playground/main/public/icons/neural.svg',
    alt: 'Neural Playground application icon',
    frameClass: 'border-[#43C6A5]/35 bg-[#090D14] shadow-[0_8px_24px_-6px_rgba(67,198,165,0.3)]',
  },
  'prompt-arena': {
    src: 'https://raw.githubusercontent.com/chinazasuccess437-cloud/prompt-arena/main/public/icons/prompt-arena.svg',
    alt: 'Prompt Arena application icon',
    frameClass: 'border-[#F0A35E]/35 bg-[#090D14] shadow-[0_8px_24px_-6px_rgba(240,163,94,0.3)]',
  },
  meiter: {
    src: 'https://raw.githubusercontent.com/chinazasuccess437-cloud/Meiter-frontend/main/public/meiter-icon.svg',
    alt: 'Meiter application icon',
    frameClass: 'border-[#8B9CFF]/35 bg-[#090D14] shadow-[0_8px_24px_-6px_rgba(139,156,255,0.3)]',
  },
};

export function ProjectIcon({ projectId, size = 'md', className = '' }: ProjectIconProps) {
  const sizeClass = SIZE_CLASSES[size];
  const config = PRIMARY_ASSETS[projectId];
  const [src, setSrc] = useState(config.src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(config.src);
    setFailed(false);
  }, [config.src, projectId]);

  return (
    <div
      className={`${sizeClass} relative overflow-hidden border ${config.frameClass} shrink-0 ${className}`}
    >
      {failed ? (
        <span aria-label={config.alt} className="flex h-full w-full items-center justify-center text-xl font-bold text-white">
          {projectId === 'meiter' ? 'M' : projectId === 'chixus' ? 'C' : projectId.slice(0, 1).toUpperCase()}
        </span>
      ) : (
        <img
          src={src}
          alt={config.alt}
          referrerPolicy="no-referrer"
          onError={() => {
            const fallback = FALLBACK_ASSETS[projectId];
            if (src !== fallback) setSrc(fallback);
            else setFailed(true);
          }}
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
}
