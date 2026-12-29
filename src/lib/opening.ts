/** The opening of the home page, shared by everything that takes part in it. It plays once per visit.
 *  Seconds after `started`: the camera comes down from above, the name rises, the light runs through, the icons pop, the words fade in. */
export const CUES = { camera: 2.7, name: 0.85, light: 1.9, icons: 2.7, words: 2.5, end: 3.9 };

let begin: () => void;
let speak: () => void;
let end: () => void;
export const opening = {
  played: false,
  time: -1, // the film's own clock, so on a slow device everything still waits for the camera
  started: new Promise<void>((resolve) => (begin = resolve)),
  done: new Promise<void>((resolve) => (end = resolve)),
  words: new Promise<void>((resolve) => (speak = resolve)),
  /** The film calls it with every frame of the opening. */
  tick(time: number) {
    this.time = time;
    if (time >= CUES.words) speak();
  },
  start() {
    begin();
    document.documentElement.classList.add("opened");
  },
  finish() {
    this.played = true;
    this.start();
    this.tick(Infinity);
    end();
  },
};

/** Past the mark and back: a small pop. */
export const pop = (t: number) => {
  const x = Math.min(1, Math.max(0, t)) - 1;
  return t <= 0 ? 0 : 1 + 2.4 * x * x * x + 1.4 * x * x;
};
