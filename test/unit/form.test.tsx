import { act, useState } from "react";
import { describe, expect, it } from "vitest";
import {
  Checkbox,
  Combobox,
  Field,
  Fieldset,
  Input,
  SegmentedControl,
  SegmentedControlItem,
  Select,
} from "@/components";
import { mount, render } from "./helpers";

describe("Checkbox", () => {
  it("sets the indeterminate DOM property", async () => {
    const { container, unmount } = await mount(
      <Checkbox indeterminate aria-label="All" />,
    );

    expect(container.querySelector("input")?.indeterminate).toBe(true);
    await unmount();
  });

  it("keeps its dash when a click leaves the choice partial", async () => {
    function All() {
      const [count, setCount] = useState(1);
      return (
        <Checkbox
          indeterminate={count > 0}
          checked={false}
          onChange={() => setCount(count + 1)}
          aria-label="All"
        />
      );
    }
    const { container, unmount } = await mount(<All />);
    const box = container.querySelector("input")!;

    await act(async () => box.click());
    expect(box.indeterminate).toBe(true);
    await unmount();
  });
});

describe("Combobox", () => {
  it("sends every item of several, and is required until there is one", async () => {
    const cities = (value: string[]) => (
      <form>
        <Combobox
          name="city"
          items={["Berlin", "Oslo", "Rome"]}
          multiple
          value={value}
          required
          aria-label="Cities"
        />
      </form>
    );
    const { container, rerender, unmount } = await mount(cities([]));
    const form = container.querySelector("form")!;
    const input = container.querySelector<HTMLInputElement>(
      '[aria-label="Cities"]',
    )!;
    expect(input.required).toBe(true);
    expect(new FormData(form).getAll("city")).toEqual([]);

    await rerender(cities(["Oslo", "Berlin"]));
    expect(input.required).toBe(false);
    expect(new FormData(form).getAll("city")).toEqual(["Oslo", "Berlin"]);
    await unmount();
  });

  it("tells the form about a choice, and not about the typing", async () => {
    const changes: unknown[] = [];
    const { container, unmount } = await mount(
      <form
        onChange={({ currentTarget }) =>
          changes.push(new FormData(currentTarget).getAll("city"))
        }
      >
        <Combobox
          name="city"
          items={["Berlin", "Oslo", "Rome"]}
          multiple
          defaultValue={["Berlin", "Oslo"]}
          aria-label="Cities"
        />
      </form>,
    );
    const input = container.querySelector<HTMLInputElement>(
      '[aria-label="Cities"]',
    )!;

    await act(async () => {
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )!.set!.call(input, "ro");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(changes).toEqual([]);

    await act(async () => {
      container
        .querySelector<HTMLElement>('[aria-label="Remove Oslo"]')!
        .click();
      await new Promise((resolve) => setTimeout(resolve));
    });
    expect(changes).toEqual([["Berlin"]]);
    await unmount();
  });
});

describe("Field", () => {
  it("uses the control's own id", () => {
    const container = render(
      <Field label="Email">
        <Input id="email" />
      </Field>,
    );

    expect(container.querySelector("input")?.id).toBe("email");
    expect(container.querySelector("label")?.htmlFor).toBe("email");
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
      <Field label="Email" description="Work address" error="Required">
        <Input id="email" aria-describedby="hint" />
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

  it("names a group by its label, and leaves a name of its own", () => {
    const container = render(
      <>
        <Field label="Corners">
          <SegmentedControl id="corners" />
        </Field>
        <Field label="Email">
          <Input aria-label="Work email" />
        </Field>
      </>,
    );

    const labelId = container.querySelector("label")!.id;
    const group = container.querySelector("#corners")!;
    expect(group.getAttribute("aria-labelledby")).toBe(labelId);
    expect(
      container.querySelector("input")!.hasAttribute("aria-labelledby"),
    ).toBe(false);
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
