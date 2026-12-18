"use client";
import React from 'react';

export interface TechIconProps {
  size?: number;
  className?: string;
}

// 1. Figma Logo (Official 5-color Flaticon / Brand SVG)
export const FigmaIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 38 57" fill="none" className={className}>
    <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE" />
    <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0z" fill="#0ACF83" />
    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
  </svg>
);

// 2. React / Cross-Platform Logo (Cyan Atom)
export const ReactIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" fill="none" className={className}>
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

// 3. Apple iOS Logo
export const AppleIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.99 6.35c.67-.82 1.12-1.95.99-3.09-1 .04-2.21.67-2.93 1.5-.64.73-1.18 1.9-1.03 3.01 1.12.09 2.28-.59 2.97-1.42z" />
  </svg>
);

// 4. Android Logo
export const AndroidIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#3DDC84" className={className}>
    <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0989L4.841 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
  </svg>
);

// 5. Flutter Logo (Blue multi-wing)
export const FlutterIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M14.314 0L2.3 12 6 15.7 21.684 0h-7.37z" fill="#02569B" />
    <path d="M14.314 24l-5.328-5.328L14.314 13.344h7.37l-7.37 7.328z" fill="#0175C2" />
    <path d="M8.986 18.672L6 15.7l8.314-8.356h7.37z" fill="#13B9FD" />
  </svg>
);

// 6. PHP / Web Backend Logo
export const PhpIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#777BB4" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.3 12.19c-.39 0-.74-.08-1.04-.25-.3-.17-.54-.4-.73-.68-.18-.28-.31-.61-.39-.99h-.03c-.08.38-.21.71-.4.99-.18.28-.43.51-.73.68-.3.17-.65.25-1.05.25-.66 0-1.18-.24-1.57-.73-.39-.48-.59-1.16-.59-2.03 0-.89.21-1.58.62-2.07.41-.49.96-.74 1.65-.74.45 0 .84.1 1.15.31.32.21.56.49.72.85h.03c.15-.36.39-.64.71-.85.32-.21.72-.31 1.19-.31.67 0 1.21.25 1.61.74.4.49.6 1.18.6 2.07 0 .87-.2 1.55-.59 2.03-.4.49-.92.73-1.56.73z" />
  </svg>
);

// 7. Laravel Logo (Red Prism)
export const LaravelIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#FF2D20" className={className}>
    <path d="M2 5.5l10-4.5 10 4.5v13l-10 4.5-10-4.5v-13zm10-2.34L4.31 6.5 12 9.84l7.69-3.34L12 3.16zM4 8.2v9.33l7 3.15v-9.33L4 8.2zm16 0l-7 3.15v9.33l7-3.15V8.2z" />
  </svg>
);

// 8. Vue.js Logo (Green & Slate V)
export const VuejsIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M1.9 3.5L12 21 22.1 3.5H17.7L12 13.4 6.3 3.5H1.9z" fill="#41B883" />
    <path d="M6.3 3.5L12 13.4 17.7 3.5H13.6L12 6.3 10.4 3.5H6.3z" fill="#35495E" />
  </svg>
);

// 9. Node.js Logo (Green Hexagon)
export const NodejsIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#339933" className={className}>
    <path d="M12 1.85a2.53 2.53 0 0 0-1.28.35L2.74 6.82a2.53 2.53 0 0 0-1.28 2.2v9.26a2.53 2.53 0 0 0 1.28 2.2l7.98 4.62a2.53 2.53 0 0 0 2.56 0l7.98-4.62a2.53 2.53 0 0 0 1.28-2.2V9.02a2.53 2.53 0 0 0-1.28-2.2l-7.98-4.62A2.53 2.53 0 0 0 12 1.85z" />
  </svg>
);

// 10. Adobe XD Logo
export const AdobeXdIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect width="24" height="24" rx="5" fill="#470137" />
    <text x="5" y="17" fill="#FF61F6" fontWeight="bold" fontFamily="sans-serif" fontSize="13">Xd</text>
  </svg>
);

// 11. Adobe Illustrator (AI) Logo
export const AdobeAiIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect width="24" height="24" rx="5" fill="#330000" />
    <text x="5" y="17" fill="#FF9A00" fontWeight="bold" fontFamily="sans-serif" fontSize="13">Ai</text>
  </svg>
);

