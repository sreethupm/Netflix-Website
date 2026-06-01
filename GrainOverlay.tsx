'use client'

export default function GrainOverlay() {
    return (
        <div className="fixed inset-0 z-[100] pointer-events-none opacity-[0.03]">
            <svg id="texture" className="w-full h-full">
                <filter id="noise">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch"></feTurbulence>
                    <feColorMatrix type="matrix" values="1 0 0 0 0, 0 0 0 0 0, 0 0 0 0 0, 0 0 0 0.5 0" />
                </filter>
                <rect width="100%" height="100%" filter="url(#noise)"></rect>
            </svg>
        </div>
    )
}
