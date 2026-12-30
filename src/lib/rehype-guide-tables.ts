import type { Element, Root } from "hast";

function elements(node: Pick<Root, "children">, tag: string): Element[] {
  return node.children.filter(
    (child): child is Element => child.type === "element" && child.tagName === tag
  );
}

/** On phones each comparison row stacks vertically. Repeat the translated
 * column names visually while leaving the real table headers for readers
 * using assistive technology. */
export function rehypeGuideTables() {
  return (tree: Root) => {
    for (const table of elements(tree, "table")) {
      const head = elements(table, "thead")[0];
      const body = elements(table, "tbody")[0];
      if (!head || !body) continue;
      const headers = elements(head, "tr").flatMap((row) => elements(row, "th"));
      for (const row of elements(body, "tr")) {
        elements(row, "td").forEach((cell, index) => {
          const header = headers[index];
          if (!header) return;
          cell.children.unshift({
            type: "element",
            tagName: "span",
            properties: { className: ["guide-column"], ariaHidden: true },
            children: header.children,
          });
        });
      }
    }
  };
}
