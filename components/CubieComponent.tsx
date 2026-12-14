import React, { forwardRef } from 'react';
import { Cubie } from '../types';

interface CubieComponentProps {
    data: Cubie;
    size: number;
}

export const CubieComponent = React.memo(forwardRef<HTMLDivElement, CubieComponentProps>(({ data, size }, ref) => {
    // Face translations based on cube size
    const translate = size / 2;
    
    // Shared styles for faces
    const faceStyle = "absolute w-full h-full border border-black rounded-[4px] box-border flex items-center justify-center backface-hidden bg-black";
    
    // The sticker creates the color (smaller than the face to show the black plastic border)
    const stickerStyle = "w-[85%] h-[85%] rounded-[3px] shadow-[inset_0_0_5px_rgba(0,0,0,0.5)]";
    
    // Gloss effect overlay
    const glossStyle = "absolute top-[5%] left-[5%] w-[90%] h-[40%] bg-gradient-to-b from-white/15 to-transparent rounded-[2px] pointer-events-none z-10";

    return (
        <div 
            ref={ref}
            className="absolute preserve-3d transition-transform ease-in-out"
            style={{ 
                width: size, 
                height: size, 
                top: '50%', 
                left: '50%',
                marginTop: size / -2,
                marginLeft: size / -2,
                transform: data.initialMatrix,
                transitionDuration: '300ms' // Default speed, overridden by inline style during scramble
            }}
        >
            {/* Front (Red) */}
            <div className={`${faceStyle}`} style={{ transform: `rotateY(0deg) translateZ(${translate}px)` }}>
                <div className={`${stickerStyle} bg-cube-red`} />
                <div className={glossStyle} />
            </div>

            {/* Back (Orange) */}
            <div className={`${faceStyle}`} style={{ transform: `rotateY(180deg) translateZ(${translate}px)` }}>
                <div className={`${stickerStyle} bg-cube-orange`} />
                <div className={glossStyle} />
            </div>

            {/* Right (Blue) */}
            <div className={`${faceStyle}`} style={{ transform: `rotateY(90deg) translateZ(${translate}px)` }}>
                <div className={`${stickerStyle} bg-cube-blue`} />
                <div className={glossStyle} />
            </div>

            {/* Left (Green) */}
            <div className={`${faceStyle}`} style={{ transform: `rotateY(-90deg) translateZ(${translate}px)` }}>
                <div className={`${stickerStyle} bg-cube-green`} />
                <div className={glossStyle} />
            </div>

            {/* Top (White) */}
            <div className={`${faceStyle}`} style={{ transform: `rotateX(90deg) translateZ(${translate}px)` }}>
                <div className={`${stickerStyle} bg-cube-white`} />
                <div className={glossStyle} />
            </div>

            {/* Bottom (Yellow) */}
            <div className={`${faceStyle}`} style={{ transform: `rotateX(-90deg) translateZ(${translate}px)` }}>
                <div className={`${stickerStyle} bg-cube-yellow`} />
                <div className={glossStyle} />
            </div>
        </div>
    );
}));

CubieComponent.displayName = 'CubieComponent';