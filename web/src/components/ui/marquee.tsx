"use client"

// Magic UI — Marquee (https://magicui.design/docs/components/marquee).
// Source copied from the Magic UI registry and adapted to this project's plain CSS.

import { type ComponentPropsWithoutRef } from "react"

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string
  reverse?: boolean
  pauseOnHover?: boolean
  children: React.ReactNode
  vertical?: boolean
  repeat?: number
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  const repeatCount = Math.max(0, Math.floor(repeat))

  return (
    <div
      {...props}
      className={["marquee", vertical ? "marquee--vertical" : "", pauseOnHover ? "marquee--pausable" : "", className]
        .filter(Boolean)
        .join(" ")}
    >
      {Array.from({ length: repeatCount }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={["marquee__track", reverse ? "marquee__track--reverse" : ""].filter(Boolean).join(" ")}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
