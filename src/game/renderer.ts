import { Position, Direction, GameState } from './types';
import { COLORS } from './constants';

export interface Particle {
  x: number; // in pixels
  y: number; // in pixels
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

interface RenderOptions {
  ctx: CanvasRenderingContext2D;
  snake: Position[];
  food: Position;
  direction: Direction;
  gameState: GameState;
  gridSize: number;
  width: number;
  height: number;
  foodPulse: number;      // 0 to 1 cycle for food glow animation
  deathAnimationProgress: number; // 0 to 1 for game over animation
  particles: Particle[];
}

export function drawGame({
  ctx,
  snake,
  food,
  direction,
  gameState,
  gridSize,
  width,
  height,
  foodPulse,
  deathAnimationProgress,
  particles,
}: RenderOptions) {
  // 1. Clear background
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, width, height);

  const cellWidth = width / gridSize;
  const cellHeight = height / gridSize;

  // 2. Draw Subtle Grid
  drawGrid(ctx, gridSize, cellWidth, cellHeight);

  // 3. Draw Food (only if game is active or paused)
  if (gameState !== 'IDLE' && food.x >= 0 && food.y >= 0) {
    drawFood(ctx, food, cellWidth, cellHeight, foodPulse);
  }

  // 4. Draw Snake (if not idle)
  if (gameState !== 'IDLE' && snake.length > 0) {
    drawSnake(ctx, snake, direction, cellWidth, cellHeight, gameState === 'GAME_OVER', deathAnimationProgress);
  }

  // 5. Draw Particle Effects
  drawParticles(ctx, particles);

  // 6. Special Screen Overlay Effects (e.g. Death Flash & Fade)
  if (gameState === 'GAME_OVER') {
    drawDeathOverlay(ctx, width, height, deathAnimationProgress);
  }
}

function drawGrid(ctx: CanvasRenderingContext2D, gridSize: number, cellWidth: number, cellHeight: number) {
  ctx.lineWidth = 1;
  for (let i = 0; i <= gridSize; i++) {
    // Vertical grid lines
    ctx.strokeStyle = i % 5 === 0 ? COLORS.gridLineAccent : COLORS.gridLine;
    ctx.beginPath();
    ctx.moveTo(i * cellWidth, 0);
    ctx.lineTo(i * cellWidth, gridSize * cellHeight);
    ctx.stroke();

    // Horizontal grid lines
    ctx.beginPath();
    ctx.moveTo(0, i * cellHeight);
    ctx.lineTo(gridSize * cellWidth, i * cellHeight);
    ctx.stroke();
  }
}

function drawFood(
  ctx: CanvasRenderingContext2D,
  food: Position,
  cellWidth: number,
  cellHeight: number,
  pulse: number
) {
  const centerX = food.x * cellWidth + cellWidth / 2;
  const centerY = food.y * cellHeight + cellHeight / 2;
  
  // Outer glowing pulse radius
  const baseRadius = Math.min(cellWidth, cellHeight) * 0.35;
  const pulseRadius = baseRadius + Math.sin(pulse * Math.PI * 2) * 2;
  
  ctx.save();
  
  // Add glowing shadow effect
  ctx.shadowColor = COLORS.food;
  ctx.shadowBlur = 10 + Math.sin(pulse * Math.PI * 2) * 5;
  
  // Radial gradient for 3D sphere food look
  const gradient = ctx.createRadialGradient(
    centerX - pulseRadius * 0.3,
    centerY - pulseRadius * 0.3,
    pulseRadius * 0.1,
    centerX,
    centerY,
    pulseRadius
  );
  gradient.addColorStop(0, '#FFA1B2'); // Bright pink core
  gradient.addColorStop(0.4, COLORS.food);
  gradient.addColorStop(1, '#9E0A2B'); // Deep red edge
  
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(centerX, centerY, pulseRadius, 0, Math.PI * 2);
  ctx.fill();
  
  // Draw small green leaf to look like a premium apple
  ctx.shadowBlur = 0; // Turn off shadow for leaf
  ctx.fillStyle = COLORS.snakeHead;
  ctx.beginPath();
  ctx.ellipse(
    centerX + pulseRadius * 0.4,
    centerY - pulseRadius * 0.8,
    pulseRadius * 0.2,
    pulseRadius * 0.4,
    Math.PI / 4,
    0,
    Math.PI * 2
  );
  ctx.fill();
  
  ctx.restore();
}

