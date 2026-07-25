# 🐍 Retro Snake Game - Premium Arcade

A modern, high-performance HTML5 Canvas Snake game built using **React 18**, **TypeScript**, **Vite**, and **TailwindCSS**. Architected with strict clean code principles, decoupling react state from canvas drawing operations to achieve ultra-smooth 60 FPS animation frame refreshes.

---

## 🚀 Quick Start

Start playing immediately with these simple steps:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open in your browser (default: http://localhost:5173)
```

---

## 🛠️ Tech Stack

- **Core Framework**: React 18+ (with strict typing)
- **Programming Language**: TypeScript (Strict Mode enabled)
- **Build Tool**: Vite
- **Styling**: TailwindCSS & Vanilla CSS
- **Graphics API**: HTML5 Canvas API (Native)
- **Audio synthesis**: Web Audio API (No static asset overhead)
- **Test Runner**: Vitest & React Testing Library
- **Linting & Formatting**: ESLint (v9 flat config) & Prettier

---

## 📐 Architecture & Project Structure

The project separates logic, engine state, inputs, and components:

```text
src/
 ├── assets/          # Static assets & styling files
 ├── components/      # React Presentation Components
 │    ├── Button      # Accessible, reusable button template
 │    ├── ScoreBoard  # High score tracker HUD and sound controls
 │    ├── Canvas      # HTML5 Canvas mounting container
 │    ├── Controls    # Touchpad D-pad & hotkey visualizers
 │    ├── Overlays    # States (StartOverlay, PauseOverlay, GameOver)
 ├── game/            # Pure JavaScript/TypeScript Engine
 │    ├── engine.ts   # Coordinators & game timers
 │    ├── snake.ts    # Pure functions for movement & turns
 │    ├── collision.ts# Pure functions for wall & self crashes
 │    ├── food.ts     # Collision-free food placement generator
 │    ├── renderer.ts # Canvas drawing scripts (segments, glows, eyes)
 │    ├── constants.ts# Color keys, grid definitions, offsets
 │    ├── types.ts    # Game states, coordinates, settings contracts
 │    └── helpers.ts  # FPS scaling formula
 ├── hooks/           # custom React Hooks
 │    ├── useGame     # Main controller uniting loop updates and state
 │    ├── useKeyboard # Document key listeners and scroll locks
 │    ├── useAnimationFrame # Decoupled game loop tick accumulator
 │    └── useLocalStorage  # Local score persistence hook
 ├── utils/           # Helper modules (Audio synthesizer)
 ├── styles/          # Styling files (index.css)
 ├── tests/           # Unit test suites (Vitest)
 ├── App.tsx          # Main layout composer
 └── main.tsx         # Mounting entrypoint
```

### Decoupled Game Loop (How it works)

To ensure high performance and fluid visuals, the game separates rendering frames from logic steps:
1. **Rendering Frame (60+ FPS)**: Driven by the browser's `requestAnimationFrame`. It manages continuous redraws of glowing pulse effects on foods, particle burst fade-outs when food is eaten, and smooth transparency transitions.
2. **Logic Updates (8 to 18 FPS)**: Controlled by a time accumulator within `useAnimationFrame.ts`. Based on delta time, logic updates trigger the snake's next step. This variable rate increases as score rises, keeping movement controllable while visual effects stay buttery-smooth.

### Snake Movement & Turning Constraints

The snake moves coordinates along a 20x20 cell grid. On key press, direction turns are validated against the **currently queued next direction** (rather than the current physical direction) to prevent double-tap bugs where rapid turns could bypass the 180-degree restriction and cause immediate self-collision.

---

## 🕹️ Controls

### 💻 Desktop Keyboard
- **Move/Turn**: `↑` `↓` `←` `→` or `W` `A` `S` `D`
- **Pause / Resume**: `Spacebar`
- **Start Game**: `Enter`
- **Restart Game**: `R`

### 📱 Mobile & Tablet Touch
- **Move/Turn**: Large on-screen D-pad buttons located below the game screen.
- **Controls**: Full tap inputs mapping directly to directions.

---

## 🧪 Testing

The engine is covered by automated unit tests running in Vitest:

```bash
# Run tests once
npm run test

# Run tests in watch mode
npx vitest

# Check code styles & linters
npm run lint

# Format codebase
npm run format
```

Included unit tests check:
- **Snake movement**: verifies step directions and body coordinate shifts.
- **Snake growth**: asserts segment addition when eating food.
- **Collisions**: boundary wall checking and body overlap logic.
- **Food generation**: validates random cells away from snake body and guard rails on complete grids.
- **Local Storage hook**: verifies score updates and state sync.

---

## 📦 Building for Production

Compile the production build with type verification:

```bash
# Build production bundle
npm run build

# Preview build locally
npm run preview
```

---

## 🛡️ License

This project is open source and available under the [MIT License](LICENSE).
