import React, { useState, useEffect, useRef } from 'react';
import { CubieComponent } from './components/CubieComponent';
import { useCubeLogic } from './hooks/useCubeLogic';
import { SoundManager } from './services/SoundManager';
import { SideMenu } from './components/SideMenu';
import { Axis, Direction } from './types';

function App() {
  const [resetKey, setResetKey] = useState(0);
  const { 
    initialCubies, 
    registerCubie, 
    rotateLayer, 
    scramble, 
    reset, 
    pivotRef, 
    handleViewDrag, 
    cubeSize 
  } = useCubeLogic();

  const [isMuted, setIsMuted] = useState(!SoundManager.getInstance().isEnabled());
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  // Handle Dragging Logic for the Scene
  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
      if (!isDragging.current) return;
      const dx = clientX - lastMouse.current.x;
      const dy = clientY - lastMouse.current.y;
      handleViewDrag(dx, dy);
      lastMouse.current = { x: clientX, y: clientY };
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
        e.preventDefault(); // Prevent scroll on mobile
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    const onMouseUp = () => { isDragging.current = false; };
    const onTouchEnd = () => { isDragging.current = false; };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [handleViewDrag]);

  const startDrag = (clientX: number, clientY: number) => {
    isDragging.current = true;
    lastMouse.current = { x: clientX, y: clientY };
    SoundManager.getInstance().playClickSound();
  };

  const handleSoundToggle = () => {
    const muted = !SoundManager.getInstance().toggle();
    setIsMuted(muted);
    if (!muted) SoundManager.getInstance().playClickSound();
  };

  const handleReset = () => {
    reset();
    setResetKey(prev => prev + 1); // Force re-render of cube components
  };

  const ControlButton = ({ label, onClick, className = "" }: { label: string, onClick: () => void, className?: string }) => (
    <button 
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`
        bg-zinc-800 border border-zinc-600 text-white font-bold py-2 px-3 sm:px-4 rounded-lg
        hover:bg-zinc-700 hover:-translate-y-0.5 active:translate-y-0 active:bg-zinc-600
        transition-all duration-200 min-w-[40px] shadow-lg text-sm sm:text-base select-none
        ${className}
      `}
    >
      {label}
    </button>
  );

  return (
    <div 
      className="relative flex flex-col items-center justify-center h-screen w-screen overflow-hidden bg-[radial-gradient(circle_at_center,_#2a2a2a_0%,_#111_100%)] text-white"
      onMouseDown={(e) => startDrag(e.clientX, e.clientY)}
      onTouchStart={(e) => startDrag(e.touches[0].clientX, e.touches[0].clientY)}
    >
      {/* Side Menu */}
      <SideMenu />

      {/* Instructions - moved down to avoid overlap with menu */}
      <div className="absolute top-20 left-5 text-zinc-400 text-xs sm:text-sm pointer-events-none z-0 select-none hidden sm:block pt-4">
        <h3 className="font-bold mb-1 text-zinc-300">Interactive Cube</h3>
        <p>• Drag background to rotate view</p>
        <p>• Use buttons to rotate layers</p>
      </div>

      {/* Sound Toggle */}
      <button 
        onClick={(e) => {
            e.stopPropagation();
            handleSoundToggle();
        }}
        className={`
            absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center
            bg-black/50 border border-zinc-600 backdrop-blur-sm transition-all duration-200 z-50
            hover:bg-white/10 hover:scale-110
            ${isMuted ? 'opacity-50' : 'opacity-100'}
        `}
      >
        {isMuted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
        ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
        )}
      </button>

      {/* 3D Scene */}
      <div className="w-[300px] h-[300px] perspective-[2000px] cursor-grab active:cursor-grabbing z-10 touch-none">
        <div 
          ref={pivotRef}
          key={resetKey} // Force re-mount of pivot and children on reset
          className="w-full h-full relative preserve-3d transition-transform ease-linear duration-100"
          style={{ transform: 'rotateX(-30deg) rotateY(-45deg)' }}
        >
          {initialCubies.map((cubie) => (
            <CubieComponent 
                key={cubie.id} 
                data={cubie} 
                size={cubeSize} 
                ref={(el) => registerCubie(el, cubie)} 
            />
          ))}
        </div>
      </div>

      {/* Controls Overlay */}
      <div 
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col gap-3 p-4 rounded-xl bg-black/60 backdrop-blur-md shadow-2xl z-50 w-[95%] sm:w-auto"
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <div className="flex gap-2 justify-center">
            <ControlButton label="U" onClick={() => rotateLayer('y', -1, 1)} />
            <ControlButton label="U'" onClick={() => rotateLayer('y', -1, -1)} />
            <div className="w-2" />
            <ControlButton label="R" onClick={() => rotateLayer('x', 1, -1)} />
            <ControlButton label="R'" onClick={() => rotateLayer('x', 1, 1)} />
            <div className="w-2" />
            <ControlButton label="F" onClick={() => rotateLayer('z', 1, 1)} />
            <ControlButton label="F'" onClick={() => rotateLayer('z', 1, -1)} />
        </div>
        <div className="flex gap-2 justify-center">
            <ControlButton label="D" onClick={() => rotateLayer('y', 1, -1)} />
            <ControlButton label="D'" onClick={() => rotateLayer('y', 1, 1)} />
            <div className="w-2" />
            <ControlButton label="L" onClick={() => rotateLayer('x', -1, 1)} />
            <ControlButton label="L'" onClick={() => rotateLayer('x', -1, -1)} />
            <div className="w-2" />
            <ControlButton label="B" onClick={() => rotateLayer('z', -1, -1)} />
            <ControlButton label="B'" onClick={() => rotateLayer('z', -1, 1)} />
        </div>
        
        <div className="h-[1px] bg-zinc-600 my-1 w-full opacity-50"></div>

        <div className="flex gap-2 justify-center">
            <ControlButton 
                label="Scramble" 
                onClick={scramble} 
                className="bg-blue-600 border-blue-800 hover:bg-blue-500 active:bg-blue-700 w-full sm:w-auto"
            />
            <ControlButton 
                label="Reset" 
                onClick={handleReset} 
                className="bg-red-600 border-red-800 hover:bg-red-500 active:bg-red-700 w-full sm:w-auto"
            />
        </div>
      </div>
    </div>
  );
}

export default App;