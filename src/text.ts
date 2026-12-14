/** The site uses no em dashes: asides become commas. */
export const noDash = (s: string) => s.replace(/\s*—\s*/g, ", ");
