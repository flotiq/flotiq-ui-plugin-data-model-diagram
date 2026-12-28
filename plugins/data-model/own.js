/**
 * Own-property lookup for objects keyed by content type or field names.
 * A plain `obj[name]` returns inherited members for names such as
 * `constructor` or `toString`, which are valid content type and field names.
 */
export const own = (obj, key) =>
  obj != null && Object.hasOwn(obj, key) ? obj[key] : undefined;

/** A saved node position, or undefined when it is missing or not numeric. */
export const ownPosition = (positions, key) => {
  const p = own(positions, key);
  return p && Number.isFinite(p.x) && Number.isFinite(p.y)
    ? { x: p.x, y: p.y }
    : undefined;
};
