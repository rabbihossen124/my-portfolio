import React from "react";

interface SkillLogoProps {
  name: string;
  size?: number;
}

export const SkillLogo: React.FC<SkillLogoProps> = ({ name, size = 22 }) => {
  const lower = name.toLowerCase();

  // JavaScript (ES6+)
  if (lower.includes("javascript")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          d="M10.4 16.9c0 1.4-.8 2.1-2 2.1-.9 0-1.6-.5-2-1.1l1.2-.8c.2.4.5.6.9.6.4 0 .6-.2.6-.8v-4.5h1.3v4.5zm2.4.1l1.2-.7c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.8c-.3-.5-.6-.7-1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 .9l.4.2c1.3.5 2 1.1 2 2.4 0 1.4-1.1 2.1-2.5 2.1-1.4 0-2.3-.7-2.6-1.6z"
          fill="#111827"
        />
      </svg>
    );
  }

  // TypeScript
  if (lower.includes("typescript")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#3178C6" />
        <path
          d="M11.6 13.6H9.4v6.6H7.7v-6.6H5.5v-1.4h6.1v1.4zm1.4 4.8c.4.3 1.1.5 1.8.5.7 0 1.1-.2 1.1-.6 0-.4-.3-.6-1.2-.9-1.3-.4-2.1-1-2.1-2.1 0-1.2 1-2.1 2.6-2.1.8 0 1.5.2 2 .4l-.4 1.3c-.4-.2-.9-.4-1.5-.4-.7 0-1 .2-1 .6 0 .4.4.6 1.3.9 1.3.4 2 1.1 2 2.1 0 1.2-1 2.2-2.8 2.2-.9 0-1.8-.2-2.3-.5l.5-1.4z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // React.js
  if (lower.includes("react")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.3" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#61DAFB"
          strokeWidth="1.3"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#61DAFB"
          strokeWidth="1.3"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  // Next.js
  if (lower.includes("next")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#0A0A0A" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" />
        <path d="M8.5 16.5V7.8l8.8 11.4" stroke="url(#nextGrad)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 7.8v5.8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <defs>
          <linearGradient id="nextGrad" x1="8.5" y1="7.8" x2="17" y2="19" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // HTML5
  if (lower.includes("html")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#E34F26" />
        <path d="M12 4.3v15.3l5.3-1.45L18.5 4.3H12z" fill="#EF652A" />
        <path
          d="M7.5 7.2h9l-.25 2.2H9.7l.2 2.2h6.1l-.55 5.4L12 18l-3.45-1-.22-2.4h2.15l.12 1.2 1.4.4 1.4-.4.2-1.9H8.1L7.5 7.2z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Tailwind CSS
  if (lower.includes("tailwind")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.65 14.48 6.5 12 6.5zM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35-.98-1-2.12-2.15-4.6-2.15z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  // CSS Modules / CSS3
  if (lower.includes("css")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#1572B6" />
        <path d="M12 4.3v15.3l5.3-1.45L18.5 4.3H12z" fill="#33A9DC" />
        <path
          d="M7.6 7.3h8.8l-.25 2.1H9.7l.2 2.1h6l-.5 5.4L12 18l-3.4-1-.2-2.3h2.1l.1 1.1 1.4.4 1.4-.4.2-1.8H8.1l-.5-6.7z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Responsive Design
  if (lower.includes("responsive")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="14" height="10.5" rx="1.8" stroke="#38BDF8" strokeWidth="1.7" />
        <path d="M7.5 18h4M9.5 15v3" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" />
        <rect x="15.5" y="9" width="6" height="10.5" rx="1.3" fill="#0F172A" stroke="#22D3EE" strokeWidth="1.7" />
        <circle cx="18.5" cy="17.3" r="0.6" fill="#22D3EE" />
      </svg>
    );
  }

  // Node.js
  if (lower.includes("node")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2.2L3.5 7.1v9.8L12 21.8l8.5-4.9V7.1L12 2.2z"
          fill="#5FA04E"
        />
        <path
          d="M12 2.2v19.6l8.5-4.9V7.1L12 2.2z"
          fill="#4A8A3C"
        />
        <text
          x="12"
          y="14.6"
          textAnchor="middle"
          fontSize="7.2"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="Arial, sans-serif"
        >
          JS
        </text>
      </svg>
    );
  }

  // Express.js
  if (lower.includes("express")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1.5" y="4" width="21" height="16" rx="4" fill="#1E293B" stroke="#94A3B8" strokeOpacity="0.4" strokeWidth="1" />
        <text
          x="12"
          y="15.2"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="600"
          fill="#F8FAFC"
          fontFamily="Arial, sans-serif"
          letterSpacing="-0.5"
        >
          ex
        </text>
      </svg>
    );
  }

  // MongoDB
  if (lower.includes("mongo")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12.3 2.3s4.7 4.2 4.7 10.1c0 4.4-2.8 7-4.4 8.2l-.3 1.4h-.6l-.3-1.4c-1.6-1.2-4.4-3.8-4.4-8.2 0-5.9 4.7-10.1 4.7-10.1l.3-.3.3.3z"
          fill="#47A248"
        />
        <path
          d="M12 2v20h.3l.3-1.4c1.6-1.2 4.4-3.8 4.4-8.2 0-5.9-4.7-10.1-4.7-10.1L12 2z"
          fill="#58B957"
        />
        <path d="M12 7.5v12" stroke="#E2F5E1" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.7" />
      </svg>
    );
  }

  // RESTful APIs
  if (lower.includes("rest") || lower.includes("api")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="3.5" fill="#0EA5E9" fillOpacity="0.15" stroke="#38BDF8" strokeWidth="1.5" />
        <path
          d="M7.5 9.2L5 12l2.5 2.8M16.5 9.2L19 12l-2.5 2.8M13.2 8.5l-2.4 7"
          stroke="#38BDF8"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // BetterAuth
  if (lower.includes("betterauth") || lower.includes("better")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#18181B" stroke="#E4E4E7" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M7 7h4.2v4.2H7V7zm5.8 0H17v4.2h-4.2V7zM7 12.8h4.2V17H7v-4.2zm5.8 0H17V17h-4.2v-4.2z" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="10.2" y="10.2" width="3.6" height="3.6" rx="0.6" fill="#09090B" />
      </svg>
    );
  }

  // JWT
  if (lower.includes("jwt")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className="text-slate-900 dark:text-white" aria-hidden="true">
        <path d="M12 2v6.5l1.8-1.8V2H12zm0 13.5V22h1.8v-4.7L12 15.5z" fill="currentColor" />
        <path d="M14.7 8.8L19.3 4.2 18 2.9l-4.6 4.6 1.3 1.3zm-5.4 6.4L4.7 19.8l1.3 1.3 4.6-4.6-1.3-1.3z" fill="#00F2E6" />
        <path d="M15.5 12H22v1.8h-4.7L15.5 12zM2 12h6.5l-1.8-1.8H2V12z" fill="#D63AFF" />
        <path d="M14.7 15.2l4.6 4.6 1.3-1.3-4.6-4.6-1.3 1.3zM9.3 8.8L4.7 4.2 3.4 5.5 8 10.1l1.3-1.3z" fill="#FB015B" />
      </svg>
    );
  }

  // GitHub
  if (lower.includes("github")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="text-slate-900 dark:text-white" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    );
  }

  // Git
  if (lower === "git") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M21.6 11.2L12.8 2.4a1.2 1.2 0 00-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 011.8 1.8l2.2 2.2a1.4 1.4 0 11-.8.8l-2-2v5.4a1.4 1.4 0 11-1.2 0V9.2a1.4 1.4 0 01-.8-1.8L8.4 5.1 2.4 11.2a1.2 1.2 0 000 1.7l8.8 8.8a1.2 1.2 0 001.7 0l8.7-8.7a1.2 1.2 0 000-1.8z"
          fill="#F05032"
        />
      </svg>
    );
  }

  // VS Code
  if (lower.includes("vs code") || lower.includes("vscode")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M17.5 2.3L9.3 9.8 4.9 6.5 3.1 7.4v9.2l1.8.9 4.4-3.3 8.2 7.5 3.4-1.6V3.9l-3.4-1.6zm0 4.5v10.4L11.7 12l5.8-5.2z"
          fill="#007ACC"
        />
      </svg>
    );
  }

  // Browser DevTools
  if (lower.includes("devtools")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" stroke="#4285F4" strokeWidth="1.7" />
        <path
          d="M14.7 9.3l-4.9 4.9M14.4 7.3a2.6 2.6 0 00-3 3.4L7.7 14.4a1.2 1.2 0 101.7 1.7l3.7-3.7a2.6 2.6 0 003.4-3l-1.5 1.5-1.1-1.1 1.5-1.5z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  // Vercel
  if (lower.includes("vercel")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className="text-slate-900 dark:text-white" aria-hidden="true">
        <path d="M12 3.5L21.5 20h-19L12 3.5z" fill="currentColor" />
      </svg>
    );
  }

  // Netlify
  if (lower.includes("netlify")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2L2 12l10 10 10-10L12 2z"
          fill="#00C7B7"
          fillOpacity="0.2"
          stroke="#00C7B7"
          strokeWidth="1.5"
        />
        <path
          d="M12 6.5v11M6.5 12h11M8.5 8.5l7 7M15.5 8.5l-7 7"
          stroke="#00C7B7"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Fallback
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
};
