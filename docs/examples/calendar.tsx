"use client";

import { useRef, useState } from "react";
import {
  Button,
  Calendar,
  Field,
  Icon,
  Input,
  Popover,
  type CalendarRange,
} from "antlitz";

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

export function DateField() {
  const popover = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState("");
  const isWeekend = (date: string) =>
    [0, 6].includes(new Date(date).getUTCDay());

  return (
    <form
      className="flex w-full max-w-xs flex-col items-start gap-6"
      onSubmit={(event) => event.preventDefault()}
    >
      <Field
        label="Pickup date"
        description="Monday to Friday."
        error={isWeekend(date) && "We are closed at the weekend."}
        className="w-full"
      >
        <Input
          type="date"
          name="pickup"
          required
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="[&>input::-webkit-calendar-picker-indicator]:hidden"
          end={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Open the calendar"
              popoverTarget="calendar-pickup"
            >
              <Icon size={16}>
                <rect width="18" height="18" x="3" y="4" />
                <path d="M8 2v4M16 2v4M3 10h18" />
              </Icon>
            </Button>
          }
        />
      </Field>
      <Popover
        ref={popover}
        id="calendar-pickup"
        align="end"
        aria-label="Pickup date"
      >
        <Calendar
          value={date || null}
          disabled={isWeekend}
          onValueChange={(next) => {
            setDate(next);
            popover.current?.hidePopover();
          }}
        />
      </Popover>
      <Button type="submit">Reserve</Button>
    </form>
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
