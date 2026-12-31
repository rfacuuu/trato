"use client"

// Magic UI — Orbiting Circles (https://magicui.design/docs/components/orbiting-circles).
// Source copied from the Magic UI registry and adapted to this project's plain CSS.

import React from "react"

export interface OrbitingCirclesProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
  children?: React.ReactNode
  reverse?: boolean
  duration?: number
  delay?: number
  radius?: number
  path?: boolean
  iconSize?: number
  speed?: number
}

export function OrbitingCircles({
  className,
  children,
  reverse,
  duration = 20,
  radius = 160,
  path = true,
  iconSize = 30,
  speed = 1,
  style,
  ...props
}: OrbitingCirclesProps) {
  const calculatedDuration = duration / speed
  return (
    <>
      {path && (
        <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" version="1.1" className="orbit-path">
          <circle cx="50%" cy="50%" r={radius} fill="none" />
        </svg>
      )}
      {React.Children.map(children, (child, index) => {
        const angle = (360 / React.Children.count(children)) * index
        return (
          <div
            style={
              {
                "--duration": calculatedDuration,
                "--radius": radius,
                "--angle": angle,
                "--icon-size": `${iconSize}px`,
                ...style,
              } as React.CSSProperties
            }
            className={["orbit", reverse ? "orbit--reverse" : "", className].filter(Boolean).join(" ")}
            {...props}
          >
            {child}
          </div>
        )
      })}
    </>
  )
}
