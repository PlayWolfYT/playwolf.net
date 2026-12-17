/**
 * HTML-in-Canvas is still an Origin Trial (through Chrome 160). Chrome 150–155
 * renamed `layoutsubtree` → `content="drawable"` and moved paint signaling
 * toward the `paint` event. Our older detection still matches half-migrated
 * builds (`drawElementImage` + `requestPaint`), then parks React children
 * inside an absolutely positioned source canvas. Content-sized wrappers like
 * `FlameWrap` collapse to a near-zero box — which is why the maintenance
 * screen flashes correctly (SSR / DOM fallback) and then becomes a thin blue
 * fire rim after hydration.
 *
 * The DOM fallback already draws the blaze/flame effects around real HTML and
 * is what every browser without the OT uses. Keep native capture off until the
 * canvasui wrappers are migrated and verified against a current OT build.
 */
export function supportsHtmlInCanvas(): boolean {
  return false;
}
