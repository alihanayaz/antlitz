"use client";

import { useRef, useState } from "react";
import { Button, Calendar, Popover, type CalendarRange } from "antlitz";

export function Basic() {
  return <Calendar defaultValue="2027-01-14" />;
}

export function Range() {
  return (
    <Calendar range defaultValue={{ start: "2027-01-12", end: "2027-01-21" }} />
  );
}

export function Limits() {
  return (
    <Calendar
      defaultValue="2027-01-14"
      min="2027-01-11"
      max="2027-02-26"
      disabled={(date) => [0, 6].includes(new Date(date).getUTCDay())}
    />
  );
}

export function Language() {
  return (
    <Calendar
      defaultValue="2027-01-14"
      locale="tr"
      previousLabel="Önceki ay"
      nextLabel="Sonraki ay"
    />
  );
}

export function DatePicker() {
  const popover = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState("");
  const format = (date: string) =>
    new Date(date).toLocaleDateString("en", {
      dateStyle: "medium",
      timeZone: "UTC",
    });

  return (
    <>
      <Button variant="outline" popoverTarget="calendar-date">
        {date ? format(date) : "Pick a date"}
      </Button>
      <Popover
        ref={popover}
        id="calendar-date"
        align="start"
        aria-label="Delivery date"
      >
        <Calendar
          value={date || null}
          onValueChange={(next) => {
            setDate(next);
            popover.current?.hidePopover();
          }}
        />
      </Popover>
      <input type="hidden" name="delivery" value={date} />
    </>
  );
}

export function RangePicker() {
  const [stay, setStay] = useState<CalendarRange>({
    start: "2027-01-12",
    end: "2027-01-21",
  });
  const format = (date: string) =>
    new Date(date).toLocaleDateString("en", {
      dateStyle: "medium",
      timeZone: "UTC",
    });

  return (
    <>
      <Button variant="outline" popoverTarget="calendar-stay">
        {format(stay.start)} – {format(stay.end)}
      </Button>
      <Popover id="calendar-stay" align="start" aria-label="Your stay">
        <Calendar range value={stay} onValueChange={setStay} />
      </Popover>
    </>
  );
}
