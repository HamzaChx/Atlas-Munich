export interface SceneDistrict {
  key: string;
  position: readonly [number, number];
  marker: number;
  stations: readonly { id: string }[];
}

export interface ScenePoint {
  x: number;
  y: number;
  depth: number;
}

export interface SceneControls {
  setDistrict(index: number | null): void;
  highlight(index: number | null | undefined): void;
  respond(index: number): void;
  rotate(): void;
  zoom(direction: number): void;
  reset(): void;
  dispose(): void;
}

export function startScene(
  host: HTMLElement,
  districts: readonly SceneDistrict[],
  events: {
    select(index: number): void;
    hover(index: number | undefined): void;
    project(points: (ScenePoint | null)[]): void;
    unavailable(): void;
  }
): SceneControls;
