import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  ariaLabel: string;
}

/**
 * Comparador accesible de Antes y Después.
 * Se activa únicamente cuando existen dos imágenes reales con consentimiento del paciente.
 */
export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  ariaLabel,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(98, Math.max(2, Math.round(percent))));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      event.currentTarget.releasePointerCapture(event.pointerId);
      setIsDragging(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((prev) => Math.max(2, prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((prev) => Math.min(98, prev + 5));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(2);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(98);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={2}
      aria-valuemax={98}
      aria-valuenow={position}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden select-none touch-none cursor-ew-resize bg-[#F8F6F1] border border-[#DFE6E3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008B99]"
    >
      {/* Imagen Después (base completa) */}
      <img
        src={afterSrc}
        alt={afterAlt}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Imagen Antes (recortada sin deformar proporciones) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Etiquetas */}
      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0D3442]/80 text-white text-xs font-medium pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#008B99]/90 text-white text-xs font-medium pointer-events-none">
        {afterLabel}
      </span>

      {/* Divisor vertical y control */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-0.5 bg-white shadow-sm pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#006D79] border border-[#DFE6E3] shadow-md flex items-center justify-center">
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
