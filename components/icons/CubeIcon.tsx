import React from 'react';

export const CubeIcon = ({ className = "" }: { className?: string }) => (
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" className={className}>
        <defs>
            <linearGradient id="grad-top" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="100%" stopColor="#e0e0e0" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="grad-left" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#42a5f5" stopOpacity="1" />
                <stop offset="100%" stopColor="#1e88e5" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="grad-right" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ef5350" stopOpacity="1" />
                <stop offset="100%" stopColor="#c62828" stopOpacity="1" />
            </linearGradient>

            <linearGradient id="grad-plastic" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#424242" stopOpacity="1" />
                <stop offset="100%" stopColor="#212121" stopOpacity="1" />
            </linearGradient>

            <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="10" />
                <feOffset dx="0" dy="10" result="offsetblur" />
                <feComponentTransfer>
                    <feFuncA type="linear" slope="0.4" />
                </feComponentTransfer>
                <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>

        <g filter="url(#dropShadow)">
            {/* Plastic Base */}
            <path d="M256 30 L450 142 L450 366 L256 478 L62 366 L62 142 Z"
                fill="url(#grad-plastic)"
                stroke="#212121"
                strokeWidth="20"
                strokeLinejoin="round" />

            {/* Top Face (White) */}
            <g fill="url(#grad-top)">
                <path d="M256 45 L314 78 L256 111 L198 78 Z" />
                <path d="M190 83 L248 116 L190 149 L132 116 Z" />
                <path d="M322 83 L380 116 L322 149 L264 116 Z" />

                <path d="M124 121 L182 154 L124 187 L66 154 Z" />
                <path d="M256 121 L314 154 L256 187 L198 154 Z" />
                <path d="M388 121 L446 154 L388 187 L330 154 Z" />

                <path d="M190 159 L248 192 L190 225 L132 192 Z" />
                <path d="M322 159 L380 192 L322 225 L264 192 Z" />
                <path d="M256 197 L314 230 L256 263 L198 230 Z" />
            </g>

            {/* Left Face (Blue) */}
            <g fill="url(#grad-left)">
                <path d="M66 168 L124 201 L124 268 L66 235 Z" />
                <path d="M66 244 L124 277 L124 344 L66 311 Z" />
                <path d="M66 320 L124 353 L124 420 L66 387 Z" />

                <path d="M132 206 L190 239 L190 306 L132 273 Z" />
                <path d="M132 282 L190 315 L190 382 L132 349 Z" />
                <path d="M132 358 L190 391 L190 458 L132 425 Z" />

                <path d="M198 244 L256 277 L256 344 L198 311 Z" />
                <path d="M198 320 L256 353 L256 420 L198 387 Z" />
                <path d="M198 396 L256 429 L256 496 L198 463 Z" />
            </g>

            {/* Right Face (Red) */}
            <g fill="url(#grad-right)">
                <path d="M256 277 L314 244 L314 311 L256 344 Z" />
                <path d="M256 353 L314 320 L314 387 L256 420 Z" />
                <path d="M256 429 L314 396 L314 463 L256 496 Z" />

                <path d="M322 239 L380 206 L380 273 L322 306 Z" />
                <path d="M322 315 L380 282 L380 349 L322 382 Z" />
                <path d="M322 391 L380 358 L380 425 L322 458 Z" />

                <path d="M388 201 L446 168 L446 235 L388 268 Z" />
                <path d="M388 277 L446 244 L446 311 L388 344 Z" />
                <path d="M388 353 L446 320 L446 387 L388 420 Z" />
            </g>

            {/* Highlights */}
            <g fill="#ffffff" fillOpacity="0.15">
                <path d="M256 45 L314 78 L256 111 L198 78 Z" transform="scale(0.9) translate(28,10)" />
                <path d="M66 168 L124 201 L124 210 L66 177 Z" />
                <path d="M388 201 L446 168 L446 177 L388 210 Z" />
            </g>

            {/* Strokes for rounded feel */}
            <g strokeWidth="4" strokeLinejoin="round" fill="none">
                <g stroke="#e0e0e0" opacity="0.1">
                    <path d="M256 45 L314 78 L256 111 L198 78 Z" />
                    <path d="M190 83 L248 116 L190 149 L132 116 Z" />
                    <path d="M322 83 L380 116 L322 149 L264 116 Z" />
                    <path d="M124 121 L182 154 L124 187 L66 154 Z" />
                    <path d="M256 121 L314 154 L256 187 L198 154 Z" />
                    <path d="M388 121 L446 154 L388 187 L330 154 Z" />
                    <path d="M190 159 L248 192 L190 225 L132 192 Z" />
                    <path d="M322 159 L380 192 L322 225 L264 192 Z" />
                    <path d="M256 197 L314 230 L256 263 L198 230 Z" />
                </g>
            </g>
        </g>
    </svg>
);
