import type { Metadata } from "next";
import { ArrowRight, Clock3, Cpu, TerminalSquare } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { caseStudies, difficultyLabels } from "@/content";

export const metadata: Metadata = { title: "案例学习", description: "通过五个完整案例动手理解系统、并行、GPU 与集合通信。" };

export default function CasesPage() {
  return (
    <main id="main-content" className="page-shell">
      <PageHero index="05" eyebrow="CASE STUDIES" title="案例学习" description="不从 API 清单开始。每个案例先给出一个具体结果，再带你观察执行过程、复现错误、解释现象并决定下一步。" />
      <section className="case-index">
        {caseStudies.map((item, index) => (
          <Link href={`/cases/${item.slug}/`} key={item.slug} className="case-index-card">
            <div className="case-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="case-card-main"><p className="eyebrow">{item.category.toUpperCase()} · {difficultyLabels[item.difficulty]}</p><h2>{item.title}</h2><span>{item.englishTitle}</span><p>{item.summary}</p><div className="case-outcomes">{item.outcomes.map((outcome) => <span key={outcome}>{outcome}</span>)}</div></div>
            <div className="case-card-meta"><span><Clock3 size={14}/>{item.duration}</span><span><TerminalSquare size={14}/>{item.environment}</span><span><Cpu size={14}/>{item.hardware}</span></div>
            <ArrowRight className="case-arrow" size={20}/>
          </Link>
        ))}
      </section>
    </main>
  );
}