// 12. Adobe Photoshop (PS) Logo
export const AdobePsIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect width="24" height="24" rx="5" fill="#001E36" />
    <text x="5" y="17" fill="#31A8FF" fontWeight="bold" fontFamily="sans-serif" fontSize="13">Ps</text>
  </svg>
);

// 13. Playwright / QA Testing Icon
export const PlaywrightIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" fill="#2EAD33" />
    <path d="M10 17l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#FFFFFF" />
  </svg>
);

// 14. Cypress Testing Icon (Green Circle)
export const CypressIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#17202C" className={className}>
    <circle cx="12" cy="12" r="10" fill="#00BF88" />
    <path d="M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm-2 8.5v-5h1.5v3.5H16v1.5h-6z" fill="#FFF" />
  </svg>
);

// 15. Selenium Testing Icon
export const SeleniumIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#43B02A" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-2c0-.55.45-1 1-1h3c.55 0 1-.45 1-1v-1c0-.55-.45-1-1-1h-4v-2h4c1.65 0 3 1.35 3 3v1c0 1.65-1.35 3-3 3h-3v2H11z" />
  </svg>
);

// 16. AWS (Amazon Web Services) Logo
export const AwsIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#FF9900" className={className}>
    <path d="M19.19 15.93c-1.92 1.42-4.71 2.22-7.55 2.22-3.46 0-6.66-1.07-9.19-3.03-.23-.18-.04-.46.22-.31 2.65 1.55 5.79 2.45 8.97 2.45 2.65 0 5.25-.66 7.4-1.84.34-.19.57.24.15.51zm1.5-1.96c-.31-.38-2.06-.18-2.82-.09-.23.03-.28-.15-.08-.32 1.34-1.12 3.55-.79 3.86-.41.31.38-.07 2.62-1.42 3.73-.19.16-.36.05-.28-.16.27-.72 1.05-2.37.74-2.75z" />
    <path d="M13.85 10.82v-1.1c0-.58-.08-1.04-.24-1.37-.16-.33-.45-.5-.87-.5-.4 0-.71.13-.93.4-.22.27-.33.65-.33 1.15v2.88c0 .24.03.45.09.63.06.18.17.33.32.44.15.11.35.17.59.17.43 0 .75-.15.96-.45.21-.3.31-.73.31-1.29zm3.56 1.77h-1.57c-.1 0-.17-.03-.21-.08-.04-.05-.06-.13-.06-.23v-.45c-.44.57-1.06.86-1.87.86-.53 0-.97-.15-1.32-.44-.35-.29-.53-.73-.53-1.31v-3.79c0-1.1.26-1.89.79-2.38.53-.49 1.29-.73 2.28-.73.66 0 1.21.13 1.65.39v-.36c0-.52-.13-.91-.39-1.18-.26-.27-.66-.4-1.21-.4-.44 0-.84.09-1.2.27-.08.04-.15.02-.2-.06l-.42-.69c-.06-.1-.05-.18.03-.24.52-.28 1.16-.42 1.93-.42 1.04 0 1.83.26 2.37.78.54.52.81 1.28.81 2.29v5.99c0 .1.02.18.06.23.04.05.11.08.21.08h.83c.11 0 .18.06.21.17l.21.84c.03.11-.03.18-.15.18z" />
  </svg>
);

// 17. Next.js Logo (Black / Dark Navy N)
export const NextjsIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12zm0-2c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
    <path d="M14.896 15.688l-5.632-8.528H7.36v9.68h1.744V9.088l5.2 7.84h1.792v-9.68h-1.2v8.44z" />
  </svg>
);

// 18. Python Logo
export const PythonIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 0c-3.32 0-6 2.68-6 6v2h6v1H5c-2.76 0-5 2.24-5 5s2.24 5 5 5h2v-6c0-2.21 1.79-4 4-4h5V6c0-3.32-2.68-6-6-6z" fill="#3776AB" />
    <path d="M12 24c3.32 0 6-2.68 6-6v-2h-6v-1h7c2.76 0 5-2.24 5-5s-2.24-5-5-5h-2v6c0 2.21-1.79 4-4 4h-5v3c0 3.32 2.68 6 6 6z" fill="#FFD43B" />
  </svg>
);

// 19. Docker Logo
export const DockerIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#2496ED" className={className}>
    <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.185m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.185m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.185m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z" />
  </svg>
);

