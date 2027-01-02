export const glyphFor = {
  park: "M12 3 5 15h14L12 3zm0 12v6",
  library: "M3 5h5a4 4 0 0 1 4 4v11a4 4 0 0 0-4-4H3V5zm18 0h-5a4 4 0 0 0-4 4v11a4 4 0 0 1 4-4h5V5z",
  culture: "M3 16 15 4l5 5L8 21H3v-5zm9-9 5 5",
  venue: "M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6",
  cinema: "M3 9h18v11H3V9zm0 0 15-6 2 4M8 7l2 2m4-4 2 2",
  aviation: "M22 3 2 10l8 3 3 8 9-18zM10 13l6-5",
  market: "M4 10v11h16V10M3 10l2-6h14l2 6H3zm6 11v-6h6v6",
  cafe: "M4 6h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V6zm13 1h2a2 2 0 1 1 0 4h-2M3 21h16",
};
export const railBands = [
  { label: "Up to 30 min", maximum: 30, color: "#216754" },
  { label: "31–60 min", maximum: 60, color: "#245780" },
  { label: "Over 60 min", maximum: Infinity, color: "#775033" },
] as const;

export function railBand(minutes: number) {
  return railBands.findIndex((band) => minutes <= band.maximum);
}
