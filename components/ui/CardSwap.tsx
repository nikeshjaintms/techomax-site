'use client';

import type { CSSProperties, HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import {
  Children,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import './CardSwap.css';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export interface CardSwapHandle {
  next: () => void;
  prev: () => void;
}

export interface CardSwapItem {
  title?: string;
  image?: string;
  icon?: ReactNode;
  alt?: string;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  customClass?: string;
}

export interface CardSwapProps {
  items?: CardSwapItem[];
  width?: number;
  height?: number;
  cardDistance?: number;
  verticalDistance?: number;
  depth?: number;
  skewAmount?: number;
  visibleCards?: number;
  delay?: number;
  autoplay?: boolean;
  pauseOnHover?: boolean;
  draggable?: boolean;
  dim?: number;
  cardRadius?: number;
  theme?: 'dark' | 'light';
  onCardClick?: (index: number) => void;
  onChange?: (index: number) => void;
  className?: string;
  children?: ReactNode;
}

const THEMES: Record<'dark' | 'light', Record<string, string>> = {
  dark: {
    '--swap-tile': 'linear-gradient(180deg, #3a3644 0%, #27242f 100%)',
    '--swap-tile-edge': 'rgba(255, 255, 255, 0.07)',
    '--swap-tile-highlight': 'rgba(255, 255, 255, 0.12)',
    '--swap-shadow': '0 30px 60px -24px rgba(0, 0, 0, 0.8), 0 10px 24px -12px rgba(0, 0, 0, 0.55)',
    '--swap-media-edge': 'rgba(255, 255, 255, 0.06)',
    '--swap-ink': '#f4f4f5',
    '--swap-badge': 'rgba(255, 255, 255, 0.08)',
    '--swap-shade': '#100e15'
  },
  light: {
    '--swap-tile': 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
    '--swap-tile-edge': 'rgba(18, 59, 143, 0.1)',
    '--swap-tile-highlight': 'rgba(255, 255, 255, 1)',
    '--swap-shadow': '0 24px 48px -20px rgba(18, 59, 143, 0.18), 0 10px 24px -14px rgba(15, 23, 42, 0.12)',
    '--swap-media-edge': 'rgba(18, 59, 143, 0.08)',
    '--swap-ink': '#1e293b',
    '--swap-badge': 'rgba(18, 59, 143, 0.06)',
    '--swap-shade': '#ffffff'
  }
};

export const Card = forwardRef<HTMLDivElement, CardProps>(({ customClass, className, children, ...rest }, ref) => (
  <div ref={ref} {...rest} className={['card-swap-card', customClass, className].filter(Boolean).join(' ')}>
    {children}
    <span className="card-swap-card-rim" aria-hidden="true" />
  </div>
));
Card.displayName = 'Card';

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const CardSwap = forwardRef<CardSwapHandle, CardSwapProps>(
  (
    {
      items = [],
      width = 460,
      height = 340,
      cardDistance = 60,
      verticalDistance = 70,
      depth = 90,
      skewAmount = 6,
      visibleCards = 4,
      delay = 4000,
      autoplay = true,
      pauseOnHover = true,
      draggable = true,
      dim = 0.5,
      cardRadius = 18,
      theme = 'light',
      onCardClick,
      onChange,
      className = '',
      children
    },
    ref
  ) => {
    const rootRef = useRef<HTMLDivElement | null>(null);
    const [order, setOrder] = useState<number[]>([]);
    const [hovered, setHovered] = useState(false);
    const [dragOffset, setDragOffset] = useState<{ x: number; y: number } | null>(null);
    const dragStartRef = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
    const dragDeltaRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
    const [scale, setScale] = useState(1);

    const cards = useMemo(() => {
      const custom = Children.toArray(children).filter(isValidElement);
      if (custom.length) return custom;
      return items.map((item, idx) => (
        <Card key={`${item.title ?? 'card'}-${idx}`}>
          <div className="card-swap-item">
            {(item.icon || item.title) && (
              <div className="card-swap-head">
                {item.icon && <span className="card-swap-icon">{item.icon}</span>}
                {item.title && <span className="card-swap-title">{item.title}</span>}
              </div>
            )}
            {item.image && (
              <div className="card-swap-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt ?? item.title ?? ''}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
            )}
          </div>
        </Card>
      ));
    }, [children, items]);

    const count = cards.length;
    const cardW = Math.max(40, width);
    const cardH = Math.max(40, height);
    const visible = clamp(Math.round(visibleCards), 1, Math.max(1, count));

    useEffect(() => {
      setOrder(Array.from({ length: count }, (_, i) => i));
    }, [count]);

    const stageBounds = useMemo(() => {
      const pad = 32;
      const spread = 1.12;
      const w = cardW + (visible - 1) * cardDistance * spread + pad * 2;
      const h = cardH + (visible - 1) * verticalDistance * spread + pad * 2;
      return {
        width: Math.ceil(w),
        height: Math.ceil(h),
        originX: pad + cardW / 2,
        originY: h - pad - cardH / 2
      };
    }, [cardW, cardH, cardDistance, verticalDistance, visible]);

    useIsomorphicLayoutEffect(() => {
      const root = rootRef.current;
      if (!root) return undefined;
      const updateScale = () => {
        const w = root.clientWidth;
        const h = root.clientHeight;
        const next = Math.min(1, w / stageBounds.width, h > 0 ? h / stageBounds.height : 1);
        setScale(next > 0 ? next : 1);
      };
      updateScale();
      const ro = new ResizeObserver(updateScale);
      ro.observe(root);
      return () => ro.disconnect();
    }, [stageBounds.width, stageBounds.height]);

    const shiftNext = useCallback(() => {
      setOrder(prev => {
        if (prev.length < 2) return prev;
        return [...prev.slice(1), prev[0]];
      });
    }, []);

    const shiftPrev = useCallback(() => {
      setOrder(prev => {
        if (prev.length < 2) return prev;
        return [prev[prev.length - 1], ...prev.slice(0, -1)];
      });
    }, []);

    useImperativeHandle(ref, () => ({ next: shiftNext, prev: shiftPrev }), [shiftNext, shiftPrev]);

    useEffect(() => {
      if (!autoplay || count < 2 || (pauseOnHover && hovered) || dragOffset) return undefined;
      const timer = window.setInterval(shiftNext, Math.max(600, delay));
      return () => window.clearInterval(timer);
    }, [autoplay, count, pauseOnHover, hovered, dragOffset, delay, shiftNext]);

    const isFirstRenderRef = useRef(true);
    useEffect(() => {
      if (isFirstRenderRef.current) {
        isFirstRenderRef.current = false;
        return;
      }
      if (order.length > 0) {
        onChange?.(order[0]);
      }
    }, [order, onChange]);

    const bringToFront = (cardIndex: number) => {
      setOrder(prev => {
        const pos = prev.indexOf(cardIndex);
        if (pos <= 0) return prev;
        return [...prev.slice(pos), ...prev.slice(0, pos)];
      });
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        shiftNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        shiftPrev();
      }
    };

    const rootStyle = {
      ...(THEMES[theme] ?? THEMES.light),
      '--swap-w': `${cardW}px`,
      '--swap-h': `${cardH}px`,
      '--swap-ox': `${stageBounds.originX}px`,
      '--swap-oy': `${stageBounds.originY}px`,
      '--swap-stage-w': `${stageBounds.width}px`,
      '--swap-stage-h': `${stageBounds.height}px`,
      '--swap-ratio': `${stageBounds.width} / ${stageBounds.height}`,
      '--swap-radius': `${Math.max(0, cardRadius)}px`
    } as CSSProperties;

    return (
      <div
        ref={rootRef}
        className={`card-swap${className ? ` ${className}` : ''}`}
        style={rootStyle}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Card stack"
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setDragOffset(null);
          dragStartRef.current = null;
        }}
      >
        <div className="card-swap-sizer" aria-hidden="true">
          <span />
        </div>
        <div
          className="card-swap-stage"
          style={{ transform: `translate(-50%, -50%) scale(${scale.toFixed(4)})` }}
        >
          {cards.map((card, cardIndex) => {
            const pos = order.indexOf(cardIndex);
            const isFront = pos === 0;
            const spread = hovered ? 1.12 : 1;
            const q = pos < 0 ? visible : Math.min(pos, visible);
            const tx = q * cardDistance * spread + (isFront && dragOffset ? dragOffset.x : 0);
            const ty = -q * verticalDistance * spread + (isFront && dragOffset ? dragOffset.y : 0);
            const tz = -q * Math.max(0, depth);
            const rot = isFront && dragOffset ? clamp(dragOffset.x * 0.035, -9, 9) : 0;
            const opacity = pos < 0 ? 0 : clamp(visible - q, 0, 1);
            const shadeOpacity = pos < 0 ? 0 : clamp(q / Math.max(1, visible - 1), 0, 1) * dim * 0.5;

            return (
              <div
                key={cardIndex}
                className="card-swap-slot"
                data-swap-index={cardIndex}
                data-front={isFront ? '' : undefined}
                style={{
                  transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotate(${rot}deg) skewY(${skewAmount}deg)`,
                  zIndex: count - (pos < 0 ? count : pos),
                  opacity,
                  visibility: opacity <= 0.001 ? 'hidden' : 'visible',
                  transition:
                    isFront && dragOffset
                      ? 'none'
                      : 'transform 550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease',
                  cursor: isFront ? (draggable ? (dragOffset ? 'grabbing' : 'grab') : 'default') : 'pointer'
                }}
                onPointerDown={e => {
                  if (!draggable || !isFront || e.button !== 0) return;
                  dragStartRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
                  dragDeltaRef.current = { x: 0, y: 0 };
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch {}
                }}
                onPointerMove={e => {
                  const start = dragStartRef.current;
                  if (!start || start.id !== e.pointerId || !isFront) return;
                  const dx = (e.clientX - start.x) / scale;
                  const dy = (e.clientY - start.y) / scale;
                  if (!start.moved && Math.hypot(dx, dy) > 5) start.moved = true;
                  if (start.moved) {
                    dragDeltaRef.current = { x: dx, y: dy };
                    setDragOffset({ x: dx, y: dy });
                  }
                }}
                onPointerUp={e => {
                  const start = dragStartRef.current;
                  const delta = dragDeltaRef.current;
                  dragStartRef.current = null;
                  dragDeltaRef.current = { x: 0, y: 0 };
                  try {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                    }
                  } catch {}
                  if (!start || !start.moved) {
                    setDragOffset(null);
                    return;
                  }
                  if (Math.hypot(delta.x, delta.y) > 40) {
                    if (delta.x < -30) shiftNext();
                    else if (delta.x > 30) shiftPrev();
                    else shiftNext();
                  }
                  setDragOffset(null);
                }}
                onPointerCancel={() => {
                  dragStartRef.current = null;
                  dragDeltaRef.current = { x: 0, y: 0 };
                  setDragOffset(null);
                }}
                onClick={() => {
                  onCardClick?.(cardIndex);
                  if (!isFront) bringToFront(cardIndex);
                }}
              >
                {card}
                <span
                  className="card-swap-shade"
                  aria-hidden="true"
                  style={{ opacity: shadeOpacity }}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);
CardSwap.displayName = 'CardSwap';

export default CardSwap;
