import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { slugifyHeading } from "@/lib/blog-utils";
import { CodeBlock } from "@/components/mdx/CodeBlock";
import { Callout } from "@/components/mdx/Callout";

function getTextFromChildren(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(getTextFromChildren).join("");
  }
  if (children && typeof children === "object" && "props" in children) {
    const props = (children as { props?: { children?: ReactNode } }).props;
    return getTextFromChildren(props?.children);
  }
  return "";
}

const mdxComponents = {
  h2: ({ children, ...props }: ComponentPropsWithoutRef<"h2">) => {
    const id = slugifyHeading(getTextFromChildren(children));
    return (
      <h2
        id={id}
        className="scroll-mt-[110px] mt-10 mb-4 text-[28px] sm:text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-ink"
        {...props}
      >
        {children}
      </h2>
    );
  },
  h3: ({ children, ...props }: ComponentPropsWithoutRef<"h3">) => {
    const id = slugifyHeading(getTextFromChildren(children));
    return (
      <h3
        id={id}
        className="scroll-mt-[110px] mt-8 mb-3 text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink"
        {...props}
      >
        {children}
      </h3>
    );
  },
  p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p className="my-4 text-body text-ink leading-[1.65]" {...props}>
      {children}
    </p>
  ),
  ul: ({ children, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="my-4 pl-6 list-disc space-y-2 text-body text-ink leading-[1.65]"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="my-4 pl-6 list-decimal space-y-2 text-body text-ink leading-[1.65]"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className="pl-1" {...props}>
      {children}
    </li>
  ),
  a: ({ children, href, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-green underline underline-offset-4 hover:text-ink interactive-color"
        {...props}
      >
        {children}
      </a>
    );
  },
  blockquote: ({
    children,
    ...props
  }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 rounded-[20px] bg-page p-6 text-intro text-ink"
      {...props}
    >
      {children}
    </blockquote>
  ),
  code: ({ children, ...props }: ComponentPropsWithoutRef<"code">) => (
    <code
      className="px-1.5 py-0.5 rounded-[8px] bg-page text-ink text-[0.9em] font-mono"
      {...props}
    >
      {children}
    </code>
  ),
  pre: ({ children }: ComponentPropsWithoutRef<"pre">) => (
    <CodeBlock>{children}</CodeBlock>
  ),
  Callout,
};

export function MdxContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={mdxComponents} />;
}
