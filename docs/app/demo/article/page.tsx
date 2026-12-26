import {
  Accordion,
  Avatar,
  Breadcrumb,
  CodeBlock,
  CopyButton,
  Disclosure,
  Heading,
  Image,
  Link,
  Text,
} from "antlitz";

const css = `.page {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  column-gap: 1.5rem;
}`;

const questions = [
  {
    question: "Why twelve columns?",
    answer: "Twelve divides by two, three, four and six, so most layouts fit.",
  },
  {
    question: "Does a phone need a grid?",
    answer: "One column and a steady margin are a grid too.",
  },
];

export default function Article() {
  return (
    <main
      id="main"
      className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-6 sm:py-10"
    >
      <div className="flex flex-col gap-4">
        <Breadcrumb>
          <Link href="#" variant="plain">
            Writing
          </Link>
          <Link href="#" variant="plain">
            Typography
          </Link>
          Grids before pixels
        </Breadcrumb>
        <Heading as="h1" size="xl">
          Grids before pixels
        </Heading>
        <Text size="lg" tone="muted">
          What a printed page still teaches a browser.
        </Text>
        <div className="flex items-center gap-3">
          <Avatar radius="full" alt="">
            AL
          </Avatar>
          <div>
            <Text size="sm" weight="medium">
              Ada Lovelace
            </Text>
            <Text size="sm" tone="subtle">
              <time dateTime="2026-02-03">3 February 2026</time> · 4 min read
            </Text>
          </div>
        </div>
      </div>

      <Image
        src="/demo/grid.svg"
        alt="Twelve columns, with a headline across eight of them"
        width={1280}
        height={640}
        className="w-full"
      />

      <article className="typeset">
        <p>
          A grid is a decision that you make once. After that, every picture and
          every line of text already knows where it can go, and the page looks
          like one hand made it.
        </p>
        <h2>Start with the text</h2>
        <p>
          Set the body text first, at the size and the width in which it reads
          well. The columns follow from it:
        </p>
        <ul>
          <li>one line of text spans six to eight columns</li>
          <li>the space between two columns is one line high</li>
          <li>pictures end on a line of text, never between two</li>
        </ul>
        <h2>Then write it down</h2>
        <p>
          In a browser, the whole decision fits into <code>grid</code>:
        </p>
        <CodeBlock title="page.css" action={<CopyButton text={css} />}>
          <code>{css}</code>
        </CodeBlock>
        <blockquote>
          <p>
            A grid answers the small questions, so that you have time for the
            large ones.
          </p>
        </blockquote>
        <p>
          Break it when you have a reason. A reader only notices the exception
          because everything else keeps its place.
        </p>
      </article>

      <section className="flex flex-col gap-2">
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
