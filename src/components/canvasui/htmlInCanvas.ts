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
 * The React wrappers and the `create*` WebGL factories must agree on this bit.
 * If React uses the DOM fallback (`display:none` source canvas) while the
 * factory still sets `uHasContent` from raw API presence, FlameWrap sizes the
 * rim against a 0×0 box and the card flame vanishes (seen in Opera GX) while
 * Blaze keeps looking fine because its fire pass is full-viewport.
 *
 * The DOM fallback already draws the blaze/flame effects around real HTML and
 * is what every browser without the OT uses. Keep native capture off until the
 * canvasui wrappers are migrated and verified against a current OT build.
 */
export function supportsHtmlInCanvas(): boolean {
  return false;
}
