"use client";

import { useState, useTransition, type SubmitEvent } from "react";
import {
  Button,
  Card,
  Field,
  Fieldset,
  Heading,
  Input,
  Radio,
  Select,
  Table,
  Text,
  toast,
} from "antlitz";

const items = [
  { name: "Notebook, A5", quantity: 2, price: 12 },
  { name: "Fountain pen", quantity: 1, price: 48 },
];

const methods = [
  { name: "Standard", time: "3 to 5 working days", price: 0 },
  { name: "Express", time: "The next working day", price: 9 },
];

const euro = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "EUR",
});

export default function Checkout() {
  const [method, setMethod] = useState(methods[0]);
  const [isPending, startTransition] = useTransition();
  const total = items.reduce(
    (sum, { quantity, price }) => sum + quantity * price,
    method.price,
  );

  function order(event: SubmitEvent) {
    event.preventDefault();
    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast("Here the payment page opens");
    });
  }

  return (
    <main
      id="main"
      className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6 sm:py-10"
    >
      <Heading as="h1" size="lg">
        Checkout
      </Heading>

      <form
        className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_20rem]"
        onSubmit={order}
      >
        <div className="flex flex-col gap-10">
          <section className="flex flex-col gap-6">
            <Heading size="xs">Contact</Heading>
            <Field label="Email" description="The receipt goes here.">
              <Input name="email" type="email" autoComplete="email" required />
            </Field>
          </section>

          <section className="flex flex-col gap-6">
            <Heading size="xs">Delivery</Heading>
            <Field label="Name">
              <Input name="name" autoComplete="shipping name" required />
            </Field>
            <Field label="Street and number">
              <Input
                name="street"
                autoComplete="shipping street-address"
                required
              />
            </Field>
            <div className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
              <Field label="Postcode">
                <Input
                  name="postcode"
                  autoComplete="shipping postal-code"
                  required
                />
              </Field>
              <Field label="City">
                <Input
                  name="city"
                  autoComplete="shipping address-level2"
                  required
                />
              </Field>
            </div>
            <Field label="Country">
              <Select
                name="country"
                autoComplete="shipping country-name"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Choose a country
                </option>
                <option>Austria</option>
                <option>France</option>
                <option>Germany</option>
                <option>Netherlands</option>
              </Select>
            </Field>
            <Fieldset legend="Speed">
              {methods.map((option) => (
                <Card
                  key={option.name}
                  asChild
                  interactive
                  size="sm"
                  className="flex-row items-center gap-4 has-checked:border-primary"
                >
                  <label>
                    <Radio
                      name="method"
                      value={option.name}
                      checked={option === method}
                      onChange={() => setMethod(option)}
                    />
                    <span className="flex flex-1 flex-col">
                      <Text as="span" size="sm" weight="medium">
                        {option.name}
                      </Text>
                      <Text as="span" size="sm" tone="muted">
                        {option.time}
                      </Text>
                    </span>
                    <Text as="span" size="sm" className="tabular-nums">
                      {option.price === 0 ? "Free" : euro.format(option.price)}
                    </Text>
                  </label>
                </Card>
              ))}
            </Fieldset>
          </section>
        </div>

        <Card className="gap-4 md:sticky md:top-10">
          <Heading size="xs">Your order</Heading>
          <Table variant="flush">
            <thead className="sr-only">
              <tr>
                <th>Item</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ name, quantity, price }) => (
                <tr key={name}>
                  <td>
                    {name}
                    <Text size="sm" tone="muted">
                      {quantity} × {euro.format(price)}
                    </Text>
                  </td>
                  <td className="text-end tabular-nums">
                    {euro.format(quantity * price)}
                  </td>
                </tr>
              ))}
              <tr>
                <td>{method.name} delivery</td>
                <td className="text-end tabular-nums">
                  {method.price === 0 ? "Free" : euro.format(method.price)}
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td className="text-end tabular-nums">{euro.format(total)}</td>
              </tr>
            </tfoot>
          </Table>
          <Button type="submit" loading={isPending}>
            Continue to payment
          </Button>
        </Card>
      </form>
    </main>
  );
}
