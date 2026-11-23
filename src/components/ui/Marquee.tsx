"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";

interface MarqueeProps {
  id?: string;
  duration?: number;
  className?: string;
  children: React.ReactNode;
}

export function Marquee({
  id,
  duration = 60,
  className = "",
  children,
}: MarqueeProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);

  const xRef = useRef(0);
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const hasMovedRef = useRef(false);
  const startXRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const halfWidthRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  const [isGrabbing, setIsGrabbing] = useState(false);

  // Measure single set width for seamless infinite wrap
  const updateDimensions = useCallback(() => {
    if (setRef.current) {
      const w = setRef.current.getBoundingClientRect().width;
      if (w > 0) {
        halfWidthRef.current = w;
      }
    }
  }, []);

  useEffect(() => {
    updateDimensions();

    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });

    if (setRef.current) {
      resizeObserver.observe(setRef.current);
    }
    if (marqueeRef.current) {
      resizeObserver.observe(marqueeRef.current);
    }

    // Set aria-hidden clone focusables to tabindex -1 for a11y
    const clone = marqueeRef.current?.querySelector<HTMLElement>(
      '.set[aria-hidden="true"]'
    );
    if (clone) {
      const focusables = clone.querySelectorAll<HTMLElement>(
        "a, button, input, textarea, select, [tabindex]"
      );
      focusables.forEach((el) => {
        el.setAttribute("tabindex", "-1");
      });
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [children, updateDimensions]);

  // Main animation loop: handles continuous drift, drag tracking & momentum decay
  useEffect(() => {
    let lastFrameTime = performance.now();
    // The CSS reduced-motion rule can't stop this JS drift, so honour the OS setting here.
    const reducedMotion =
      typeof window !== "undefined" && window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    const loop = (now: number) => {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
      lastFrameTime = now;

      const halfWidth = halfWidthRef.current;
      const baseSpeed = halfWidth > 0 && duration > 0 ? halfWidth / duration : 40;

      const isBodyPaused =
        typeof document !== "undefined" &&
        (document.body.classList.contains("still") ||
          document.body.classList.contains("pop-open") ||
          Boolean(reducedMotion?.matches));

      if (!isDraggingRef.current) {
        // Apply inertia decay if user imparted swipe velocity
        if (Math.abs(velocityRef.current) > 5) {
          xRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.85, dt * 60);
        } else {
          velocityRef.current = 0;
          if (!isBodyPaused) {
            // Normal auto-drift
            xRef.current -= baseSpeed * dt;
          }
        }
      }

      // Seamless wrap-around modulo
      if (halfWidth > 0) {
        while (xRef.current <= -halfWidth) {
          xRef.current += halfWidth;
        }
        while (xRef.current > 0) {
          xRef.current -= halfWidth;
        }
      }

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${xRef.current}px, 0, 0)`;
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    rafIdRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [duration]);

  // Window-level mouse move & up listeners so dragging continues outside container bounds
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isPointerDownRef.current) return;

      const currentX = e.clientX;
      const dx = currentX - lastXRef.current;

      if (!hasMovedRef.current && Math.abs(currentX - startXRef.current) > 5) {
        hasMovedRef.current = true;
        isDraggingRef.current = true;
        setIsGrabbing(true);
      }

      if (isDraggingRef.current) {
        xRef.current += dx;

        const now = performance.now();
        const dt = Math.max((now - lastTimeRef.current) / 1000, 0.001);
        velocityRef.current = Math.max(Math.min(dx / dt, 1500), -1500);

        lastXRef.current = currentX;
        lastTimeRef.current = now;
      }
    };

    const handleMouseUp = () => {
      if (!isPointerDownRef.current) return;
      isPointerDownRef.current = false;
      isDraggingRef.current = false;
      setIsGrabbing(false);

      // Reset hasMovedRef after a microtask so click handlers can inspect it
      setTimeout(() => {
        hasMovedRef.current = false;
      }, 50);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag on primary mouse button
    if (e.button !== 0) return;
    isPointerDownRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    isPointerDownRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = touch.clientX;
    lastXRef.current = touch.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isPointerDownRef.current || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const currentX = touch.clientX;
    const dx = currentX - lastXRef.current;

    if (!hasMovedRef.current && Math.abs(currentX - startXRef.current) > 5) {
      hasMovedRef.current = true;
      isDraggingRef.current = true;
      setIsGrabbing(true);
    }

    if (isDraggingRef.current) {
      xRef.current += dx;

      const now = performance.now();
      const dt = Math.max((now - lastTimeRef.current) / 1000, 0.001);
      velocityRef.current = Math.max(Math.min(dx / dt, 1500), -1500);

      lastXRef.current = currentX;
      lastTimeRef.current = now;
    }
  };

  const handleTouchEnd = () => {
    isPointerDownRef.current = false;
    isDraggingRef.current = false;
    setIsGrabbing(false);

    setTimeout(() => {
      hasMovedRef.current = false;
    }, 50);
  };

  // Prevent accidental card/photo click if user performed a drag gesture
  const handleClickCapture = (e: React.MouseEvent) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      ref={marqueeRef}
      className={`marquee select-none ${isGrabbing ? "cursor-grabbing" : "cursor-grab"} ${className}`}
      style={{ touchAction: "pan-y" }}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      onClickCapture={handleClickCapture}
    >
      <div
        ref={trackRef}
        className="track"
        id={id}
        style={{
          animation: "none",
          willChange: "transform",
        }}
      >
        <div ref={setRef} className="set">
          {children}
        </div>
        <div className="set" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
