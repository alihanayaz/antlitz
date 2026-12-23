import { Hero } from "@/components/hero";
import SiteLayout from "./(site)/layout";
import Introduction from "./introduction.mdx";

export default function Home() {
  return (
    <>
      <Hero />
      <SiteLayout>
        <Introduction />
      </SiteLayout>
    </>
  );
}
