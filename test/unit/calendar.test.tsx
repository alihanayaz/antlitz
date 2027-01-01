import { act } from "react";
import { describe, expect, it } from "vitest";
import { Calendar } from "@/components";
import { addMonths } from "@/lib";
import { mount, render } from "./helpers";

describe("Calendar", () => {
  it("shows the month of a value set from outside", async () => {
    const { container, rerender, unmount } = await mount(
      <Calendar value="2027-01-14" />,
    );
    await rerender(<Calendar value="2027-06-02" />);

    expect(container.textContent).toContain("June 2027");
    await unmount();
  });

  it("drops a range that was begun when its value changes", async () => {
    const range = (start: string, end: string) => (
      <Calendar range value={{ start, end }} />
    );
    const { container, rerender, unmount } = await mount(
      range("2027-01-12", "2027-01-14"),
    );
    const picked = () => container.querySelectorAll("[aria-selected]").length;
    const day = container.querySelector<HTMLElement>("[aria-label*=' 20,']");

    await act(async () => day?.click());
    expect(picked()).toBe(1);
    await rerender(range("2027-01-04", "2027-01-08"));
    expect(picked()).toBe(5);
    await unmount();
  });

  it("opens without a date when its value isn't one", async () => {
    const values = [
      <Calendar key="empty" value="" />,
      <Calendar key="typed" value="20275-12-01" min="20275-12-01" />,
      <Calendar key="range" range value={{ start: "2027-01-14", end: "" }} />,
    ];
    for (const calendar of values) {
      const { container, unmount } = await mount(calendar);
      expect(container.querySelectorAll("td button")).toHaveLength(42);
      expect(container.querySelector("[aria-selected]")).toBeNull();
      await unmount();
    }
  });

  it("counts on after the year 9999", () => {
    const days = render(<Calendar value="9999-12-31" />).querySelectorAll("td");
    const last = Array.from(days, (day) => day.textContent).slice(-9);

    expect(last).toEqual(["31", "1", "2", "3", "4", "5", "6", "7", "8"]);
  });

  it("starts the week on the day of its locale", () => {
    const first = (locale: string) =>
      render(<Calendar value="2027-01-14" locale={locale} />).querySelector(
        "th",
      )?.abbr;

    expect(first("en")).toBe("Sunday");
    expect(first("tr")).toBe("Pazartesi");
  });

  it("keeps to the last day of a shorter month", () => {
    expect(addMonths("2027-01-31", 1)).toBe("2027-02-28");
    expect(addMonths("2027-03-31", -1)).toBe("2027-02-28");
    expect(addMonths("2028-02-29", 12)).toBe("2029-02-28");
    expect(addMonths("2026-12-31", 1)).toBe("2027-01-31");
  });
});
