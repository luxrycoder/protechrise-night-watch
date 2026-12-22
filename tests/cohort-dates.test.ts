import { describe, expect, test } from "vitest";
import { cohortRange } from "@/lib/cohort-dates";

describe("cohortRange", () => {
  test("spans the given number of weeks", () => {
    expect(cohortRange(new Date(2026, 0, 5), 6)).toBe("5 January 2026 to 16 February 2026");
  });
});
