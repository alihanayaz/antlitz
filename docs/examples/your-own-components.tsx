import {
  Badge,
  Button,
  Input,
  Table,
  cn,
  type ButtonProps,
  type InputProps,
} from "antlitz";

function AppInput(props: InputProps) {
  return <Input variant="soft" {...props} />;
}

type AppButtonProps = Omit<ButtonProps, "variant"> & {
  variant?: ButtonProps["variant"] | "pro";
};

function AppButton({ variant, className, ...props }: AppButtonProps) {
  const isPro = variant === "pro";

  return (
    <Button
      variant={isPro ? "soft" : variant}
      className={cn(
        isPro && "bg-pro-soft text-pro-soft-foreground hover:bg-pro-soft/80",
        className,
      )}
      {...props}
    />
  );
}

export function WithClass() {
  return <Badge className="tracking-wide uppercase">New</Badge>;
}

export function AnotherDefault() {
  return (
    <>
      <AppInput aria-label="Name" placeholder="Name" />
      <AppInput aria-label="City" placeholder="City" variant="outline" />
    </>
  );
}

export function NewVariant() {
  return (
    <>
      <AppButton variant="pro">Upgrade</AppButton>
      <AppButton variant="outline">Not now</AppButton>
    </>
  );
}

export function InnerPart() {
  return (
    <Table className="[&_th]:text-xs [&_th]:text-foreground-subtle [&_th]:uppercase">
      <thead>
        <tr>
          <th>Plan</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Personal</td>
          <td>Free</td>
        </tr>
        <tr>
          <td>Pro</td>
          <td>€8 a month</td>
        </tr>
      </tbody>
    </Table>
  );
}
