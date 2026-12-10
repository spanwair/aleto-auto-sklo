// 8-bit greeting for curious visitors who open the browser console.
// Each letter is one pixel, "." is transparent.
const sprite = [
  "....kkkkkk...........................",
  "..kkyyyyyykk.........................",
  ".kyyyywwyyyyk........................",
  ".kyyyyyyyyyyk..........kkkkkkkkk.....",
  "kkkkkkkkkkkkkk........kbbwbbkbbbk....",
  ".kkskkssskskk........kbbwbbbkbbbbk...",
  ".kswekssswekk.......kbwbbbbbkbbbbbk..",
  ".kseekssseesk.....kkkkkkkkkkkkkkkkkk.",
  ".kpssssssssspk...krrrrrrrrrrrrrrrrrrk",
  "..ksssrrsssk....krrrrrrrrrrkkrrrrrrrk",
  "...kkssssssk....kyyrrrrrrrrrrrrrrrrrk",
  "..kooyooyook....krrrkkkrrrrrrrrkkkrrk",
  ".ksoooooooosk...kkkkgggkkkkkkkkgggkkk",
  "..koooookooook......kgk........kgk...",
  "..kkkk...kkkk........k..........k....",
];

const colors: Record<string, string> = {
  k: "#1b1b2f", // outline
  y: "#ffd400", // cap, buttons, headlight
  s: "#ffcfa8", // skin
  w: "#ffffff", // shine
  e: "#3b5bdb", // eyes
  p: "#ff8a8a", // cheeks
  o: "#2f4b8f", // overalls
  b: "#7fd4ff", // glass
  r: "#e5383b", // car, mouth
  g: "#9aa0b5", // wheels
};

let printed = false;

export function printConsoleArt(): void {
  // page transitions can mount the caller again
  if (printed) return;
  printed = true;

  let text = "";
  const styles: string[] = [];
  for (const row of sprite) {
    // one styled chunk for each run of equal pixels
    for (const [run, pixel] of row.matchAll(/(.)\1*/g)) {
      text += "%c" + "  ".repeat(run.length);
      styles.push(
        `font: 8px/10px monospace; padding: 0.5px 0; background: ${colors[pixel] ?? "transparent"}`,
      );
    }
    text += "\n";
  }
  console.log(text, ...styles);
  console.log(
    "%cALETO autosklo servis%c\nPrasklé sklo? Přijedeme! 731 409 899",
    "font: bold 18px monospace",
    "font: 13px monospace",
  );
}
