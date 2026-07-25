import React from 'react';

interface CanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
}

export const Canvas: React.FC<CanvasProps> = ({ canvasRef }) => {
  return (
    <div className="relative w-full max-w-lg aspect-square overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-950/50 shadow-2xl">
      <canvas
        ref={canvasRef}
        width={600}
        height={600}
        className="w-full h-full block cursor-crosshair"
        aria-label="Snake Game Area. Use Arrow keys or WASD to navigate."
        role="img"
      />
    </div>
  );
};

export default Canvas;
