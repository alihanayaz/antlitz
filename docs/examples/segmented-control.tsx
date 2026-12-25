import {
  Button,
  Icon,
  Input,
  SegmentedControl,
  SegmentedControlItem,
} from "antlitz";
import { RADII, SIZES } from "./shared";

export function Basic() {
  return (
    <SegmentedControl aria-label="View">
      <SegmentedControlItem name="view" value="list" defaultChecked>
        List
      </SegmentedControlItem>
      <SegmentedControlItem name="view" value="grid">
        Grid
      </SegmentedControlItem>
      <SegmentedControlItem name="view" value="board">
        Board
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

export function Sizes() {
  return SIZES.map((size) => (
    <SegmentedControl key={size} size={size} aria-label={`Period, ${size}`}>
      <SegmentedControlItem name={`period-${size}`} value="day" defaultChecked>
        Day
      </SegmentedControlItem>
      <SegmentedControlItem name={`period-${size}`} value="week">
        Week
      </SegmentedControlItem>
      <SegmentedControlItem name={`period-${size}`} value="month">
        Month
      </SegmentedControlItem>
    </SegmentedControl>
  ));
}

export function Toolbar() {
  return (
    <div className="flex items-center gap-2">
      <Input type="search" aria-label="Search files" placeholder="Search" />
      <SegmentedControl aria-label="Layout">
        <SegmentedControlItem name="layout" value="rows" defaultChecked>
          Rows
        </SegmentedControlItem>
        <SegmentedControlItem name="layout" value="tiles">
          Tiles
        </SegmentedControlItem>
      </SegmentedControl>
      <Button>Upload</Button>
    </div>
  );
}

export function Radius() {
  return RADII.map((radius) => (
    <SegmentedControl key={radius} radius={radius} aria-label={radius}>
      <SegmentedControlItem name={`radius-${radius}`} value="on" defaultChecked>
        On
      </SegmentedControlItem>
      <SegmentedControlItem name={`radius-${radius}`} value="off">
        Off
      </SegmentedControlItem>
    </SegmentedControl>
  ));
}

export function Disabled() {
  return (
    <SegmentedControl aria-label="Plan">
      <SegmentedControlItem name="plan" value="free" defaultChecked>
        Free
      </SegmentedControlItem>
      <SegmentedControlItem name="plan" value="pro">
        Pro
      </SegmentedControlItem>
      <SegmentedControlItem name="plan" value="team" disabled>
        Team
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

export function Icons() {
  return (
    <SegmentedControl aria-label="Text alignment">
      <SegmentedControlItem
        name="align"
        value="start"
        aria-label="Align start"
        defaultChecked
      >
        <Icon size={16}>
          <path d="M4 6h16M4 12h10M4 18h14" />
        </Icon>
      </SegmentedControlItem>
      <SegmentedControlItem name="align" value="center" aria-label="Center">
        <Icon size={16}>
          <path d="M4 6h16M7 12h10M5 18h14" />
        </Icon>
      </SegmentedControlItem>
      <SegmentedControlItem name="align" value="end" aria-label="Align end">
        <Icon size={16}>
          <path d="M4 6h16M10 12h10M6 18h14" />
        </Icon>
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
