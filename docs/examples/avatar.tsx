import { Avatar, Button, Icon } from "antlitz";
import { RADII } from "./shared";

const PHOTO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%23f59e0b'/%3E%3Cstop offset='1' stop-color='%23be123c'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' fill='url(%23g)'/%3E%3Ccircle cx='32' cy='26' r='12' fill='%23fff' fill-opacity='.85'/%3E%3Cpath d='M10 64a22 22 0 0 1 44 0' fill='%23fff' fill-opacity='.85'/%3E%3C/svg%3E";

const VARIANTS = ["soft", "outline", "solid"] as const;
const SIZES = ["sm", "md", "lg"] as const;

export function Basic() {
  return (
    <Avatar src={PHOTO} alt="Ada Lovelace">
      AL
    </Avatar>
  );
}

export function Fallback() {
  return (
    <>
      <Avatar alt="Ada Lovelace">AL</Avatar>
      <Avatar src="/does-not-exist.png" alt="Grace Hopper">
        GH
      </Avatar>
      <Avatar alt="Unknown user" />
    </>
  );
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Avatar key={variant} variant={variant} alt={variant}>
      AL
    </Avatar>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Avatar key={size} size={size} src={PHOTO} alt={size}>
      AL
    </Avatar>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Avatar key={radius} radius={radius} src={PHOTO} alt={radius}>
      AL
    </Avatar>
  ));
}

export function Toolbar() {
  return (
    <div className="flex items-center gap-2">
      <Button size="icon" variant="outline" aria-label="Notifications">
        <Icon size={16}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </Icon>
      </Button>
      <Avatar src={PHOTO} alt="Ada Lovelace">
        AL
      </Avatar>
    </div>
  );
}

export function Group() {
  return (
    <div className="flex -space-x-2">
      <Avatar
        radius="full"
        src={PHOTO}
        alt="Ada Lovelace"
        className="ring-background ring-2"
      >
        AL
      </Avatar>
      <Avatar
        radius="full"
        alt="Grace Hopper"
        className="ring-background ring-2"
      >
        GH
      </Avatar>
      <Avatar
        radius="full"
        variant="solid"
        alt="Three more"
        className="ring-background ring-2"
      >
        +3
      </Avatar>
    </div>
  );
}
