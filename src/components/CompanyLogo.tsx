import { useState } from 'react';

interface CompanyLogoProps {
  className?: string;
}

export default function CompanyLogo({ className = 'h-11 w-auto' }: CompanyLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/assets/aistudio/Logo-Kollabora-Karya-Nusantara-tanpa-BG_8bfc6822.png"
        alt="Logo PT Kollabora Karya Nusantara"
        onError={() => setImgFailed(true)}
        className={`${className} object-contain shrink-0`}
      />
    );
  }

  // Faithful vector fallback reproducing PT Kollabora Karya Nusantara's crimson-red K emblem
  return (
    <svg
      viewBox="0 0 120 120"
      aria-label="Logo PT Kollabora Karya Nusantara"
      className={`${className} shrink-0`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="14" y="34" width="12" height="50" rx="5" fill="#B91C1C" />
      <path
        d="M32 60L57 18C59.5 14 63.5 12 68 12H98C102.5 12 105 16.5 102.5 20.5L56 96C53.5 100 48.5 100 45.5 96L31 73C29.2 70 29.5 64 32 60Z"
        fill="#B91C1C"
      />
      <path
        d="M72 64L53 95C51.5 97.5 53.3 101 56.5 101H94C97.2 101 99 97.5 97.5 95L80 64C78.5 61 73.5 61 72 64Z"
        fill="#B91C1C"
      />
    </svg>
  );
}
