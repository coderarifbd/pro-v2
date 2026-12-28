import { Plus } from "lucide-react";
import { homeContent } from "@/content/home";

export function HomeFaq() {
  const { faq } = homeContent.sections;

  return (
    <section
      aria-labelledby="home-faq-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      <h2 id="home-faq-heading" className="lg:col-span-4 text-h2 text-ink">
        {faq.heading}
      </h2>

      <div className="lg:col-span-8 flex flex-col gap-3">
        {faq.items.map((item) => (
          <details key={item.question} className="group bg-tile rounded-[28px]">
            <summary className="flex items-center justify-between gap-6 p-6 sm:px-8 rounded-[28px] cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[20px] sm:text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink hover:text-green interactive-color">
              <span>{item.question}</span>
              <Plus
                className="w-6 h-6 shrink-0 text-green group-open:rotate-45 transition-transform motion-reduce:transition-none"
                aria-hidden="true"
              />
            </summary>
            <p className="text-body text-muted px-6 pb-6 sm:px-8 sm:pb-8 max-w-[680px]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
