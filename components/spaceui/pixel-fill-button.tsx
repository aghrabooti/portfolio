"use client";

import { useRef, useState, type AnchorHTMLAttributes, type CSSProperties, type FocusEvent as ReactFocusEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type PixelFillButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  pixelColor?: string;
  borderEffect?: "default" | "silk" | "metal" | "none";
  metalPreset?: "chrome" | "gold" | "violet";
  silkPreset?: "twilight" | "aurora" | "sunset";
};

/** Cursor-origin pixel fill with a CSS chrome border, adapted from Space UI's MIT component. */
export function PixelFillButton({
  children,
  className = "",
  pixelColor = "#ffffff",
  borderEffect = "default",
  metalPreset = "chrome",
  silkPreset = "twilight",
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: PixelFillButtonProps) {
  const root = useRef<HTMLAnchorElement>(null);
  const [cells, setCells] = useState<Array<{ key: number; delay: number }>>([]);
  const [filled, setFilled] = useState(false);

  function buildPixels(x: number, y: number) {
    const bounds = root.current?.getBoundingClientRect();
    if (!bounds) return;
    const columns = Math.ceil(bounds.width / 9);
    const rows = Math.ceil(bounds.height / 9);
    const cellList: Array<{ key: number; delay: number }> = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const dx = (column * 9 + 4.5 - x) / bounds.width;
        const dy = (row * 9 + 4.5 - y) / bounds.height;
        cellList.push({ key: row * columns + column, delay: Math.hypot(dx, dy) * 260 + Math.random() * 55 });
      }
    }
    setCells(cellList);
  }

  function enter(event: ReactPointerEvent<HTMLAnchorElement>) {
    onPointerEnter?.(event);
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    buildPixels(event.clientX - bounds.left, event.clientY - bounds.top);
    setFilled(true);
  }

  function leave(event: ReactPointerEvent<HTMLAnchorElement>) {
    onPointerLeave?.(event);
    if (event.pointerType !== "touch") setFilled(false);
  }

  function focus(event: ReactFocusEvent<HTMLAnchorElement>) {
    onFocus?.(event);
    const bounds = event.currentTarget.getBoundingClientRect();
    buildPixels(0, bounds.height / 2);
    setFilled(true);
  }

  function blur(event: ReactFocusEvent<HTMLAnchorElement>) {
    onBlur?.(event);
    setFilled(false);
  }

  return (
    <a
      {...props}
      ref={root}
      className={`pixel-fill-button pixel-fill-button--${borderEffect} pixel-fill-button--${metalPreset} pixel-fill-button--silk-${silkPreset} ${className}`.trim()}
      style={{ "--pixel-color": pixelColor, ...props.style } as CSSProperties}
      data-filled={filled}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onFocus={focus}
      onBlur={blur}
    >
      <span className="pixel-fill-button__pixels" aria-hidden="true">
        {cells.map((cell) => <i key={cell.key} style={{ transitionDelay: `${filled ? cell.delay : 0}ms` }} />)}
      </span>
      <span className="pixel-fill-button__label">{children}</span>
      <span className="pixel-fill-button__arrow" aria-hidden="true">↗</span>
    </a>
  );
}
