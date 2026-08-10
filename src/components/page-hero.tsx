import type { ReactNode } from "react";
import { Breadcrumb } from "./breadcrumb";

export function PageHero({ index, eyebrow, title, description, children }: { index: string; eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <header className="page-hero">
      <Breadcrumb items={[{ label: title }]} />
      <div className="page-hero-grid"><span className="page-index">{index}</span><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p>{children}</div></div>
    </header>
  );
}

