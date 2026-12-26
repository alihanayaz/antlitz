"use client";

import { useRef, useState, type SubmitEvent } from "react";
import {
  Avatar,
  Badge,
  Button,
  Dialog,
  Field,
  Heading,
  Icon,
  Input,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  Select,
  Table,
  Text,
  toast,
} from "antlitz";

type Member = { name: string; email: string; role: string };

const people: Member[] = [
  { name: "Ada Lovelace", email: "ada@example.com", role: "Owner" },
  { name: "Grace Hopper", email: "grace@example.com", role: "Editor" },
  { name: "Alan Turing", email: "alan@example.com", role: "Editor" },
  { name: "Katherine Johnson", email: "katherine@example.com", role: "Viewer" },
];

export default function Team() {
  const [members, setMembers] = useState(people);
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const found = members.filter(({ name, email }) =>
    `${name} ${email}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function clearSearch() {
    setQuery("");
    search.current?.focus();
  }

  function invite(event: SubmitEvent<HTMLFormElement>) {
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const member = { name: "Invited", email, role: String(form.get("role")) };
    setMembers((current) => [...current, member]);
    event.currentTarget.reset();
    toast(`Invite sent to ${email}`);
  }

  async function copyEmail({ email }: Member) {
    await navigator.clipboard.writeText(email);
    toast("Email copied");
  }

  function remove(member: Member) {
    setMembers((current) => current.filter((other) => other !== member));
    const id = toast({
      title: `${member.name} removed`,
      action: (
        <Button
          variant="outline"
          size="xs"
          onClick={() => {
            setMembers((current) => [...current, member]);
            toast.dismiss(id);
          }}
        >
          Undo
        </Button>
      ),
    });
  }

  return (
    <main
      id="main"
      className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-6 sm:py-10"
    >
      <div className="flex items-center justify-between gap-4">
        <Heading as="h1" size="lg">
          Team
        </Heading>
        <Button command="show-modal" commandFor="invite">
          Invite
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        <Input
          ref={search}
          type="search"
          aria-label="Search people"
          placeholder="Search"
          start={
            <Icon size={16}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </Icon>
          }
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Text role="status" size="sm" tone="subtle">
          {found.length} of {members.length} people
        </Text>

        {found.length > 0 ? (
          <Table variant="flush" size="lg">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {found.map((member) => (
                <tr key={member.email}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar radius="full" alt="" className="max-sm:hidden">
                        {member.name[0]}
                      </Avatar>
                      <div>
                        <Text size="sm" weight="medium">
                          {member.name}
                        </Text>
                        <Text size="sm" tone="muted">
                          {member.email}
                        </Text>
                      </div>
                    </div>
                  </td>
                  <td>
                    <Badge variant="soft">{member.role}</Badge>
                  </td>
                  <td className="text-end">
                    <Menu>
                      <MenuTrigger
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Actions for ${member.email}`}
                      >
                        <Icon size={16}>
                          <circle cx="5" cy="12" r="1" />
                          <circle cx="12" cy="12" r="1" />
                          <circle cx="19" cy="12" r="1" />
                        </Icon>
                      </MenuTrigger>
                      <MenuContent align="end">
                        <MenuItem onClick={() => copyEmail(member)}>
                          Copy email
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem
                          variant="danger"
                          onClick={() => remove(member)}
                        >
                          Remove
                        </MenuItem>
                      </MenuContent>
                    </Menu>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <div className="flex flex-col items-center gap-3 border border-border px-4 py-12 text-center">
            <Text>No one matches “{query}”.</Text>
            <Button variant="outline" size="sm" onClick={clearSearch}>
              Clear search
            </Button>
          </div>
        )}
      </div>

      <Dialog
        id="invite"
        title="Invite someone"
        description="They get an email with a link to join."
        actions={
          <>
            <Button variant="outline" command="close" commandFor="invite">
              Cancel
            </Button>
            <Button type="submit" form="invite-form">
              Send invite
            </Button>
          </>
        }
      >
        <form
          id="invite-form"
          method="dialog"
          className="flex flex-col gap-6"
          onSubmit={invite}
        >
          <Field label="Email">
            <Input name="email" type="email" autoComplete="off" required />
          </Field>
          <Field label="Role">
            <Select name="role" defaultValue="Editor">
              <option>Editor</option>
              <option>Viewer</option>
            </Select>
          </Field>
        </form>
      </Dialog>
    </main>
  );
}
