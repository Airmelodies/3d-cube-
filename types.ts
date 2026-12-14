export interface Coordinate {
    x: number;
    y: number;
    z: number;
}

export interface Cubie extends Coordinate {
    id: number;
    initialMatrix: string; // The CSS transform string for initial placement
}

export type Axis = 'x' | 'y' | 'z';
export type Direction = 1 | -1;

export interface Move {
    axis: Axis;
    layer: number;
    dir: Direction;
}

export interface CubieRef {
    id: number;
    element: HTMLDivElement | null;
    x: number;
    y: number;
    z: number;
    matrix: DOMMatrix;
}