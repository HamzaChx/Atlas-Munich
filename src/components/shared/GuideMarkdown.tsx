// ============================================
// Atlas Munich – guide prose
//
// One place that decides how guide markdown becomes HTML: bold-led checklists
// turn into real lists, tables get their own scroll box so a wide one never
// pushes the page sideways on a phone, and links to our own pages keep the
// reader's language while official pages open in a new tab.
// ============================================

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { Link } from "@/i18n/navigation";
import { rehypeTermLists } from "@/lib/rehype-term-lists";
import { cn } from "@/lib/utils";
import { FromMoroccoNote } from "./FromMoroccoNote";

const components: Components = {
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a
        href={href}
        {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    ),
  blockquote: ({ children }) => <FromMoroccoNote>{children}</FromMoroccoNote>,
  table: ({ children }) => (
    <div className="guide-table" tabIndex={0}>
      <table>{children}</table>
    </div>
  ),
};

export function GuideMarkdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("guide-prose", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeTermLists]}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

/** Links and emphasis inside a single line of text, without a wrapping block. */
export function GuideInlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown components={{ ...components, p: ({ children }) => <>{children}</> }}>
      {children}
    </ReactMarkdown>
  );
}
