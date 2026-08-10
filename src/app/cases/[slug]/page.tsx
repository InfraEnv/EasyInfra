import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Clock3, Cpu, TerminalSquare } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { caseStudies, caseStudyMap, difficultyLabels } from "@/content";

const contentLoaders: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  "c-socket-echo": () => import("@/content/cases/c-socket-echo.mdx"),
  "openmp-parallel-reduction": () => import("@/content/cases/openmp-parallel-reduction.mdx"),
  "mpi-first-message": () => import("@/content/cases/mpi-first-message.mdx"),
  "cuda-vector-add": () => import("@/content/cases/cuda-vector-add.mdx"),
  "ring-allreduce-simulator": () => import("@/content/cases/ring-allreduce-simulator.mdx"),
};

export const dynamicParams = false;
export function generateStaticParams() { return caseStudies.map((item) => ({ slug: item.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const item = caseStudyMap.get(slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const item = caseStudyMap.get(slug); const loader = contentLoaders[slug];
  if (!item || !loader) notFound();
  const { default: Content } = await loader();
  const index = caseStudies.findIndex((entry) => entry.slug === slug);
  const previous = caseStudies[index - 1]; const next = caseStudies[index + 1];

  return (
    <main id="main-content" className="case-page">
      <header className="case-hero"><Breadcrumb items={[{ label: "案例", href: "/cases/" }, { label: item.title }]}/><p className="eyebrow">CASE {String(index + 1).padStart(2, "0")} · {item.category.toUpperCase()}</p><h1>{item.title}</h1><p className="case-english">{item.englishTitle}</p><p className="case-summary">{item.summary}</p><div className="case-spec-bar"><span><Clock3 size={15}/>{item.duration}</span><span><TerminalSquare size={15}/>{item.environment}</span><span><Cpu size={15}/>{item.hardware}</span><span>{difficultyLabels[item.difficulty]}</span></div></header>
      <div className="case-layout">
        <aside className="case-sidebar"><p className="eyebrow">LEARNING OUTPUT</p>{item.outcomes.map((outcome, idx) => <div key={outcome}><span>{String(idx + 1).padStart(2, "0")}</span>{outcome}</div>)}<p className="case-note">教程命令默认在隔离的学习环境中运行。理解每一步后，再迁移到共享或生产系统。</p></aside>
        <article className="case-article"><Content /></article>
      </div>
      <nav className="case-pagination" aria-label="案例翻页">{previous ? <Link href={`/cases/${previous.slug}/`}><ArrowLeft size={17}/><span>上一个案例<small>{previous.title}</small></span></Link> : <span/>}{next ? <Link href={`/cases/${next.slug}/`}><span>下一个案例<small>{next.title}</small></span><ArrowRight size={17}/></Link> : <Link href="/cases/"><span>回到案例列表<small>查看全部五个案例</small></span><ArrowRight size={17}/></Link>}</nav>
    </main>
  );
}

