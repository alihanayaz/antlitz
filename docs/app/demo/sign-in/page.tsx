"use client";

import { useActionState } from "react";
import {
  Alert,
  Button,
  Card,
  Field,
  Heading,
  Input,
  Link,
  Text,
} from "antlitz";

type State = { email: string; error?: string };

async function signIn(_state: State, form: FormData): Promise<State> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return {
    email: String(form.get("email")),
    error: "The email or the password is wrong.",
  };
}

export default function SignIn() {
  const [state, action, isPending] = useActionState(signIn, { email: "" });

  return (
    <main
      id="main"
      className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 py-6"
    >
      <Card className="w-full max-w-sm gap-6">
        <div className="flex flex-col gap-1">
          <Heading as="h1" size="sm">
            Sign in
          </Heading>
          <Text size="sm" tone="muted">
            Welcome back.
          </Text>
        </div>

        {state.error && !isPending && (
          <Alert live="assertive" variant="danger" size="sm">
            {state.error}
          </Alert>
        )}

        <form action={action} className="flex flex-col gap-6">
          <Field label="Email">
            <Input
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue={state.email}
            />
          </Field>
          <Field label="Password">
            <Input
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </Field>
          <Button type="submit" loading={isPending}>
            Sign in
          </Button>
        </form>

        <Link href="#" className="self-center text-sm">
          Forgot your password?
        </Link>
      </Card>

      <Text size="sm" tone="muted">
        No account yet? <Link href="#">Create one</Link>
      </Text>
    </main>
  );
}
