"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  Dialog,
  Heading,
  Icon,
  Link,
  Nav,
  Table,
  Text,
  cn,
  toast,
} from "antlitz";

const start = [
  { id: 1046, customer: "Ada Lovelace", status: "Open", total: 120 },
  { id: 1045, customer: "Grace Hopper", status: "Paid", total: 80 },
  { id: 1044, customer: "Alan Turing", status: "Open", total: 340 },
  { id: 1043, customer: "Katherine Johnson", status: "Paid", total: 45 },
  { id: 1042, customer: "Edsger Dijkstra", status: "Open", total: 210 },
];

const columns = [
  { key: "id", label: "Order" },
  { key: "customer", label: "Customer" },
  { key: "status", label: "Status" },
  { key: "total", label: "Total" },
] as const;

const arrows = {
  none: "m8 9 4-4 4 4M8 15l4 4 4-4",
  ascending: "M12 19V5M6 11l6-6 6 6",
  descending: "M12 5v14M6 13l6 6 6-6",
};

type Column = (typeof columns)[number]["key"];

export default function Orders() {
  const [orders, setOrders] = useState(start);
  const [selected, setSelected] = useState<number[]>([]);
  const [sortKey, setSortKey] = useState<Column>("id");
  const [isAscending, setIsAscending] = useState(false);

  const sorted = [...orders].sort((a, b) => {
    const [x, y] = isAscending ? [a, b] : [b, a];
    return sortKey === "id" || sortKey === "total"
      ? x[sortKey] - y[sortKey]
      : x[sortKey].localeCompare(y[sortKey]);
  });

  function sortBy(key: Column) {
    setSortKey(key);
    setIsAscending(key === sortKey ? !isAscending : true);
  }

  function select(id: number) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((other) => other !== id)
        : [...current, id],
    );
  }

  function selectAll() {
    setSelected(
      selected.length === orders.length ? [] : orders.map(({ id }) => id),
    );
  }

  function markAsPaid() {
    setOrders((current) =>
      current.map((order) =>
        selected.includes(order.id) ? { ...order, status: "Paid" } : order,
      ),
    );
    toast("Marked as paid");
  }

  return (
    <div className="flex min-h-svh max-sm:flex-col">
      <header className="flex items-center gap-2 border-b border-border p-2 sm:hidden">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          command="show-modal"
          commandFor="menu"
        >
          <Icon size={16}>
            <path d="M4 7h16M4 12h16M4 17h16" />
          </Icon>
        </Button>
        <Text weight="medium">Acme</Text>
      </header>

      <aside className="sticky top-0 flex h-svh w-44 shrink-0 flex-col gap-4 overflow-y-auto border-e border-border p-6 max-sm:hidden">
        <Text weight="medium">Acme</Text>
        <Sections />
      </aside>

      <Dialog
        id="menu"
        title="Acme"
        size="sm"
        side="start"
        closedby="any"
        actions={
          <Button variant="outline" command="close" commandFor="menu">
            Close
          </Button>
        }
      >
        <Sections />
      </Dialog>

      <main
        id="main"
        className="flex min-w-0 flex-1 flex-col gap-6 px-4 py-6 sm:px-8"
      >
        <div className="flex items-center justify-between gap-4">
          <Heading as="h1" size="lg">
            Orders
          </Heading>
          <Button disabled={selected.length === 0} onClick={markAsPaid}>
            Mark as paid
          </Button>
        </div>

        <Text role="status" size="sm" tone="subtle">
          {selected.length} of {orders.length} selected
        </Text>

        <Table>
          <thead>
            <tr>
              <th className="w-0">
                <Checkbox
                  aria-label="Select all orders"
                  checked={selected.length === orders.length}
                  indeterminate={
                    selected.length > 0 && selected.length < orders.length
                  }
                  onChange={selectAll}
                />
              </th>
              {columns.map(({ key, label }) => {
                const direction = isAscending ? "ascending" : "descending";
                const sort = key === sortKey ? direction : "none";

                return (
                  <th
                    key={key}
                    aria-sort={sort}
                    className={cn(
                      key === "id" && "max-sm:hidden",
                      key === "total" && "text-end",
                    )}
                  >
                    <Button
                      variant="ghost"
                      size="xs"
                      className={cn(
                        "-mx-2.25",
                        key === "total" && "flex-row-reverse",
                      )}
                      onClick={() => sortBy(key)}
                    >
                      {label}
                      <Icon size={14}>
                        <path d={arrows[sort]} />
                      </Icon>
                    </Button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map(({ id, customer, status, total }) => (
              <tr
                key={id}
                className={cn(selected.includes(id) && "bg-muted-subtle")}
              >
                <td>
                  <Checkbox
                    aria-label={`Select order ${id}`}
                    checked={selected.includes(id)}
                    onChange={() => select(id)}
                  />
                </td>
                <td className="tabular-nums max-sm:hidden">{id}</td>
                <td>{customer}</td>
                <td>
                  <Badge variant="soft">{status}</Badge>
                </td>
                <td className="text-end tabular-nums">€{total}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </main>
    </div>
  );
}

function Sections() {
  return (
    <Nav aria-label="Main" orientation="vertical">
      {["Overview", "Orders", "Customers", "Settings"].map((section) => (
        <Link
          key={section}
          href="#"
          variant="plain"
          aria-current={section === "Orders" ? "page" : undefined}
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
        >
          {section}
        </Link>
      ))}
    </Nav>
  );
}