function drawSnake(
  ctx: CanvasRenderingContext2D,
  snake: Position[],
  direction: Direction,
  cellWidth: number,
  cellHeight: number,
  isGameOver: boolean,
  deathProgress: number
) {
  const segmentRadius = Math.min(cellWidth, cellHeight) * 0.48; // Max rounding fill

  snake.forEach((segment, index) => {
    const isHead = index === 0;
    const isTail = index === snake.length - 1;
    const centerX = segment.x * cellWidth + cellWidth / 2;
    const centerY = segment.y * cellHeight + cellHeight / 2;

    ctx.save();

    // Adjust color based on index and death state
    let mainColor = COLORS.snakeHead;
    let shaderColor = COLORS.snakeBody;

    if (isGameOver) {
      // Fade snake color to gray during death animation
      const grayFactor = Math.min(1, deathProgress * 1.5);
      mainColor = interpolateColor(COLORS.snakeHead, '#475569', grayFactor);
      shaderColor = interpolateColor(COLORS.snakeBody, '#334155', grayFactor);
      
      // Flickering effect on impact
      if (deathProgress < 0.3 && Math.floor(deathProgress * 30) % 2 === 0) {
        mainColor = '#EF4444'; // Red flicker
      }
    } else {
      // Body color gradient along length
      const gradientStep = index / Math.max(1, snake.length - 1);
      mainColor = interpolateColor(COLORS.snakeHead, COLORS.snakeBody, gradientStep);
      shaderColor = interpolateColor(COLORS.snakeBody, '#14532D', gradientStep);
    }

    // Apply shadow for depth (3D look)
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;

    // Draw snake segment with circular gradient
    const grad = ctx.createRadialGradient(
      centerX - segmentRadius * 0.25,
      centerY - segmentRadius * 0.25,
      segmentRadius * 0.1,
      centerX,
      centerY,
      segmentRadius
    );
    grad.addColorStop(0, isHead ? '#86EFAC' : mainColor); // highlight highlight
    grad.addColorStop(0.5, mainColor);
    grad.addColorStop(1, shaderColor);

    ctx.fillStyle = grad;
    ctx.beginPath();

    if (isHead) {
      // Draw head with rounded front based on direction
      ctx.arc(centerX, centerY, segmentRadius, 0, Math.PI * 2);
      ctx.fill();

      // Draw eyes
      drawSnakeEyes(ctx, centerX, centerY, segmentRadius, direction, isGameOver);
    } else if (isTail) {
      // Draw tail smaller for polished dynamic thickness
      const tailRadius = segmentRadius * 0.7;
      ctx.arc(centerX, centerY, tailRadius, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Body segments: draw rounded circles connected to neighbours
      ctx.arc(centerX, centerY, segmentRadius, 0, Math.PI * 2);
      ctx.fill();
      
      // Draw connector to previous segment to make it look like a continuous body
      const prevSegment = snake[index - 1];
      ctx.shadowBlur = 0; // Turn off shadow for connections
      ctx.fillStyle = mainColor;

      if (prevSegment) {
        const dx = prevSegment.x - segment.x;
        const dy = prevSegment.y - segment.y;
        ctx.fillRect(
          centerX - (dx === 0 ? segmentRadius * 0.9 : 0) + (dx < 0 ? -cellWidth/2 : 0),
          centerY - (dy === 0 ? segmentRadius * 0.9 : 0) + (dy < 0 ? -cellHeight/2 : 0),
          dx === 0 ? segmentRadius * 1.8 : cellWidth / 2 + 1,
          dy === 0 ? segmentRadius * 1.8 : cellHeight / 2 + 1
        );
      }
    }

    ctx.restore();
  });
}

function drawSnakeEyes(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  dir: Direction,
  isGameOver: boolean
) {
  // Distance of eyes from head center
  const eyeOffset = r * 0.45;
  const eyeRadius = r * 0.22;
  const pupilRadius = r * 0.1;

  interface EyePos {
    lx: number; ly: number; // left eye coordinates
    rx: number; ry: number; // right eye coordinates
    plx: number; ply: number; // left pupil coordinates
    prx: number; pry: number; // right pupil coordinates
  }

  let eyes: EyePos;

  // Position eyes based on movement direction
  switch (dir) {
    case 'UP':
      eyes = {
        lx: cx - eyeOffset, ly: cy - eyeOffset * 0.6,
        rx: cx + eyeOffset, ry: cy - eyeOffset * 0.6,
        plx: cx - eyeOffset, ply: cy - eyeOffset * 0.9,
        prx: cx + eyeOffset, pry: cy - eyeOffset * 0.9,
      };
      break;
    case 'DOWN':
      eyes = {
        lx: cx - eyeOffset, ly: cy + eyeOffset * 0.6,
        rx: cx + eyeOffset, ry: cy + eyeOffset * 0.6,
        plx: cx - eyeOffset, ply: cy + eyeOffset * 0.9,
        prx: cx + eyeOffset, pry: cy + eyeOffset * 0.9,
      };
      break;
    case 'LEFT':
      eyes = {
        lx: cx - eyeOffset * 0.6, ly: cy - eyeOffset,
        rx: cx - eyeOffset * 0.6, ry: cy + eyeOffset,
        plx: cx - eyeOffset * 0.9, ply: cy - eyeOffset,
        prx: cx - eyeOffset * 0.9, pry: cy + eyeOffset,
      };
      break;
    case 'RIGHT':
      eyes = {
        lx: cx + eyeOffset * 0.6, ly: cy - eyeOffset,
        rx: cx + eyeOffset * 0.6, ry: cy + eyeOffset,
        plx: cx + eyeOffset * 0.9, ply: cy - eyeOffset,
        prx: cx + eyeOffset * 0.9, pry: cy + eyeOffset,
      };
      break;
  }

  // Draw eye whites
  ctx.shadowBlur = 0; // Ensure no shadows on eyes
  ctx.fillStyle = COLORS.snakeEye;
  
  ctx.beginPath();
  ctx.arc(eyes.lx, eyes.ly, eyeRadius, 0, Math.PI * 2);
  ctx.arc(eyes.rx, eyes.ry, eyeRadius, 0, Math.PI * 2);
  ctx.fill();

  // Draw pupils
  ctx.fillStyle = isGameOver ? '#EF4444' : COLORS.snakePupil;
  ctx.beginPath();
  if (isGameOver) {
    // Draw "X" eyes for death look
    drawCross(ctx, eyes.lx, eyes.ly, eyeRadius * 0.8);
    drawCross(ctx, eyes.rx, eyes.ry, eyeRadius * 0.8);
  } else {
    ctx.arc(eyes.plx, eyes.ply, pupilRadius, 0, Math.PI * 2);
    ctx.arc(eyes.prx, eyes.pry, pupilRadius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCross(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.strokeStyle = '#EF4444';
  ctx.lineWidth = 2;
  ctx.beginPath();
  // Line 1
  ctx.moveTo(x - size, y - size);
  ctx.lineTo(x + size, y + size);
  // Line 2
  ctx.moveTo(x + size, y - size);
  ctx.lineTo(x - size, y + size);
  ctx.stroke();
}

function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]) {
  particles.forEach((p) => {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.shadowBlur = p.size;
    ctx.shadowColor = p.color;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function drawDeathOverlay(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number) {
  // Red screen flash on death
  if (progress < 0.25) {
    const flashAlpha = (0.25 - progress) * 4 * 0.4; // Fade flash from 0.4 to 0 alpha
    ctx.fillStyle = `rgba(239, 68, 68, ${flashAlpha})`;
    ctx.fillRect(0, 0, width, height);
  }

  // Fade screen overlay to dark gameBg
  const overlayAlpha = Math.min(0.65, progress * 1.5);
  ctx.fillStyle = `rgba(15, 23, 42, ${overlayAlpha})`;
  ctx.fillRect(0, 0, width, height);
}

// Color interpolation helper
function interpolateColor(color1: string, color2: string, factor: number): string {
  // Simple parse hex
  const parse = (c: string) => {
    const hex = c.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return [r, g, b];
  };

  const [r1, g1, b1] = parse(color1);
  const [r2, g2, b2] = parse(color2);

  const r = Math.round(r1 + factor * (r2 - r1));
  const g = Math.round(g1 + factor * (g2 - g1));
  const b = Math.round(b1 + factor * (b2 - b1));

  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
