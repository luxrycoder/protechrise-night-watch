// Demo fixture for Dependency Night Watch: written against the date-fns 2 API on purpose
// (default imports from subpaths), so that updating date-fns breaks it in a fixable way.
import { addWeeks } from "date-fns/addWeeks";
import { format } from "date-fns/format";

/** "5 January 2026 to 16 February 2026" for a cohort of the given length. */
export function cohortRange(start: Date, weeks: number): string {
  const end = addWeeks(start, weeks);
  return `${format(start, "d MMMM yyyy")} to ${format(end, "d MMMM yyyy")}`;
}
