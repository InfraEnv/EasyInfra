import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";

function Callout({ title = "说明", children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="article-callout">
      <span>{title}</span>
      <div>{children}</div>
    </aside>
  );
}

function Command({ value, children }: { value?: string; children?: ReactNode }) {
  return <pre className="curriculum-command"><code>{value ?? children}</code></pre>;
}

function LabStep({ title, children }: { title?: string; children: ReactNode }) {
  return <section className="curriculum-lab-step">{title ? <h3>{title}</h3> : null}{children}</section>;
}

function Observation({ title = "观察", children }: { title?: string; children: ReactNode }) {
  return <aside className="curriculum-observation"><strong>{title}</strong><div>{children}</div></aside>;
}

function FaultAction({ title = "故障操作", children }: { title?: string; children: ReactNode }) {
  return <aside className="curriculum-fault"><strong>{title}</strong><div>{children}</div></aside>;
}

function Quiz({ question, children }: { question?: string; children?: ReactNode }) {
  return <details className="curriculum-quiz"><summary>{question ?? "检查你的判断"}</summary>{children}</details>;
}

const components: MDXComponents = {
  Callout,
  Command,
  LabStep,
  Observation,
  FaultAction,
  Quiz,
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
