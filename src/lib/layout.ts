import type { ServiceId } from "./prospect";

export type Span = 2 | 3 | 4 | 6;

/**
 * Column spans on the six-column services grid, by number of trades shown (1 to 9). Every row adds
 * up to six, so a link with any number of trades fills the grid without holes.
 */
export const SERVICE_SPANS: Record<number, Span[]> = {
  1: [6],
  2: [3, 3],
  3: [2, 2, 2],
  4: [4, 2, 2, 4],
  5: [4, 2, 2, 2, 2],
  6: [4, 2, 2, 4, 3, 3],
  7: [4, 2, 2, 2, 2, 2, 4],
  8: [4, 2, 2, 2, 2, 2, 2, 2],
  9: [4, 2, 2, 2, 2, 2, 4, 3, 3],
};

/** The drawn slider remodels a kitchen, so links without kitchens show a photo instead. */
export function showsKitchenSlider(services: readonly ServiceId[]): boolean {
  return services.includes("kitchen");
}
