import type { FoldHinge } from '../types/dieline';

/**
 * Calculates the current rotation angle for a given hinge, based on the global
 * fold progress [0, 1].
 * 
 * To make the animation realistic and satisfying:
 * - Order 0 (Body panels) fold first, roughly from progress 0.0 to 0.4
 * - Order 1 (Glue flap) folds next, from 0.4 to 0.6
 * - Order 2 (Dust flaps) fold from 0.6 to 0.8
 * - Order 3 (Tuck flaps) fold from 0.8 to 1.0
 */
export function calculateHingeRotation(hinge: FoldHinge, globalProgress: number): number {
  let startP = 0;
  let endP = 1;

  switch (hinge.foldOrder) {
    case 0:
      startP = 0.0;
      endP = 0.4;
      break;
    case 1:
      startP = 0.3; // overlap slightly for smoothness
      endP = 0.6;
      break;
    case 2:
      startP = 0.5;
      endP = 0.8;
      break;
    case 3:
      startP = 0.7;
      endP = 1.0;
      break;
    default:
      startP = 0.0;
      endP = 1.0;
  }

  // Calculate local progress for this specific hinge
  let localProgress = (globalProgress - startP) / (endP - startP);
  localProgress = Math.max(0, Math.min(1, localProgress));

  // Apply easing (ease-in-out cubic)
  const easedProgress = easeInOutCubic(localProgress);

  return hinge.targetRotation * easedProgress;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
