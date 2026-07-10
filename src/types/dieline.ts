export interface Vector2 {
  x: number;
  y: number;
}

export type HingeEdge = 'top' | 'bottom' | 'left' | 'right';

export interface FoldHinge {
  parentPanelId: string;
  edge: HingeEdge;
  targetRotation: number; // in radians, usually PI/2 or -PI/2
  foldOrder: number; // sequence index: 0 = body, 1 = flaps, etc.
}

export interface DielinePanel {
  id: string;
  name: string;
  width: number;
  height: number;
  position: Vector2; // center position in 2D space relative to parent or origin
  hinge?: FoldHinge;
  isBase?: boolean; // if true, this panel doesn't rotate, others rotate around it
}

export interface DielineParseResult {
  panels: DielinePanel[];
  status: 'success' | 'fallback' | 'error';
  boxType: string;
  message?: string;
}
