import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";

function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="article-callout">
      <span>{title}</span>
      <div>{children}</div>
    </aside>
  );
}

const components: MDXComponents = {
  Callout,
  a: ({ href, children, ...props }) => {
    const external = href?.startsWith("http");
    return (
      <a href={href} {...props} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
        {children}
        {external ? <span className="sr-only">（在新窗口打开）</span> : null}
      </a>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}

