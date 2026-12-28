import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-tile tile-lg space-y-6">
      <h1 className="text-h1 text-ink">This page doesn&apos;t exist.</h1>
      <p className="text-intro text-muted max-w-[600px]">
        The link may be out of date, or the page may have moved. You can head
        back to the home page or browse my recent work.
      </p>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button href="/" variant="primary" size="lg">
          Go to Home
        </Button>
        <Button href="/portfolio" variant="secondary" size="lg">
          See my work
        </Button>
      </div>
    </section>
  );
}