// 20. Database Icon
export const DatabaseTechIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#336791" className={className}>
    <path d="M12 3c-4.97 0-9 2.01-9 4.5v9C3 18.99 7.03 21 12 21s9-2.01 9-4.5v-9C21 5.01 16.97 3 12 3zm0 2.25c4.13 0 7.5 1.41 7.5 3.15S16.13 11.55 12 11.55 4.5 10.14 4.5 8.4 7.87 5.25 12 5.25zM4.5 12.51c1.88 1.29 4.59 2.04 7.5 2.04s5.62-.75 7.5-2.04v3.99c0 1.74-3.37 3.15-7.5 3.15s-7.5-1.41-7.5-3.15v-3.99z" />
  </svg>
);

// 21. Kubernetes Icon
export const KubernetesIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#326CE5" className={className}>
    <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.5 3.6v7.2L12 18.7l-6.5-3.6V7.9L12 4.3z" />
  </svg>
);

// 22. HTML5 Icon
export const HtmlIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M3.2 2L4.6 18.3L12 20.4L19.4 18.3L20.8 2H3.2Z" fill="#E34F26" />
    <path d="M12 4.1V18.5L17.8 16.9L18.9 4.1H12Z" fill="#EF652A" />
    <path d="M7 7.8H12V10.2H9.6L9.9 13H12V15.4H7.3L7 7.8Z" fill="#FFFFFF" />
    <path d="M12 7.8H17L16.4 14.8L12 16V13.5L14.4 12.8L14.6 10.2H12V7.8Z" fill="#FFFFFF" />
  </svg>
);

// 23. CSS3 Icon
export const CssIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M3.2 2L4.6 18.3L12 20.4L19.4 18.3L20.8 2H3.2Z" fill="#1572B6" />
    <path d="M12 4.1V18.5L17.8 16.9L18.9 4.1H12Z" fill="#33A9DC" />
    <path d="M12 7.8H7L7.3 10.2H12V7.8Z" fill="#FFFFFF" />
    <path d="M12 11H7.5L7.8 14.8L12 16V13.5L9.9 12.9L9.8 11H12Z" fill="#FFFFFF" />
    <path d="M12 7.8H17L16.4 14.8L12 16V13.5L14.4 12.9L14.6 10.2H12V7.8Z" fill="#FFFFFF" />
  </svg>
);

// 24. JavaScript Icon
export const JavaScriptIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect width="24" height="24" rx="4" fill="#F7DF1E" />
    <path d="M15.5 18.2C16.3 18.8 17.1 19.1 18.1 19.1C19.2 19.1 19.8 18.6 19.8 17.8C19.8 16.9 19.2 16.5 18.1 16L17.6 15.8C15.8 15.1 14.8 14 14.8 12.1C14.8 9.9 16.4 8.6 18.8 8.6C20.1 8.6 21.1 9 22 9.7L21 11.4C20.3 10.9 19.5 10.5 18.7 10.5C17.7 10.5 17.1 11 17.1 11.8C17.1 12.6 17.6 13 18.7 13.5L19.2 13.7C21.1 14.5 22.1 15.6 22.1 17.6C22.1 19.9 20.4 21.2 18 21.2C16.5 21.2 15.2 20.6 14.2 19.8L15.5 18.2ZM9.7 18.4C10.4 18.9 11.1 19.2 12.1 19.2C13.2 19.2 13.9 18.5 13.9 16.7V8.9H16.2V16.7C16.2 20 14.6 21.2 12.1 21.2C10.7 21.2 9.6 20.7 8.6 19.9L9.7 18.4Z" fill="#000000" />
  </svg>
);

// 25. Angular Icon
export const AngularIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2L2.5 5.3L4 16.8L12 22L20 16.8L21.5 5.3L12 2Z" fill="#DD0031" />
    <path d="M12 2V22L20 16.8L21.5 5.3L12 2Z" fill="#C3002F" />
    <path d="M12 5.9L6.5 16.4H8.6L9.7 13.9H14.3L15.4 16.4H17.5L12 5.9ZM10.5 12L12 8.5L13.5 12H10.5Z" fill="#FFFFFF" />
  </svg>
);

