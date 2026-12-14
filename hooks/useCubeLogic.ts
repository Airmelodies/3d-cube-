import { useRef, useEffect, useState, useCallback } from 'react';
import { Axis, Cubie, CubieRef, Direction } from '../types';
import { SoundManager } from '../services/SoundManager';

const CUBE_SIZE = 60;
const GAP = 2;
const SPACING = CUBE_SIZE + GAP;

export const useCubeLogic = () => {
    // We maintain a list of initial logical cubies to render the divs
    const [initialCubies, setInitialCubies] = useState<Cubie[]>([]);
    
    // We use a Ref to store the mutable state (DOM elements and current matrices)
    // This mimics the original imperative approach which is more performant for this specific 3D animation
    const cubiesRef = useRef<CubieRef[]>([]);
    
    const [isAnimating, setIsAnimating] = useState(false);
    
    // View rotation state
    const pivotRef = useRef<HTMLDivElement>(null);
    const [viewRot, setViewRot] = useState({ x: -30, y: -45 });

    const soundManager = SoundManager.getInstance();

    // Initialize the Cube
    useEffect(() => {
        const newCubies: Cubie[] = [];
        let idCounter = 0;

        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                for (let z = -1; z <= 1; z++) {
                    const tx = x * SPACING;
                    const ty = y * SPACING;
                    const tz = z * SPACING;
                    
                    // Create initial matrix for CSS
                    const matrix = new DOMMatrix().translateSelf(tx, ty, tz);
                    
                    newCubies.push({
                        id: idCounter++,
                        x, y, z,
                        initialMatrix: matrix.toString()
                    });
                }
            }
        }
        setInitialCubies(newCubies);
    }, []);

    // Register a ref when a Cubie component mounts
    const registerCubie = useCallback((element: HTMLDivElement | null, data: Cubie) => {
        if (!element) return;
        
        // Find existing ref by ID (stable identifier) rather than mutable coordinates
        const index = cubiesRef.current.findIndex(c => c.id === data.id);

        if (index !== -1) {
            // Update the DOM element reference in case it changed (re-renders)
            cubiesRef.current[index].element = element;
        } else {
             // Calculate initial matrix again to ensure sync
             const tx = data.x * SPACING;
             const ty = data.y * SPACING;
             const tz = data.z * SPACING;
             const matrix = new DOMMatrix().translateSelf(tx, ty, tz);

            cubiesRef.current.push({
                id: data.id,
                element,
                x: data.x,
                y: data.y,
                z: data.z,
                matrix
            });
        }
    }, []);

    const updatePivotTransform = () => {
        if (pivotRef.current) {
            pivotRef.current.style.transform = `rotateX(${viewRot.x}deg) rotateY(${viewRot.y}deg)`;
        }
    };

    // Keep pivot updated when viewRot state changes
    useEffect(() => {
        updatePivotTransform();
    }, [viewRot]);


    const rotateLayer = async (axis: Axis, layer: number, dir: Direction, speed: number = 300, force: boolean = false) => {
        if (isAnimating && !force) return;
        if (!force) setIsAnimating(true);
        
        soundManager.playRotateSound();

        const activeCubies = cubiesRef.current.filter(c => Math.round(c[axis]) === layer);

        const rotationMatrix = new DOMMatrix();
        const angle = 90 * dir;

        if (axis === 'x') rotationMatrix.rotateSelf(angle, 0, 0);
        if (axis === 'y') rotationMatrix.rotateSelf(0, -angle, 0); // invert Y for natural feel
        if (axis === 'z') rotationMatrix.rotateSelf(0, 0, angle);

        // Apply transform
        activeCubies.forEach(c => {
            const newMatrix = rotationMatrix.multiply(c.matrix);
            c.matrix = newMatrix;
            if (c.element) {
                c.element.style.transitionDuration = `${speed}ms`;
                c.element.style.transform = newMatrix.toString();
            }
        });

        // Wait for animation
        await new Promise(r => setTimeout(r, speed));

        // Update logical coordinates
        activeCubies.forEach(c => {
            const { x, y, z } = c;
            if (axis === 'x') {
                const s = dir;
                c.y = -z * s;
                c.z = y * s;
            } else if (axis === 'y') {
                const s = -dir;
                c.x = z * s;
                c.z = -x * s;
            } else if (axis === 'z') {
                const s = dir;
                c.x = -y * s;
                c.y = x * s;
            }
            c.x = Math.round(c.x);
            c.y = Math.round(c.y);
            c.z = Math.round(c.z);
        });

        if (!force) setIsAnimating(false);
    };

    const scramble = async () => {
        if (isAnimating) return;
        setIsAnimating(true); // Lock interactions manually
        soundManager.playScrambleSound();

        const axes: Axis[] = ['x', 'y', 'z'];
        const layers = [-1, 1]; 
        const dirs: Direction[] = [1, -1];
        const moveCount = 15;
        const scrambleSpeed = 100;

        for (let i = 0; i < moveCount; i++) {
            const axis = axes[Math.floor(Math.random() * axes.length)];
            const layer = layers[Math.floor(Math.random() * layers.length)];
            const dir = dirs[Math.floor(Math.random() * dirs.length)];
            
            // Pass true to force execution despite isAnimating=true
            await rotateLayer(axis, layer, dir, scrambleSpeed, true);
            
            await new Promise(r => setTimeout(r, 50));
        }

        setIsAnimating(false); // Unlock interactions
    };

    const reset = () => {
        soundManager.playResetSound();
        setViewRot({ x: -30, y: -45 });
        cubiesRef.current = []; // Clear current tracking
        return true; 
    };

    const handleViewDrag = (dx: number, dy: number) => {
        if (isAnimating) return;
        setViewRot(prev => ({
            x: prev.x - dy * 0.5,
            y: prev.y + dx * 0.5
        }));
    };

    return {
        initialCubies,
        registerCubie,
        rotateLayer,
        scramble,
        reset,
        pivotRef,
        isAnimating,
        handleViewDrag,
        cubeSize: CUBE_SIZE
    };
};