// import { Leaf } from "lucide-react";
// import { StaticImageData } from "next/image";
// import React, { FC } from "react";
// import InnerImageZoom from "react-inner-image-zoom";

// interface ProductZoomProps {
//   src: string | StaticImageData;
//   alt: string;
//   origin?: string;
// }

// const KarnaliProductZoom: FC<ProductZoomProps> = ({ alt, src, origin }) => {
//   const imageUrl = typeof src === "string" ? src : src.src;

//   return (
//     <div className=" relative aspect-square w-full overflow-hidden rounded-3xl border border-[#DCEAD9] bg-[#E6F0E8] shadow-[0_14px_36px_rgba(20,54,37,0.06)] [&_.iiz]:h-full [&_.iiz]:w-full [&_.iiz__img]:h-full [&_.iiz__img]:w-full [&_.iiz__img]:object-cover">
//       <InnerImageZoom
//         src={imageUrl}
//         zoomSrc={imageUrl}
//         // alt={alt}
//         zoomType="hover"
//         zoomScale={2.2}
//         hasSpacer={false}
//         hideHint={false}
//       />
//       {origin && (
//         <div className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#F5F9F6]/95 px-3 py-1 text-xs font-semibold text-[#00652c] shadow-sm">
//           <Leaf className="h-3.5 w-3.5 text-[#166534]" />
//           <span>{origin}</span>
//         </div>
//       )}
//     </div>
//   );
// };

// export default KarnaliProductZoom;

"use client";

import React, { useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { Leaf } from "lucide-react";

interface ProductZoomProps {
  src: string | StaticImageData;
  alt: string;
  origin?: string;
  zoomLevel?: number;
  lensSize?: number;
}

export default function KarnaliProductZoom({
  src,
  alt,
  origin,
  zoomLevel = 2.4,
  lensSize = 210,
}: ProductZoomProps) {
  const imageUrl = typeof src === "string" ? src : src.src;
  const containerRef = useRef<HTMLDivElement>(null);
  const [isZooming, setIsZooming] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [bgPos, setBgPos] = useState({ x: 50, y: 50 });

  const updatePosition = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const y = Math.max(0, Math.min(clientY - rect.top, rect.height));

    setLensPos({ x, y });
    setBgPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={(e) => {
        setIsZooming(true);
        updatePosition(e.clientX, e.clientY);
      }}
      onMouseMove={(e) => updatePosition(e.clientX, e.clientY)}
      onMouseLeave={() => setIsZooming(false)}
      className="relative aspect-square w-full cursor-crosshair select-none overflow-hidden rounded-3xl border border-[#DCEAD9] bg-[#E6F0E8] shadow-[0_14px_36px_rgba(20,54,37,0.06)]"
    >
      <img
        src={imageUrl}
        alt={alt}
        className="block h-full w-full object-cover object-center"
      />

      {origin && (
        <div className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#F5F9F6]/95 px-3 py-1 text-xs font-semibold text-[#00652c] shadow-sm">
          <Leaf className="h-3.5 w-3.5 text-[#166534]" />
          <span>{origin}</span>
        </div>
      )}

      {isZooming && (
        <div
          aria-hidden="true"
          style={{
            width: `${lensSize}px`,
            height: `${lensSize}px`,
            left: `${lensPos.x - lensSize / 2}px`,
            top: `${lensPos.y - lensSize / 2}px`,
            backgroundImage: `url("${imageUrl}")`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${zoomLevel * 100}%`,
            backgroundPosition: `${bgPos.x}% ${bgPos.y}%`,
          }}
          className="pointer-events-none absolute z-20 hidden rounded-full border-[3px] border-white bg-[#E6F0E8] shadow-[0_14px_34px_rgba(20,54,37,0.28)] ring-1 ring-[#00652c]/25 md:block"
        />
      )}
    </div>
  );
}
