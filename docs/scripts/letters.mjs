export const ink = "#0a0a0a";
export const paper = "#fafafa";

const path = (d, fill = ink) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, width = 0.8, stroke = ink) =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;
const box = (x, y, width, height, fill = ink, radius = 0) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}"/>`;
const dot = (x, y, radius, fill = ink) =>
  `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}"/>`;

const both = (draw) => draw(4) + draw(9);
const button = (x, y) => box(x, y, 8, 2.4) + box(x + 2, y + 0.9, 4, 0.6, paper);

export const squares = both((x) => box(x - 1, 4, 2, 2));

export const letters = {
  Alert: {
    eyes: both((x) => box(x - 0.5, 3.6, 1, 1.7) + box(x - 0.5, 5.7, 1, 0.7)),
  },
  Avatar: {
    eyes: both((x) => dot(x, 5, 1.45)),
  },
  Badge: {
    eyes: both((x) => box(x - 1.5, 4.2, 3, 1.6, ink, 0.8)),
  },
  Breadcrumb: {
    eyes: both((x) => line(`M${x - 0.7} 3.6l1.4 1.4-1.4 1.4`)),
  },
  Button: {
    style: { justifyContent: "center", paddingLeft: 0 },
  },
  Card: {
    mouth:
      box(20.5, 11.6, 13.8, 0.7) +
      box(20.5, 13.15, 13.8, 0.7) +
      box(20.5, 14.7, 8.6, 0.7),
  },
  Checkbox: {
    eyes:
      both((x) => box(x - 1.4, 3.6, 2.8, 2.8)) +
      line("M3.3 5.05l.55.55.9-1.15", 0.45, paper) +
      box(8.1, 4.1, 1.8, 1.8, paper),
  },
  Code: {
    eyes: line(
      "M4.9 3.5h-.3q-.75 0-.75.75T3.1 5q.75 0 .75.75t.75.75h.3M8.1 3.5h.3q.75 0 .75.75T9.9 5q-.75 0-.75.75t-.75.75h-.3",
      0.55,
    ),
  },
  "Code Block": {
    eyes: line("M3.3 3.6l1.4 1.4-1.4 1.4") + box(7.8, 5.6, 2.4, 0.8),
  },
  "Copy Button": {
    eyes: both(
      (x) =>
        line(`M${x - 0.7} 5.575h-.475V3.825H${x + 0.575}v.475`, 0.45) +
        box(x - 0.4, 4.6, 1.8, 1.8),
    ),
  },
  Dialog: {
    background: "#a1a1a1",
    unit: 22,
    x: 160,
    y: 84,
  },
  Disclosure: {
    eyes: line("M2.6 4.3l1.4 1.4 1.4-1.4M7.6 5.7l1.4-1.4 1.4 1.4"),
  },
  Field: {
    eyes: both(
      (x) =>
        box(x - 1.4, 3.4, 1.7, 0.5) +
        box(x - 1.4, 4.4, 2.8, 2.1) +
        box(x - 0.95, 4.85, 1.9, 1.2, paper),
    ),
  },
  Fieldset: {
    eyes:
      line("M1.6 3.5h9.8v3H1.6Z", 0.3) +
      both((x) => box(x - 0.8, 4.2, 1.6, 1.6)),
  },
  "Finding a component": {
    eyes: both(
      (x) =>
        dot(x - 0.25, 4.75, 1.2) +
        dot(x - 0.25, 4.75, 0.6, paper) +
        line(`M${x + 0.5} 5.5l1 1`, 0.7),
    ),
    style: { width: 600, fontSize: 96 },
  },
  Heading: {
    eyes: path(
      "M2.85 3.6h.6v1.1h1.1V3.6h.6v2.8h-.6V5.2h-1.1v1.2h-.6ZM8.3 4.1h.3q.45 0 .45-.5h.55v2.8H9V4.55h-.7Z",
    ),
  },
  Icon: {
    eyes: both(
      (x) =>
        line(
          `M${x - 1.55} 5q.65-1.25 1.55-1.25T${x + 1.55} 5q-.65 1.25-1.55 1.25T${x - 1.55} 5Z`,
          0.4,
        ) + dot(x, 5, 0.55),
    ),
  },
  Image: {
    eyes: both(
      (x) =>
        box(x - 1.5, 3.6, 3, 2.8) +
        box(x - 1.1, 4, 2.2, 2, paper) +
        path(`M${x - 1.1} 6l1-1.2.6.65.3-.3.3.35V6Z`) +
        dot(x + 0.5, 4.5, 0.27),
    ),
  },
  Input: {
    mouth: box(18, 11, 0.35, 5),
  },
  Kbd: {
    eyes:
      both(
        (x) =>
          box(x - 1.55, 3.45, 3.1, 3.1, ink, 0.55) +
          box(x - 1.2, 3.8, 2.4, 2.4, paper, 0.25),
      ) +
      line(
        "M3.75 4.35v1.3a.25.25 0 1 1-.25-.25h1a.25.25 0 1 1-.25.25v-1.3a.25.25 0 1 1 .25.25h-1a.25.25 0 1 1 .25-.25Z",
        0.2,
      ) +
      line("M8.6 4.25v1.5M9.55 4.25L8.7 5.15M8.95 4.9l.65.85", 0.28),
  },
  Label: {
    eyes:
      box(2.6, 3.6, 2.8, 2.8) +
      box(3.1, 4.1, 1.8, 1.8, paper) +
      box(7.4, 4.6, 3.2, 0.8),
  },
  Link: {
    eyes: both((x) =>
      line(`M${x - 1.05} 6.05l1.75-1.75M${x - 0.85} 4h1.85v1.85`, 0.7),
    ),
  },
  Menu: {
    eyes: both(
      (x) =>
        box(x - 1.3, 3.7, 2.6, 0.5) +
        box(x - 1.3, 4.75, 2.6, 0.5) +
        box(x - 1.3, 5.8, 2.6, 0.5),
    ),
  },
  Nav: {
    eyes: both(
      (x) =>
        dot(x, 5, 1.6) +
        path(
          `M${x + 0.95} 4.05L${x + 0.3} 5.3 ${x - 0.95} 5.95 ${x - 0.3} 4.7Z`,
          paper,
        ),
    ),
  },
  Pagination: {
    eyes: line("M4.7 3.6l-1.4 1.4 1.4 1.4M8.3 3.6l1.4 1.4-1.4 1.4"),
  },
  Popover: {
    background: "#e5e5e5",
    unit: 22,
    x: 160,
    y: 127,
    mouth: button(0, -3.4),
  },
  Progress: {
    mouth: box(28, 10, 8, 7, "#525252"),
  },
  Radio: {
    eyes:
      both((x) => dot(x, 5, 1.5) + dot(x, 5, 1.05, paper)) + dot(4, 5, 0.65),
  },
  "Segmented Control": {
    mouth: box(23.4, 10.6, 5.7, 5.8) + box(29.7, 10.6, 5.7, 5.8),
    style: { width: 540, fontSize: 96 },
  },
  Select: {
    mouth: line("M30.8 12.7l1.6 1.6 1.6-1.6", 0.9),
  },
  Separator: {
    eyes: both((x) => box(x - 0.2, 3.7, 0.4, 2.6)),
  },
  Skeleton: {
    eyes: both((x) => box(x - 1.4, 3.6, 2.8, 2.8, "#d4d4d4")),
    mouth: box(4, 10, 32, 7, "#404040"),
    style: { color: "#a1a1a1" },
  },
  "Skip Link": {
    eyes: both(
      (x) =>
        line(`M${x - 1.35} 3.6l1.4 1.4-1.4 1.4`) + box(x + 0.85, 3.6, 0.6, 2.8),
    ),
  },
  Slider: {
    mouth: box(20.5, 13.15, 13.8, 0.7) + dot(29, 13.5, 1.6),
  },
  Spinner: {
    eyes: line(
      "M4.625 3.92A1.25 1.25 0 1 1 2.92 4.375M10.08 5.625A1.25 1.25 0 1 1 9.625 3.92",
      0.6,
    ),
  },
  Switch: {
    eyes: both(
      (x) => box(x - 1.8, 4, 3.6, 2, ink, 1) + dot(x + 0.8, 5, 0.65, paper),
    ),
  },
  Table: {
    mouth: line("M20.2 10v7M25.5 10v7M30.8 10v7M20 12.33h16M20 14.67h16", 0.35),
  },
  Tabs: {
    mouth: box(18, 9.9, 18.1, 6.5),
  },
  Text: {
    eyes: path(
      "M3.75 4l-.4 1.1h.45v1H2.75v-.9L3.2 4ZM5.1 4l-.4 1.1h.45v1H4.1v-.9L4.55 4ZM9.25 6l.4-1.1H9.2v-1h1.05v.9L9.8 6ZM7.9 6l.4-1.1h-.45v-1H8.9v.9L8.45 6Z",
    ),
  },
  Textarea: {
    mouth:
      box(26.2, 11, 0.35, 5) + line("M35.6 14.3l-2.3 2.3M35.6 15.6l-1 1", 0.35),
  },
  Theme: {
    eyes:
      dot(4, 5, 0.75) +
      line(
        "M4 3.3v.65M4 6.05v.65M2.3 5h.65M5.05 5h.65M2.8 3.8l.46.46M4.74 5.74l.46.46M2.8 6.2l.46-.46M4.74 4.26l.46-.46",
        0.4,
      ) +
      path("M9.1 3.5A1.5 1.5 0 1 0 10.5 5.5 1.4 1.4 0 0 1 9.1 3.5Z"),
  },
  Toast: {
    background: "#e5e5e5",
    unit: 22,
    x: 280,
    y: 128,
  },
  Tooltip: {
    background: "#e5e5e5",
    unit: 22,
    x: 160,
    y: 40,
    mouth: path("M18.4 20.9h3.2L20 22.5Z") + button(16, 22.9),
  },
  Typeset: {
    eyes: both((x) =>
      path(
        `M${x - 0.1} 6.4V5.2h-.1a.9.9 0 0 1 0-1.8h1.7v.45h-.3V6.4h-.45V3.85h-.35V6.4Z`,
      ),
    ),
  },
};
