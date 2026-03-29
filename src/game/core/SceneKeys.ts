export const SceneKeys = {
  Boot: 'boot',
  Preload: 'preload',
  Level: 'level',
} as const;

export type SceneKey = (typeof SceneKeys)[keyof typeof SceneKeys];
