"use client";

import type { SubmitEvent } from "react";
import {
  Button,
  Dialog,
  Field,
  Fieldset,
  Heading,
  Input,
  Select,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  toast,
} from "antlitz";

export default function Settings() {
  function save(event: SubmitEvent) {
    event.preventDefault();
    toast("Changes saved");
  }

  return (
    <main
      id="main"
      className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-6 sm:py-10"
    >
      <Heading as="h1" size="lg">
        Settings
      </Heading>

      <Tabs defaultValue="profile">
        <TabsList aria-label="Settings">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <form
            className="flex flex-col items-start gap-6 pt-2"
            onSubmit={save}
          >
            <Field label="Name" className="w-full">
              <Input
                name="name"
                autoComplete="name"
                required
                defaultValue="Ada Lovelace"
              />
            </Field>
            <Field
              label="Email"
              description="Receipts and sign-in links go here."
              className="w-full"
            >
              <Input
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue="ada@example.com"
              />
            </Field>
            <Field label="Timezone" className="w-full">
              <Select name="timezone" defaultValue="Europe/London">
                <option>Europe/London</option>
                <option>Europe/Berlin</option>
                <option>Asia/Tokyo</option>
              </Select>
            </Field>
            <Button type="submit">Save changes</Button>
          </form>
        </TabsContent>

        <TabsContent value="notifications">
          <form
            className="flex flex-col items-start gap-6 pt-2"
            onSubmit={save}
          >
            <Fieldset legend="Email me about">
              <Field
                orientation="horizontal"
                label="Comments"
                description="When someone replies to a post of yours."
              >
                <Switch name="comments" defaultChecked />
              </Field>
              <Field
                orientation="horizontal"
                label="Weekly summary"
                description="Visits and new readers, every Monday."
              >
                <Switch name="summary" defaultChecked />
              </Field>
              <Field
                orientation="horizontal"
                label="Product news"
                description="New features, about once a month."
              >
                <Switch name="news" />
              </Field>
            </Fieldset>
            <Button type="submit">Save changes</Button>
          </form>
        </TabsContent>

        <TabsContent value="account">
          <div className="flex flex-col items-start gap-6 pt-2">
            <div className="flex flex-col gap-1">
              <Heading as="h2" size="xs">
                Delete account
              </Heading>
              <Text size="sm" tone="muted">
                Your posts and comments are removed for good.
              </Text>
            </div>
            <Button
              variant="danger"
              command="show-modal"
              commandFor="delete-account"
            >
              Delete account
            </Button>
            <Dialog
              id="delete-account"
              role="alertdialog"
              title="Delete your account?"
              description="Your 24 posts and all their comments are removed for good. This cannot be undone."
              actions={
                <>
                  <Button
                    variant="outline"
                    command="close"
                    commandFor="delete-account"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    command="close"
                    commandFor="delete-account"
                    onClick={() => toast("Account deleted")}
                  >
                    Delete account
                  </Button>
                </>
              }
            />
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}
