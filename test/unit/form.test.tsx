import { act, useState } from "react";
import { describe, expect, it } from "vitest";
import {
  Checkbox,
  Field,
  Fieldset,
  Input,
  Progress,
  SegmentedControl,
  SegmentedControlItem,
  Select,
} from "@/components";
import { mount, render } from "./helpers";

describe("Field", () => {
  it("lets the control's own id win over controlId", () => {
    const container = render(
      <Field label="Email" controlId="other">
        <Input id="email" />
      </Field>,
    );

    expect(container.querySelector("input")?.id).toBe("email");
    expect(container.querySelector("label")?.htmlFor).toBe("email");
  });

  it("uses controlId when the control has no id", () => {
    const container = render(
      <Field label="Email" controlId="email">
        <Input />
      </Field>,
    );

    expect(container.querySelector("input")?.id).toBe("email");
  });

  it("generates an id that the label points at", () => {
    const container = render(
      <Field label="Email">
        <Input />
      </Field>,
    );

    const id = container.querySelector("input")?.id;
    expect(id).toBeTruthy();
    expect(container.querySelector("label")?.htmlFor).toBe(id);
  });

  it("labels the input itself when it holds an icon", () => {
    const container = render(
      <Field label="Price" error="Enter a price.">
        <Input start="€" />
      </Field>,
    );

    const input = container.querySelector("input");
    expect(container.querySelector("label")?.htmlFor).toBe(input?.id);
    expect(input?.getAttribute("aria-invalid")).toBe("true");
  });

  it("describes the control by its description and error, after any existing ids", () => {
    const container = render(
      <Field
        label="Email"
        description="Work address"
        error="Required"
        controlId="email"
      >
        <Input aria-describedby="hint" />
      </Field>,
    );

    const input = container.querySelector("input")!;
    expect(input.getAttribute("aria-describedby")).toBe(
      "hint email-description email-error",
    );
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(container.querySelector("#email-error")?.textContent).toBe(
      "Required",
    );
  });

  it("marks the label required when the control is", () => {
    const label = render(
      <Field label="Email">
        <Input required />
      </Field>,
    ).querySelector("label")!;

    const asterisk = label.querySelector('[aria-hidden="true"]');
    expect(asterisk?.textContent).toBe("*");
  });
});

describe("Fieldset", () => {
  it("wires its error to the group", () => {
    const fieldset = render(
      <Fieldset id="plan" legend="Plan" error="Choose one">
        <input type="radio" name="plan" />
      </Fieldset>,
    ).querySelector("fieldset")!;

    expect(fieldset.getAttribute("aria-describedby")).toBe("plan-error");
    expect(fieldset.hasAttribute("aria-invalid")).toBe(false);
    expect(fieldset.querySelector("legend")?.textContent).toBe("Plan");
  });
});

describe("Input", () => {
  it("stays the same element when a button appears in it", async () => {
    function Filter() {
      const [filled, setFilled] = useState(false);
      return (
        <Input
          onClick={() => setFilled(true)}
          end={filled && <button>Clear</button>}
        />
      );
    }
    const { container, unmount } = await mount(<Filter />);
    const input = container.querySelector("input");
    await act(async () => input?.click());

    expect(container.querySelector("button")?.textContent).toBe("Clear");
    expect(container.querySelector("input")).toBe(input);
    await unmount();
  });
});

describe("Select", () => {
  it("draws a chevron only for a single select", () => {
    const single = render(
      <Select>
        <option>One</option>
      </Select>,
    );
    const multiple = render(
      <Select multiple>
        <option>One</option>
      </Select>,
    );

    expect(single.querySelector("svg")?.getAttribute("aria-hidden")).toBe(
      "true",
    );
    expect(multiple.querySelector("svg")).toBeNull();
  });
});

describe("Checkbox", () => {
  it("sets the indeterminate DOM property", async () => {
    const { container, unmount } = await mount(
      <Checkbox indeterminate aria-label="All" />,
    );

    expect(container.querySelector("input")?.indeterminate).toBe(true);
    await unmount();
  });
});

describe("Progress", () => {
  const read = (value: number, max?: number) => {
    const bar = render(<Progress value={value} max={max} />).querySelector(
      '[role="progressbar"]',
    ) as HTMLElement;
    return {
      now: bar.getAttribute("aria-valuenow"),
      max: bar.getAttribute("aria-valuemax"),
      width: (bar.firstElementChild as HTMLElement).style.inlineSize,
    };
  };

  it("fills in proportion to max", () => {
    expect(read(3, 8)).toEqual({ now: "3", max: "8", width: "37.5%" });
  });
  it("clamps values outside the range", () => {
    expect(read(150)).toEqual({ now: "100", max: "100", width: "100%" });
    expect(read(-5)).toEqual({ now: "0", max: "100", width: "0%" });
  });

  it("renders an empty bar for NaN or a range with no room", () => {
    expect(read(Number.NaN).width).toBe("0%");
    expect(read(5, 0)).toEqual({ now: "0", max: "0", width: "0%" });
    expect(read(5, -10)).toEqual({ now: "0", max: "0", width: "0%" });
  });
});

describe("SegmentedControlItem", () => {
  it("gives its props and ref to the radio and its class to the label", async () => {
    let radio: HTMLInputElement | null = null;
    const { container, unmount } = await mount(
      <SegmentedControl aria-label="View">
        <SegmentedControlItem
          ref={(element) => {
            radio = element;
          }}
          name="view"
          value="grid"
          aria-label="Grid view"
          className="custom"
          defaultChecked
        >
          Grid
        </SegmentedControlItem>
      </SegmentedControl>,
    );

    const input = container.querySelector("input");
    expect(radio).toBe(input);
    expect(input?.type).toBe("radio");
    expect(input?.name).toBe("view");
    expect(input?.value).toBe("grid");
    expect(input?.checked).toBe(true);
    expect(input?.getAttribute("aria-label")).toBe("Grid view");
    expect(input?.closest("label")?.classList.contains("custom")).toBe(true);
    expect(input?.classList.contains("custom")).toBe(false);
    await unmount();
  });
});
