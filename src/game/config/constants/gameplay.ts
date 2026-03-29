export const GAME_WIDTH = 540;
export const GAME_HEIGHT = 960;

export const WORLD_WIDTH = 2400;
export const WORLD_HEIGHT = 960;

export const BASE_GRAVITY = 1320;
export const FALL_GRAVITY_MULTIPLIER = 1.65;
export const MAX_FALL_SPEED = 520;

export const COYOTE_TIME_MS = 120;
export const JUMP_BUFFER_MS = 120;
export const VARIABLE_JUMP_CUTOFF = 0.55;

export const KILL_ZONE_Y = WORLD_HEIGHT + 96;

export const CAMERA_DEADZONE_WIDTH = 140;
export const CAMERA_DEADZONE_HEIGHT = 280;
export const CAMERA_LERP_X = 0.12;
export const CAMERA_LERP_Y = 0.18;
export const CAMERA_ZOOM = 1;

export const DEBUG_TEXT_STYLE = {
  color: '#f7f1c6',
  fontFamily: 'monospace',
  fontSize: '16px',
  padding: { x: 8, y: 6 },
} as const;

export const TEST_LEVEL_GROUND_Y = 760;
export const LANDING_BLOCK_WIDTH = 64;
export const LANDING_BLOCK_HEIGHT = 24;

export const TEST_LEVEL_PICKUP_POSITIONS = [
  { x: 520, y: 580 },
  { x: 1120, y: 548 },
  { x: 1712, y: 580 },
] as const;

export const TEST_LEVEL_LANDING_BLOCK_POSITIONS = [
  { x: 520, y: 640 },
  { x: 1120, y: 616 },
  { x: 1712, y: 640 },
] as const;

export const TEST_LEVEL_OBSTACLE_RECTS = [
  { x: 400, y: 728, width: 32, height: 32 },
  { x: 624, y: 728, width: 64, height: 32 },
  { x: 1048, y: 728, width: 32, height: 32 },
  { x: 1320, y: 728, width: 64, height: 32 },
  { x: 1824, y: 728, width: 32, height: 32 },
] as const;

export const TEST_LEVEL_SPIKE_POSITIONS = [
  { x: 856, y: TEST_LEVEL_GROUND_Y, width: 64 },
  { x: 1456, y: TEST_LEVEL_GROUND_Y, width: 64 },
  { x: 1888, y: TEST_LEVEL_GROUND_Y, width: 64 },
] as const;

export const TEST_LEVEL_MOVING_HAZARDS = [
  { x: 1496, y: 632, minX: 1440, maxX: 1720, speed: 120 },
  { x: 2064, y: 648, minX: 1980, maxX: 2200, speed: -96 },
] as const;

export const TEST_LEVEL_CHECKPOINTS = [
  { x: 1248, y: 616, respawnX: 1248, respawnY: 588 },
] as const;

export const TEST_LEVEL_GOAL = {
  x: 2288,
  y: TEST_LEVEL_GROUND_Y,
} as const;

export const TEST_LEVEL_PLATFORM_RECTS = [
  { x: 0, y: TEST_LEVEL_GROUND_Y, width: 768, height: 128 },
  { x: 928, y: TEST_LEVEL_GROUND_Y, width: 1472, height: 128 },
  { x: 304, y: 680, width: 128, height: 16 },
  { x: 760, y: 648, width: 128, height: 16 },
  { x: 1184, y: 616, width: 128, height: 16 },
  { x: 1600, y: 648, width: 128, height: 16 },
  { x: 1984, y: 680, width: 128, height: 16 },
] as const;

export const TEST_LEVEL_SPAWN = {
  x: 220,
  y: 732,
} as const;
