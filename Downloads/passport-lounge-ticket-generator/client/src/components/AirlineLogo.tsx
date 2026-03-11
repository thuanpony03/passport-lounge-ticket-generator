import { useState, useEffect } from "react";

interface AirlineLogoProps {
  src: string;
  alt: string;
  /** Desired rendered height in px */
  height?: number;
  /** Max width in px */
  maxWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Renders airline SVG logos with a tight viewBox computed via getBBox().
 *
 * SVGs from soaring-symbols use a fixed 64×64 canvas but the actual artwork
 * often only occupies a small horizontal strip. Displaying via a plain <img>
 * makes the visible logo appear tiny relative to the container height.
 *
 * This component:
 * 1. Fetches the SVG text
 * 2. Temporarily attaches it to the DOM to call getBBox() on the real content
 * 3. Replaces the viewBox with tight bounds around the artwork (+1.5px padding)
 * 4. Encodes the modified SVG as a data: URL
 * 5. Renders as <img> — avoids inline SVG in the DOM so html2canvas never
 *    encounters oklch() color values from CSS custom properties.
 */
export function AirlineLogo({
  src,
  alt,
  height = 48,
  maxWidth = 220,
  className,
  style,
}: AirlineLogoProps) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    if (!src) return;
    setDataUrl("");

    let cancelled = false;

    fetch(src)
      .then((r) => {
        if (!r.ok) throw new Error("fetch failed");
        return r.text();
      })
      .then((svgText) => {
        if (cancelled) return;

        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, "image/svg+xml");
        const svgEl = doc.querySelector("svg");
        if (!svgEl) return;

        // Clone into the live document (off-screen) to measure content bounds
        const probe = svgEl.cloneNode(true) as SVGSVGElement;
        probe.style.cssText =
          "position:fixed;top:-9999px;left:-9999px;width:400px;height:400px;visibility:hidden;";
        document.body.appendChild(probe);

        try {
          const bbox = probe.getBBox();
          if (bbox.width > 1 && bbox.height > 1) {
            const pad = 1.5;
            const vb = `${bbox.x - pad} ${bbox.y - pad} ${bbox.width + 2 * pad} ${bbox.height + 2 * pad}`;
            svgEl.setAttribute("viewBox", vb);
            // Set concrete pixel dimensions so that when the SVG is encoded as
            // a data URL and rendered in <img width:auto>, the browser can
            // derive a real intrinsic size from width/height attributes.
            // "100%" would leave the intrinsic size undefined → img width = 0.
            svgEl.setAttribute("width", String(Math.ceil(bbox.width + 2 * pad)));
            svgEl.setAttribute("height", String(Math.ceil(bbox.height + 2 * pad)));
          }
        } catch (_) {
          // getBBox failed — keep original viewBox
        } finally {
          document.body.removeChild(probe);
        }

        svgEl.removeAttribute("role");
        svgEl.querySelector("title")?.remove();

        // Encode as data URL so html2canvas sees <img>, not inline SVG.
        // This avoids html2canvas parsing computed CSS of SVG elements
        // (which inherit oklch() color values from Tailwind v4 variables).
        const serialized = new XMLSerializer().serializeToString(svgEl);
        const encoded = btoa(unescape(encodeURIComponent(serialized)));

        if (!cancelled) setDataUrl(`data:image/svg+xml;base64,${encoded}`);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!src) return null;

  // Placeholder while loading
  if (!dataUrl) {
    return (
      <div
        aria-label={alt}
        style={{ height: `${height}px`, maxWidth: `${maxWidth}px`, ...style }}
        className={className}
      />
    );
  }

  return (
    <img
      src={dataUrl}
      alt={alt}
      className={className}
      style={{
        height: `${height}px`,
        maxWidth: `${maxWidth}px`,
        width: "auto",
        objectFit: "contain",
        display: "block",
        ...style,
      }}
    />
  );
}
