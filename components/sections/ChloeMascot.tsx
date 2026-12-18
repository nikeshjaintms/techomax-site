"use client";

import React, { useEffect, useRef, useState } from "react";

export default function ChloeMascot({ isFocused, inputRef }: { isFocused: boolean, inputRef?: React.RefObject<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null> }) {
  const chloeRef = useRef<HTMLDivElement>(null);
  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);
  
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("pointermove", handleMouseMove);
    return () => window.removeEventListener("pointermove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!leftEyeRef.current || !rightEyeRef.current || !chloeRef.current) return;

    const EYE_TOP_FROM_CHLOE = 95;
    const EYE_RADIUS = 22;
    const LEFT_BASE_X = -40;
    const RIGHT_BASE_X = 40;
    
    const maxMoveX = 16;
    const maxMoveY = 20;
    const sensitivity = 400;
    const leftScaleX = 0.95;
    const rightScaleX = 1.05;

    const rect = chloeRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + EYE_TOP_FROM_CHLOE + EYE_RADIUS;
    
    let targetX = mousePos.x;
    let targetY = mousePos.y;

    if (isFocused && inputRef?.current) {
        const inputRect = inputRef.current.getBoundingClientRect();
        targetX = inputRect.left + inputRect.width / 2;
        targetY = inputRect.top + inputRect.height / 2;
    }

    const left = { x: cx + LEFT_BASE_X, y: cy };
    const right = { x: cx + RIGHT_BASE_X, y: cy };

    function ellipseClamp(dx: number, dy: number, rx: number, ry: number) {
      const nx = dx / rx, ny = dy / ry;
      const d = Math.hypot(nx, ny);
      if (d <= 1 || d === 0) return [dx, dy];
      return [(nx / d) * rx, (ny / d) * ry];
    }

    function offset(ex: number, ey: number, multX = 1) {
      const dx = targetX - ex;
      const dy = targetY - ey;
      const dist = Math.hypot(dx, dy);
      const p = Math.min(1, dist / sensitivity);
      const ang = Math.atan2(dy, dx);
      let mx = Math.cos(ang) * maxMoveX * p * multX;
      let my = Math.sin(ang) * maxMoveY * p;
      const [cmx, cmy] = ellipseClamp(mx, my, maxMoveX, maxMoveY);
      return { mx: cmx, my: cmy };
    }

    const L = offset(left.x, left.y, leftScaleX);
    const R = offset(right.x, right.y, rightScaleX);

    leftEyeRef.current.style.transform = `translateX(-50%) translateX(${LEFT_BASE_X}px) translate(${L.mx}px, ${L.my}px)`;
    rightEyeRef.current.style.transform = `translateX(-50%) translateX(${RIGHT_BASE_X}px) translate(${R.mx}px, ${R.my}px)`;
  }, [mousePos, isFocused, inputRef]);

  return (
    <div ref={chloeRef} className="relative inline-block w-[232px] h-[172px] pointer-events-none drop-shadow-lg">
        {/* eye whites */}
        <div className="absolute top-[83px] left-1/2 -translate-x-1/2 z-0 overflow-hidden w-[118px] h-[57px]">
          <svg xmlns="http://www.w3.org/2000/svg" width="118" height="57" fill="none">
            <ellipse cx="99" cy="28" fill="#fff" rx="19" ry="28"/>
            <ellipse cx="19" cy="28" fill="#fff" rx="19" ry="28"/>
          </svg>
        </div>

        {/* left eyeball */}
        <div ref={leftEyeRef} className="absolute top-[95px] left-1/2 z-10 transition-transform duration-[120ms] ease-out" style={{ transform: 'translateX(-50%) translateX(-40px)' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" fill="none">
            <circle cx="20" cy="20" r="20" fill="url(#left-gradient)"/>
            <circle cx="22" cy="11" r="6" fill="#FCF5F3"/>
            <circle cx="25" cy="20" r="3" fill="#FCF5F3"/>
            <defs>
              <linearGradient id="left-gradient" x1="0" x2="35" y1="17.5" y2="17.5" gradientUnits="userSpaceOnUse">
                <stop offset=".317" stopColor="#081C46"/>
                <stop offset="1" stopColor="#020817"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* right eyeball */}
        <div ref={rightEyeRef} className="absolute top-[95px] left-1/2 z-10 transition-transform duration-[120ms] ease-out" style={{ transform: 'translateX(-50%) translateX(40px)' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" fill="none">
            <circle cx="20" cy="20" r="20" fill="url(#right-gradient)"/>
            <circle cx="23" cy="11" r="6" fill="#FCF5F3"/>
            <circle cx="26" cy="20" r="3" fill="#FCF5F3"/>
            <defs>
              <linearGradient id="right-gradient" x1="0" x2="35" y1="17.5" y2="17.5" gradientUnits="userSpaceOnUse">
                <stop offset=".317" stopColor="#081C46"/>
                <stop offset="1" stopColor="#020817"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* face */}
        <div className="relative z-20">
          <svg width="232" height="172" fill="none" viewBox="0 0 232 172" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="gradient-a" x1="117.999" x2="118.004" y1="0" y2="168" gradientUnits="userSpaceOnUse">
                <stop stopColor="#93C5FD"/>
                <stop offset=".2" stopColor="#60A5FA"/>
                <stop offset=".5" stopColor="#3B82F6"/>
                <stop offset=".75" stopColor="#2F6BFF"/>
                <stop offset="1" stopColor="#1E40AF"/>
              </linearGradient>
            </defs>
            <path fill="url(#gradient-a)" d="M115.972 0c18.723 0 36.111 5.717 50.512 15.501 8.836-12.564 25.962-16.522 39.52-8.694 14.349 8.284 19.264 26.631 10.98 40.98A29.875 29.875 0 0 1 201.197 61c3.096 9.1 4.775 18.853 4.775 29 0 49.706-40.294 78-90 78-49.705 0-90-28.294-90-78 0-11.353 2.103-22.215 5.939-32.218a29.86 29.86 0 0 1-12.888-11.994c-8.284-14.349-3.368-32.696 10.98-40.98 13.405-7.74 30.3-3.958 39.219 8.272C82.847 4.78 98.852 0 115.972 0ZM75.023 82.807c-10.493 0-19 12.536-19 28s8.507 28 19 28c10.494 0 19-12.536 19-28s-8.506-28-19-28Zm80 0c-10.493 0-19 12.536-19 28s8.507 28 19 28c10.494 0 19-12.536 19-28s-8.506-28-19-28Z"/>
            <path fill="#BFDBFE" d="M115.023 43.807c40.87 0 74 29.001 74 64.776 0 35.775-33.131 55.224-74 55.224s-74-19.449-74-55.224c0-35.775 33.131-64.776 74-64.776Zm-40 39c-10.493 0-19 12.536-19 28s8.507 28 19 28c10.494 0 19-12.536 19-28s-8.506-28-19-28Zm80 0c-10.493 0-19 12.536-19 28s8.507 28 19 28c10.494 0 19-12.536 19-28s-8.506-28-19-28Z"/>
            <path fill="#081C46" d="M75.504 75.077c-2.605-.046-8.154 1.337-12.012 3.029-.954.418-.556 1.312.467 1.114 12.928-2.505 20.976 1.09 20.976 1.09.985.357 1.706-.947.879-1.591l-.349-.271c-2.507-2.534-6.355-3.308-9.962-3.371ZM151.051 75.077c2.605-.046 8.153 1.337 12.012 3.029.954.418.556 1.312-.467 1.114-12.928-2.505-20.976 1.09-20.976 1.09-.985.357-1.706-.947-.879-1.591l.348-.271c2.507-2.534 6.355-3.308 9.962-3.371Z"/>
            <path stroke="#93C5FD" strokeWidth="2" d="M115 45c40.442 0 73 28.789 73 64.04 0 17.605-8.098 31.049-21.242 40.128C153.58 158.271 135.296 163 115 163c-20.296 0-38.58-4.729-51.758-13.832C50.1 140.089 42 126.645 42 109.04 42 73.789 74.558 45 115 45Z"/>
            <ellipse cx="155.023" cy="110.807" stroke="#081C46" strokeWidth="2" rx="19" ry="28"/>
            <ellipse cx="75.023" cy="110.807" stroke="#081C46" strokeWidth="2" rx="19" ry="28"/>
            <path className="nose" fill="#081C46" stroke="#081C46" d="M118 121.5c1.644 0 3.036.174 4.005.697.473.256.839.591 1.09 1.029.251.439.405 1.014.405 1.774 0 .663-.296 1.333-.804 1.991-.506.657-1.196 1.265-1.912 1.79a4.696 4.696 0 0 1-5.568 0c-.716-.525-1.406-1.133-1.912-1.79-.508-.658-.804-1.328-.804-1.991 0-.76.154-1.335.405-1.774.251-.438.617-.773 1.09-1.029.969-.523 2.361-.697 4.005-.697Z"/>
            <ellipse className="nose_light" cx="120" cy="124.501" fill="#FCF5F3" rx="2" ry="1.5"/>
            <path className="mouth" stroke="#081C46" strokeLinecap="round" strokeWidth="2" d="M130.283 141.002c-3.315 2.561-7.811 4-12.5 4-4.688 0-9.185-1.439-12.5-4M132.863 141.968l-.879-.424a5.134 5.134 0 0 1-2.467-2.543M103 142.299l.831-.513A5.137 5.137 0 0 0 106.02 139"/>
            <path className="arms" fill="#BFDBFE" stroke="#93C5FD" strokeWidth="2" d="M17.105 139h24.98l5.031 5.031a53.938 53.938 0 0 0 6.972 5.881l5.77 4.088H31.532v2.169c0 6.817-2.99 12.999-9.164 14.242-1.919.387-3.769.589-5.262.589C8.204 171 1 163.831 1 155c0-8.693 6.981-15.776 15.69-15.995l.415-.005ZM214.895 139h-24.981l-5.03 5.031a53.988 53.988 0 0 1-6.972 5.881l-5.77 4.088h28.326v2.169c0 6.817 2.99 12.999 9.164 14.242 1.919.387 3.769.589 5.263.589 8.9 0 16.105-7.169 16.105-16 0-8.693-6.981-15.776-15.689-15.995l-.416-.005Z"/>
            <path className="arms_light" fill="#fff" d="M226.009 149.937c1.616 3.555 1.245 7.201-.829 8.144-2.073.943-1.31-2.882-2.926-6.437s-5-5.494-2.926-6.437c2.074-.943 5.065 1.175 6.681 4.73ZM27.603 149.937c1.616 3.555 1.245 7.201-.829 8.144-2.074.943-1.31-2.882-2.926-6.437s-5-5.494-2.926-6.437c2.073-.943 5.065 1.175 6.68 4.73Z"/>
            <path className="head_light" fill="#fff" d="M117.5 31c27.062 0 46.5 13.773 46.5 13.773 0 2.45-19.438-9.273-46.5-9.273S71.5 46 66 44.773C66 44.773 90.438 31 117.5 31Z" opacity=".4"/>
          </svg>
        </div>
    </div>
  );
}
