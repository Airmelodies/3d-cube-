import React, { useState } from 'react';
import { CubeIcon } from './icons/CubeIcon';

export const SideMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (index: number) => {
        alert(`Selected Cube ${index + 1}`);
        setIsOpen(false);
    };

    return (
        <div className="fixed top-5 left-5 z-[200] flex flex-col gap-3 items-start">
            {/* Cube Menu Button */}
            <div 
                className="w-[50px] h-[50px] cursor-pointer hover:scale-105 transition-transform drop-shadow-lg"
                onClick={() => setIsOpen(!isOpen)}
                id="cubeMenuButton"
            >
                <CubeIcon className="w-full h-full" />
            </div>

            {/* Hidden Menu Grid */}
            {isOpen && (
                <div 
                    className="grid grid-cols-2 gap-2.5 bg-black/80 p-[15px] rounded-xl backdrop-blur-sm animate-in fade-in zoom-in slide-in-from-left-5 duration-200 border border-zinc-700 shadow-2xl"
                    id="cubeMenuGrid"
                >
                    {/* Placeholder cube thumbnails */}
                    {Array.from({ length: 6 }).map((_, index) => (
                        <div 
                            key={index}
                            className="w-[80px] h-[80px] bg-zinc-800 text-zinc-400 flex items-center justify-center rounded-md text-xs cursor-pointer hover:scale-105 hover:bg-zinc-700 hover:text-white hover:border-zinc-500 transition-all shadow-md border border-zinc-700"
                            onClick={() => handleSelect(index)}
                        >
                            empty
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};