export enum TreeMorphState {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE'
}

export interface DualPosition {
  treePosition: [number, number, number];
  scatterPosition: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  type: 'box' | 'sphere' | 'star';
  color: string;
  speed: number; // For floating animation
  phase: number; // For floating offset
}

export interface LayerProps {
  state: TreeMorphState;
}

export const THEME = {
  emerald: '#00281f',
  emeraldLight: '#0b4a3a',
  gold: '#ffd700',
  goldPale: '#fceeb5',
  goldDark: '#b8860b',
};