// 26. MySQL Icon
export const MySqlIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M19.7 12.5C18.2 15.5 15.4 17.5 12 17.5C8.6 17.5 5.8 15.5 4.3 12.5C5.8 9.5 8.6 7.5 12 7.5C15.4 7.5 18.2 9.5 19.7 12.5Z" fill="#00758F" />
    <path d="M12 15C13.3807 15 14.5 13.8807 14.5 12.5C14.5 11.1193 13.3807 10 12 10C10.6193 10 9.5 11.1193 9.5 12.5C9.5 13.8807 10.6193 15 12 15Z" fill="#F29111" />
    <circle cx="12" cy="12.5" r="1.5" fill="#FFFFFF" />
  </svg>
);

// 27. Firebase Icon
export const FirebaseIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4.3 18L6.8 3.5L9.6 8.9L4.3 18Z" fill="#FFA000" />
    <path d="M4.3 18L13.8 8.4L11.5 4.1L4.3 18Z" fill="#F57C00" />
    <path d="M13.8 8.4L16 6.8L19.7 18L4.3 18L13.8 8.4Z" fill="#FFCA28" />
    <path d="M19.7 18L12 22.3L4.3 18L19.7 18Z" fill="#FFA000" />
  </svg>
);

// 28. MongoDB Icon
export const MongoDbIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2C12 2 4.8 7.3 4.8 13.6C4.8 18.2 8 22 12 22C16 22 19.2 18.2 19.2 13.6C19.2 7.3 12 2 12 2Z" fill="#47A248" />
    <path d="M12 2V22C16 22 19.2 18.2 19.2 13.6C19.2 7.3 12 2 12 2Z" fill="#3D8B3D" />
    <path d="M12 6.5V18.2C10.7 17.5 9.8 15.8 9.8 13.6C9.8 10.2 12 6.5 12 6.5Z" fill="#A8D59D" />
  </svg>
);

// 29. PostgreSQL Icon
export const PostgreSqlIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#336791" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM15.5 16.5C14.7 17.3 13.4 17.8 12 17.8C9 17.8 6.5 15.3 6.5 12.3C6.5 9.3 9 6.8 12 6.8C13.5 6.8 14.8 7.4 15.7 8.3L14.2 9.8C13.7 9.3 12.9 8.9 12 8.9C10.1 8.9 8.6 10.4 8.6 12.3C8.6 14.2 10.1 15.7 12 15.7C12.9 15.7 13.7 15.3 14.2 14.8V13.3H12V11.2H16.3V15.7C16.3 16 16.1 16.3 15.5 16.5Z" />
  </svg>
);

// 30. Google Cloud Icon
export const GoogleCloudIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M19.1 10.1C18.6 6.8 15.7 4.2 12.2 4.2C9.4 4.2 7 5.9 6 8.3C3.5 8.7 1.7 10.9 1.7 13.5C1.7 16.4 4.1 18.8 7 18.8H18C20.6 18.8 22.8 16.6 22.8 14C22.8 11.6 21.2 9.6 19.1 10.1Z" fill="#4285F4" />
    <path d="M12.2 4.2C15.7 4.2 18.6 6.8 19.1 10.1C21.2 9.6 22.8 11.6 22.8 14C22.8 16.6 20.6 18.8 18 18.8H12.2V4.2Z" fill="#34A853" />
    <circle cx="12.2" cy="12" r="3.2" fill="#FBBC05" />
    <circle cx="12.2" cy="12" r="1.8" fill="#EA4335" />
  </svg>
);

// 31. CodeIgniter Icon
export const CodeIgniterIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M13.6 2C13.6 2 17.8 5.7 17.8 11.8C17.8 16.9 14.1 20.8 9.5 21.8C15.4 20.9 18.5 16 18.5 11.9C18.5 7.4 14.9 3.5 13.6 2Z" fill="#EE4323" />
    <path d="M10.8 5.4C10.8 5.4 12.9 8.2 12.9 11.8C12.9 15.6 10.2 18.6 6.8 19.4C10.9 18.9 13.5 15.5 13.5 11.9C13.5 8.8 11.6 6.3 10.8 5.4Z" fill="#F06B22" />
    <path d="M9.1 9.2C9.1 9.2 10.4 11.1 10.4 13.4C10.4 15.8 8.6 17.7 6.4 18.2C9.1 17.9 10.7 15.8 10.7 13.5C10.7 11.5 9.6 9.8 9.1 9.2Z" fill="#F6921E" />
  </svg>
);

