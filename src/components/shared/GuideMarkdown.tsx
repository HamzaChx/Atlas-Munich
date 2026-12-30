// ============================================
// Atlas Munich – guide prose
//
// One place that decides how guide markdown becomes HTML: bold-led checklists
// turn into real lists, comparison rows stack
// on a phone, and links to our own pages keep the
// reader's language while official pages open in a new tab.
// ============================================

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { Link } from "@/i18n/navigation";
import { rehypeGuideTables } from "@/lib/rehype-guide-tables";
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
  tbody: ({ children }) => <tbody role="rowgroup">{children}</tbody>,
  tr: ({ children }) => <tr role="row">{children}</tr>,
  td: ({ children }) => <td role="cell">{children}</td>,
  blockquote: ({ children }) => <FromMoroccoNote>{children}</FromMoroccoNote>,
  table: ({ children }) => (
    <div className="guide-table" tabIndex={0}>
      <table role="table">{children}</table>
    </div>
  ),
};

export function GuideMarkdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("guide-prose", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeTermLists, rehypeGuideTables]}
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
