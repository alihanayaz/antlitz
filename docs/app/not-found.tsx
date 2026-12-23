import { Button } from "antlitz";
import { Link } from "antlitz/next";
import { Frame } from "@/components/frame";

export const metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <main id="main">
      <Frame title="Not found.">
        <Button asChild>
          <Link href="/" variant="plain">
            Home
          </Link>
        </Button>
      </Frame>
    </main>
  );
}