// 32. Java Icon
export const JavaIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M8.5 18.2C11.5 18.8 16.2 18.5 17.4 16.8C17.4 16.8 14.6 17.8 10.2 17.4C6.8 17.1 7.2 16.1 7.2 16.1C7.2 16.1 4.5 17.4 8.5 18.2Z" fill="#5382A1" />
    <path d="M9.1 20.2C13.4 21 18.8 20.4 20.2 18C20.2 18 16.5 19.6 10.8 19.1C6.6 18.7 7.1 17.3 7.1 17.3C7.1 17.3 3.8 19.1 9.1 20.2Z" fill="#5382A1" />
    <path d="M10.8 15.8C14.7 16 17.4 15.1 18 13.9C18 13.9 15.4 15.2 11.1 14.9C7.4 14.6 8 13.7 8 13.7C8 13.7 5.8 15.4 10.8 15.8Z" fill="#E76F00" />
    <path d="M13.5 2.5C13.5 2.5 11.4 5.3 13.1 8.8C14.8 12.3 12.1 13.6 12.1 13.6C12.1 13.6 15.3 11.5 14.1 8.4C12.9 5.3 14.8 3.5 13.5 2.5Z" fill="#E76F00" />
    <path d="M15.4 4.8C15.4 4.8 13.7 7.1 15.1 9.9C16.5 12.7 14.1 13.8 14.1 13.8C14.1 13.8 16.9 12.1 15.8 9.5C14.7 6.9 16.4 5.5 15.4 4.8Z" fill="#5382A1" />
  </svg>
);

// 33. .NET Icon
export const DotNetIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="12" cy="12" r="10" fill="#512BD4" />
    <text x="6" y="16" fill="#FFFFFF" fontWeight="bold" fontFamily="sans-serif" fontSize="9">.NET</text>
  </svg>
);

// 34. SEO Icon
export const SeoIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="11" cy="11" r="7" stroke="#2962FF" strokeWidth="2.5" />
    <path d="M16 16L21 21" stroke="#2962FF" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M8 11L10 13L14 9" stroke="#00C853" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 35. SMM (Social Media Marketing) Icon
export const SmmIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="6" cy="12" r="3" fill="#2962FF" />
    <circle cx="18" cy="6" r="3" fill="#00C853" />
    <circle cx="18" cy="18" r="3" fill="#FF6D00" />
    <path d="M8.5 10.5L15.5 7.5M8.5 13.5L15.5 16.5" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// 36. TypeScript Icon
export const TypeScriptIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#3178C6" className={className}>
    <path d="M1.5 0h21C23.328 0 24 .672 24 1.5v21c0 .828-.672 1.5-1.5 1.5h-21C.672 24 0 23.328 0 22.5v-21C0 .672.672 0 1.5 0zM13.672 19.349c.813.551 1.954.912 3.149.912 2.502 0 3.99-1.282 3.99-3.268 0-1.844-1.196-2.83-3.212-3.561-1.636-.596-2.091-.989-2.091-1.745 0-.743.661-1.325 1.769-1.325 1.05 0 1.839.317 2.404.792l.895-1.464c-.732-.61-1.884-1.076-3.324-1.076-2.316 0-3.791 1.341-3.791 3.23 0 1.794 1.258 2.766 3.264 3.498 1.688.614 2.038 1.056 2.038 1.815 0 .848-.77 1.413-1.95 1.413-1.296 0-2.227-.442-2.932-1.03l-.916 1.492h.707zM7.051 11.233H4.15V9.458h8.041v1.775H9.29v9.017H7.051v-9.017z" />
  </svg>
);

// 37. Express.js Icon
export const ExpressjsIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 18.633c-.347.164-1.916.734-3.593.734-3.08 0-4.524-1.813-4.524-4.664 0-3.418 2.07-5.02 4.887-5.02 1.391 0 2.586.32 3.23.633l-.535 1.547c-.504-.262-1.477-.52-2.586-.52-1.86 0-2.977.93-2.977 3.328 0 1.895.84 3.039 2.605 3.039 1.145 0 2.215-.355 2.859-.727l.634 1.65zm-6.27-9.52l-2.613 6.941h-2.1l-2.625-6.941h2.152l1.523 4.543 1.535-4.543h2.128zm-8.832 10.266C7.227 19.38 5.672 19.8 3.965 19.8 1.402 19.8 0 18.238 0 15.656c0-2.676 1.645-4.629 4.359-4.629 1.547 0 2.898.5 3.738 1.016l-.68 1.523c-.703-.434-1.785-.855-2.965-.855-1.617 0-2.438.992-2.438 2.84 0 1.703.809 2.578 2.309 2.578 1.254 0 2.45-.445 3.195-.914l.73 1.653zm-.965-8.848v1.648H3.344V10.53h4.589z" />
  </svg>
);

