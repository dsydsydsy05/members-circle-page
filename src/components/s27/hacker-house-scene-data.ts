/** Where each light sits on the house painting, in percent of its width and height (2560 x 1440). */
export type LightBox = { x: number; y: number; w: number; h: number };

/** The nine lit windows, one for each founder, top row first. */
export const HOUSE_WINDOWS: LightBox[] = [
  { x: 29.727, y: 21.111, w: 12.109, h: 17.431 },
  { x: 45.625, y: 27.708, w: 10.508, h: 18.194 },
  { x: 58.711, y: 31.667, w: 10.43, h: 15.764 },
  { x: 31.562, y: 38.125, w: 11.289, h: 19.306 },
  { x: 46.602, y: 41.875, w: 11.406, h: 15.833 },
  { x: 60.352, y: 45.833, w: 10.43, h: 17.917 },
  { x: 30.508, y: 53.194, w: 12.734, h: 17.847 },
  { x: 48.125, y: 56.944, w: 10.039, h: 18.403 },
  { x: 61.367, y: 58.611, w: 10.039, h: 16.111 },
];

/** The open front door and the blade of light it throws across the snow. */
export const HOUSE_DOOR: LightBox = { x: 45.703, y: 72.292, w: 16.211, h: 27.708 };

/** How far down the door picture the snow starts, in percent: above is the doorway, below is the light on the snow. */
export const DOOR_THRESHOLD = 73;

/** The top of the first chimney, where the smoke rises. */
export const CHIMNEY = { x: 35.96, y: 2.9 };
