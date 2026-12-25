import { Accordion, Disclosure, Text } from "antlitz";

const FAQ = [
  {
    question: "How long does shipping take?",
    answer: "Orders leave the warehouse within two working days.",
  },
  {
    question: "Can I return an item?",
    answer: "Anything unworn can go back within thirty days.",
  },
  {
    question: "Do you ship internationally?",
    answer: "We ship to the EU and the UK.",
  },
];

export function Basic() {
  return (
    <Accordion>
      <Disclosure summary="How long does shipping take?">
        <Text size="sm" tone="muted">
          Orders leave the warehouse within two working days.
        </Text>
      </Disclosure>
      <Disclosure summary="Can I return an item?">
        <Text size="sm" tone="muted">
          Anything unworn can go back within thirty days.
        </Text>
      </Disclosure>
    </Accordion>
  );
}

export function OneAtATime() {
  return (
    <Accordion>
      {FAQ.map(({ question, answer }) => (
        <Disclosure key={question} name="faq" summary={question}>
          <Text size="sm" tone="muted">
            {answer}
          </Text>
        </Disclosure>
      ))}
    </Accordion>
  );
}

export function Variants() {
  return (
    <>
      <Accordion>
        <Disclosure summary="Outline">The default.</Disclosure>
        <Disclosure summary="Outline">The default.</Disclosure>
      </Accordion>
      <Accordion variant="plain">
        <Disclosure summary="Plain">Only the lines between.</Disclosure>
        <Disclosure summary="Plain">Only the lines between.</Disclosure>
      </Accordion>
    </>
  );
}