// 38. REST API Icon
export const RestApiIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="2" y="4" width="7" height="6" rx="1.5" fill="#2962FF" />
    <rect x="15" y="4" width="7" height="6" rx="1.5" fill="#00C853" />
    <rect x="8.5" y="14" width="7" height="6" rx="1.5" fill="#FF6D00" />
    <path d="M9 7H15M5.5 10V17H8.5M18.5 10V17H15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// 39. GraphQL Icon
export const GraphqlIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke="#E10098" strokeWidth="1.8" />
    <circle cx="12" cy="2" r="1.5" fill="#E10098" />
    <circle cx="3" cy="7" r="1.5" fill="#E10098" />
    <circle cx="21" cy="7" r="1.5" fill="#E10098" />
    <circle cx="3" cy="17" r="1.5" fill="#E10098" />
    <circle cx="21" cy="17" r="1.5" fill="#E10098" />
    <circle cx="12" cy="22" r="1.5" fill="#E10098" />
    <path d="M3 7l9 15 9-15M3 17l18 0" stroke="#E10098" strokeWidth="1.5" />
  </svg>
);

// 40. Swift Icon
export const SwiftIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#F05138" className={className}>
    <path d="M18.3 1.22s-6.71 1.76-10.23 7.82c-3.52 6.06-2.58 12.35-2.58 12.35S2.63 17.5 4.3 12.5C5.97 7.5 11.02 3.1 18.3 1.22zm2.97 12.06s-2.07 1.83-5.32 1.83c-3.25 0-5.74-2.14-5.74-2.14s1.77 4.96 6.84 4.96c5.07 0 6.64-3.52 6.64-3.52s-.97.98-2.42.87z" />
  </svg>
);

// 41. Kotlin Icon
export const KotlinIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M24 24H0V0h24L12 12l12 12z" fill="#7F52FF" />
    <path d="M24 0H0v24l12-12L24 0z" fill="#E44857" opacity="0.8" />
  </svg>
);

// 42. Azure Icon
export const AzureIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M5.4 3L1.5 19.5h6.3L15.3 3H5.4z" fill="#0072C6" />
    <path d="M12.6 3L7.5 17.1l-2.1 3.9h17.1L12.6 3z" fill="#0089D6" />
  </svg>
);

// 43. OpenAI / AI Icon
export const OpenAiIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M22.28 10.456a5.835 5.835 0 0 0-.51-4.733 5.926 5.926 0 0 0-4.309-2.88 5.891 5.891 0 0 0-4.838-5.348A5.918 5.918 0 0 0 7.42 0a5.916 5.916 0 0 0-4.148 3.86 5.877 5.877 0 0 0-2.316 4.316 5.897 5.897 0 0 0 .991 4.887 5.833 5.833 0 0 0 .509 4.731 5.923 5.923 0 0 0 4.314 2.885 5.896 5.896 0 0 0 4.834 5.346 5.915 5.915 0 0 0 5.204-2.522 5.881 5.881 0 0 0 2.316-4.313 5.9 5.9 0 0 0-.99-4.888L22.28 10.456zM12 21.6a3.86 3.86 0 0 1-2.455-.877l6.577-3.799a.586.586 0 0 0 .292-.508V8.718l1.96 1.132a4.025 4.025 0 0 1 1.954 3.493 4.022 4.022 0 0 1-1.953 3.492l-6.375 3.682v1.083zM4.148 18.23a3.89 3.89 0 0 1-.99-2.417 3.894 3.894 0 0 1 .99-2.417l6.574 3.798a.585.585 0 0 0 .584 0l6.697-3.866v2.264a4.026 4.026 0 0 1-1.954 3.493l-6.376 3.682-5.525-4.537zm-1.89-9.1a3.892 3.892 0 0 1 1.465-2.148L10.3 10.78a.587.587 0 0 0 .292.508v7.698l-1.96-1.132a4.025 4.025 0 0 1-1.954-3.493 4.023 4.023 0 0 1 1.954-3.492L2.258 9.13zm15.688-2.673a3.893 3.893 0 0 1 .99 2.417 3.89 3.89 0 0 1-.99 2.417l-6.575-3.798a.585.585 0 0 0-.584 0L4.085 11.26V8.996a4.025 4.025 0 0 1 1.953-3.493l6.376-3.682 5.533 4.636zM19.852 5.77a3.89 3.89 0 0 1-.475 2.56L12.8 4.531a.585.585 0 0 0-.292-.508V1.758a4.022 4.022 0 0 1 3.908 0l6.376 3.682-2.94 1.33zm-7.852 9.076V9.154l4.928 2.846-4.928 2.846z" fill="#10A37F" />
  </svg>
);

