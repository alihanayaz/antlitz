"use client";

import { useState } from "react";
import {
  Accordion,
  Badge,
  Button,
  Card,
  Disclosure,
  Heading,
  Icon,
  Link,
  SegmentedControl,
  SegmentedControlItem,
  Text,
} from "antlitz";

const plans = [
  {
    name: "Personal",
    description: "For a site of your own.",
    monthly: 0,
    yearly: 0,
    features: ["1 site", "Unlimited posts", "Visits of the last 30 days"],
  },
  {
    name: "Pro",
    description: "For writing every week.",
    monthly: 12,
    yearly: 10,
    features: ["5 sites", "Your own domain", "Newsletter", "Visits of a year"],
    isPopular: true,
  },
  {
    name: "Team",
    description: "For writers and their editors.",
    monthly: 30,
    yearly: 25,
    features: ["Everything in Pro", "10 people", "Drafts to review together"],
  },
];

const questions = [
  {
    question: "Can I change my plan later?",
    answer: "Yes, at any time. You only pay the difference for that month.",
  },
  {
    question: "What happens to my posts when I cancel?",
    answer: "They stay online on the Personal plan, and you can export them.",
  },
  {
    question: "Is there a discount for schools?",
    answer: "Schools pay half. Write to us from your school's address.",
  },
];

type Period = "monthly" | "yearly";

function billing(price: number, period: Period) {
  if (price === 0) return "Free for good";
  return period === "yearly" ? `€${price * 12} once a year` : "Paid monthly";
}

export default function Pricing() {
  const [period, setPeriod] = useState<Period>("yearly");

  return (
    <main
      id="main"
      className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-6 sm:py-10"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <Heading as="h1" size="xl">
          Pricing
        </Heading>
        <Text size="lg" tone="muted">
          Start for free, and pay when your site grows.
        </Text>
        <SegmentedControl aria-label="Billing" className="mt-3">
          <SegmentedControlItem
            name="period"
            checked={period === "monthly"}
            onChange={() => setPeriod("monthly")}
          >
            Monthly
          </SegmentedControlItem>
          <SegmentedControlItem
            name="period"
            checked={period === "yearly"}
            onChange={() => setPeriod("yearly")}
          >
            Yearly
          </SegmentedControlItem>
        </SegmentedControl>
        <Text size="sm" tone="subtle">
          Two months are free when you pay yearly.
        </Text>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            variant={plan.isPopular ? "solid" : "outline"}
            className="gap-6"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <Heading size="xs">{plan.name}</Heading>
                {plan.isPopular && <Badge>Popular</Badge>}
              </div>
              <Text size="sm" tone="muted">
                {plan.description}
              </Text>
            </div>
            <div>
              <Text size="sm" tone="muted">
                <Text as="span" weight="semibold" className="text-4xl">
                  €{plan[period]}
                </Text>{" "}
                a month
              </Text>
              <Text size="sm" tone="muted">
                {billing(plan[period], period)}
              </Text>
            </div>
            <ul role="list" className="flex flex-1 flex-col gap-2">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm">
                  <Icon size={16} className="mt-0.5">
                    <path d="M20 6 9 17l-5-5" />
                  </Icon>
                  {feature}
                </li>
              ))}
            </ul>
            <Button asChild variant={plan.isPopular ? "solid" : "outline"}>
              <Link href="#" variant="plain">
                Choose {plan.name}
              </Link>
            </Button>
          </Card>
        ))}
      </div>

      <section className="mx-auto flex w-full max-w-2xl flex-col gap-2">
        <Heading>Questions</Heading>
        <Accordion variant="flush">
          {questions.map(({ question, answer }) => (
            <Disclosure key={question} summary={question}>
              <Text tone="muted">{answer}</Text>
            </Disclosure>
          ))}
        </Accordion>
      </section>
    </main>
  );
}
