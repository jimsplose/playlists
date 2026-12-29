'use client';

import { X, ZoomIn, ZoomOut } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, type CSSProperties } from 'react';

type ZoomableImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
};

export function ZoomableImage({
  src,
  alt,
  width,
  height,
  className = '',
  imageClassName,
}: ZoomableImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const savedOverflow = useRef('');
  const [zoom, setZoom] = useState(1);

  function open() {
    if (!dialog.current) return;
    setZoom(1);
    dialog.current.showModal();
    savedOverflow.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  function restoreFocus() {
    document.body.style.overflow = savedOverflow.current;
    trigger.current?.focus();
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={`lightbox-trigger ${className}`.trim()}
        aria-label={`Open ${alt}`}
        onClick={open}
      >
        <Image
          className={imageClassName}
          src={src}
          alt={alt}
          width={width}
          height={height}
          unoptimized
        />
      </button>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={alt}
        onClose={restoreFocus}
      >
        <form method="dialog">
          <button
            className="lightbox-backdrop"
            aria-label="Close image viewer"
            tabIndex={-1}
          />
          <button className="lightbox-close" aria-label="Close image" autoFocus>
            <X aria-hidden="true" />
          </button>
        </form>
        <fieldset
          className="lightbox-zoom-controls"
          aria-label="Image zoom controls"
        >
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom === 1}
            onClick={() => setZoom(zoom - 0.5)}
          >
            <ZoomOut aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom === 3}
            onClick={() => setZoom(zoom + 0.5)}
          >
            <ZoomIn aria-hidden="true" />
          </button>
          <button
            type="button"
            className="zoom-level"
            aria-label="Reset zoom"
            disabled={zoom === 1}
            onClick={() => setZoom(1)}
          >
            {zoom * 100}%
          </button>
        </fieldset>
        <div className="lightbox-stage">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized
            draggable={false}
            style={{ '--lightbox-zoom': zoom } as CSSProperties}
          />
        </div>
      </dialog>
    </>
  );
}