// 44. TensorFlow Icon
export const TensorFlowIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#FF6F00" className={className}>
    <path d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.525L1.292 11.09V5.856zm21.416 0L12.46 0v24l4.095-2.378V7.525l6.153 3.565V5.856z" />
  </svg>
);

// 45. PyTorch Icon
export const PyTorchIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#EE4C2C" className={className}>
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19.5c-4.142 0-7.5-3.358-7.5-7.5s3.358-7.5 7.5-7.5 7.5 3.358 7.5 7.5-3.358 7.5-7.5 7.5zm1.5-12h-3v6h3v-6zm-1.5 9a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
  </svg>
);

// 46. WordPress Icon
export const WordPressIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#21759B" className={className}>
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.25c5.384 0 9.75 4.366 9.75 9.75 0 1.93-.564 3.733-1.54 5.253L15.34 5.337c1.373 0 2.106.12 2.106.12l.216-1.528s-.984-.145-2.613-.145c-1.573 0-2.589.145-2.589.145l-.168 1.528s.77-.12 1.993-.12l2.943 8.04-4.116 12.336L8.832 10.42a15.7 15.7 0 002.304-.12l.168-1.528s-1.016-.145-2.589-.145c-1.63 0-2.613.145-2.613.145l-.216 1.528s.733-.12 2.106-.12l3.208 8.784-4.524 13.56A9.704 9.704 0 012.25 12c0-5.384 4.366-9.75 9.75-9.75zm-1.393 11.536L8.136 21.05a9.752 9.752 0 01-3.216-6.684l5.687 1.42z" />
  </svg>
);

// 47. Shopify Icon
export const ShopifyIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#95BF47" className={className}>
    <path d="M21.196 6.942s-.136-.048-.372-.116c-.235-.069-1.921-.568-1.921-.568s-1.282-1.341-1.745-1.79c-.463-.448-1.365-.285-1.611-.225-.246.061-6.19 1.83-6.19 1.83s-.632-.593-.846-.777C8.298 5.112 8.04 4 8.04 4s-.418-.328-1.127.143C6.204 4.614 3.738 6.35 3.738 6.35s-.719.519-.536 1.341C3.385 8.513 5.43 21 5.43 21h13.238l3.18-12.723s.069-.613-.652-1.335z" />
  </svg>
);

// 48. Git / DevOps Icon
export const GitIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#F05032" className={className}>
    <path d="M23.546 10.93L13.067.452a1.516 1.516 0 0 0-2.143 0L8.528 2.848l3.411 3.411c.703-.18 1.488.087 1.942.664.673.856.534 2.1-.322 2.774-.757.596-1.84.5-2.456-.213-.396-.46-.499-1.077-.281-1.621L7.498 4.54 1.455 10.584a1.516 1.516 0 0 0 0 2.143l10.48 10.479a1.516 1.516 0 0 0 2.143 0L23.546 13.07a1.516 1.516 0 0 0 0-2.14z" />
  </svg>
);

// 49. Jira Icon
export const JiraIcon: React.FC<TechIconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#0052CC" className={className}>
    <path d="M11.571 11.514H1.428A1.428 1.428 0 0 0 0 12.943v8.571A2.486 2.486 0 0 0 2.486 24h9.085a1.428 1.428 0 0 0 1.429-1.429V12.943a1.428 1.428 0 0 0-1.429-1.429zm5.714-5.714H7.143A1.428 1.428 0 0 0 5.714 7.229v8.571A2.486 2.486 0 0 0 8.2 18.286h9.085a1.428 1.428 0 0 0 1.429-1.429V7.229a1.428 1.428 0 0 0-1.429-1.429zm5.714-5.8H12.857A1.428 1.428 0 0 0 11.429 1.43v8.571a2.486 2.486 0 0 0 2.486 2.486h9.085A1.428 1.428 0 0 0 24 11.057V1.429A1.428 1.428 0 0 0 22.571 0z" />
  </svg>
);


