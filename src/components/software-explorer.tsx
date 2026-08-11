"use client";

import {
  BrainCircuit20Regular,
  BranchFork20Regular,
  Code20Regular,
  Cube20Regular,
  DataUsage20Regular,
  DesktopPulse20Regular,
  Layer20Regular,
  ServerMultiple20Regular,
  VirtualNetwork20Regular,
} from "@fluentui/react-icons";
import { ArrowUpRight, BookOpen, GitFork, RotateCcw, Search, X } from "lucide-react";
import { useEffect, useMemo, useState, type ElementType } from "react";
import { BrandIcon } from "./brand-icon";
import { difficultyLabels, ecosystemLabels, softwareCategoryLabels, softwareTools, statusLabels } from "@/content";
import type { Difficulty, SoftwareCategory, SoftwareEcosystem, SoftwareStatus, SoftwareTool } from "@/content";

const timelineCategories: Array<{
  id: SoftwareCategory;
  index: string;
  eyebrow: string;
  description: string;
  icon: ElementType;
}> = [
  { id: "environment", index: "01", eyebrow: "WORKSPACE", description: "把机器差异收束成可复现的运行边界。", icon: Cube20Regular },
  { id: "compiler-build", index: "02", eyebrow: "SOURCE → BINARY", description: "把源码、依赖与目标硬件连接成可执行产物。", icon: Code20Regular },
  { id: "parallel", index: "03", eyebrow: "CORE → PROCESS", description: "建立共享内存与分布式内存的并行表达。", icon: BranchFork20Regular },
  { id: "gpu", index: "04", eyebrow: "HOST → ACCELERATOR", description: "进入异构编译、设备内存与 Kernel 世界。", icon: DesktopPulse20Regular },
  { id: "communication", index: "05", eyebrow: "PROCESS → FABRIC", description: "让跨设备、跨节点的数据交换可扩展。", icon: VirtualNetwork20Regular },
  { id: "framework", index: "06", eyebrow: "TENSOR → MODEL", description: "用自动微分、图与张量抽象组织 AI 工作负载。", icon: BrainCircuit20Regular },
  { id: "operator-inference", index: "07", eyebrow: "GRAPH → KERNEL", description: "把模型转换为高效算子、执行引擎与服务。", icon: Layer20Regular },
  { id: "scheduler", index: "08", eyebrow: "JOB → CLUSTER", description: "在共享集群上放置、编排并治理工作负载。", icon: ServerMultiple20Regular },
  { id: "observability", index: "09", eyebrow: "EVENT → EVIDENCE", description: "用指标、Trace 与硬件计数器解释性能。", icon: DataUsage20Regular },
];

export function SoftwareExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SoftwareCategory | "all">("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [ecosystem, setEcosystem] = useState<SoftwareEcosystem | "all">("all");
  const [status, setStatus] = useState<SoftwareStatus | "all">("all");
  const [selected, setSelected] = useState<SoftwareTool | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const slug = new URLSearchParams(window.location.search).get("tool");
      if (slug) setSelected(softwareTools.find((item) => item.slug === slug) ?? null);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  const visible = useMemo(() => softwareTools.filter((tool) => {
    const needle = query.trim().toLowerCase();
    return (!needle || `${tool.name} ${tool.summary} ${tool.useCase}`.toLowerCase().includes(needle))
      && (category === "all" || tool.category === category)
      && (difficulty === "all" || tool.difficulty === difficulty)
      && (ecosystem === "all" || tool.ecosystems.includes(ecosystem))
      && (status === "all" || tool.status === status);
  }), [query, category, difficulty, ecosystem, status]);

  const grouped = useMemo(() => timelineCategories.map((section) => ({
    ...section,
    tools: visible.filter((tool) => tool.category === section.id),
  })).filter((section) => section.tools.length > 0), [visible]);

  const clearFilters = () => {
    setQuery(""); setCategory("all"); setDifficulty("all"); setEcosystem("all"); setStatus("all");
  };

  const hasFilters = Boolean(query || category !== "all" || difficulty !== "all" || ecosystem !== "all" || status !== "all");

  return (
    <div className="software-explorer">
      <div className="stack-toolbar">
        <label className="map-search"><Search size={16}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索软件或用途…" aria-label="搜索软件" /></label>
        <div className="select-row">
          <label>类别<select value={category} onChange={(event) => setCategory(event.target.value as SoftwareCategory | "all")}><option value="all">全部类别</option>{Object.entries(softwareCategoryLabels).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <label>难度<select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty | "all")}><option value="all">全部难度</option>{Object.entries(difficultyLabels).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <label>生态<select value={ecosystem} onChange={(event) => setEcosystem(event.target.value as SoftwareEcosystem | "all")}><option value="all">全部生态</option>{Object.entries(ecosystemLabels).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <label>状态<select value={status} onChange={(event) => setStatus(event.target.value as SoftwareStatus | "all")}><option value="all">全部状态</option>{Object.entries(statusLabels).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
        </div>
        <div className="result-count" aria-live="polite"><span>{visible.length}</span> / {softwareTools.length} tools</div>
        {hasFilters ? <button className="filter-reset" type="button" onClick={clearFilters}><RotateCcw size={14}/>重置</button> : null}
      </div>

      <div className="timeline-intro">
        <div><span>STACK TIMELINE</span><strong>从开发环境到集群运行</strong></div>
        <p>纵轴表示软件在工程链路中的位置，而不是发布时间。沿轴向下阅读，可以看到代码如何逐层进入硬件、通信、推理与集群运营。</p>
      </div>

      {grouped.length ? (
        <div className="software-timeline">
          {grouped.map((section) => {
            const CategoryIcon = section.icon;
            return (
              <section className="timeline-section" key={section.id} aria-labelledby={`software-category-${section.id}`}>
                <div className="timeline-rail" aria-hidden="true"><span>{section.index}</span><i><CategoryIcon /></i></div>
                <div className="timeline-content">
                  <header className="timeline-heading">
                    <div><span>{section.eyebrow}</span><h2 id={`software-category-${section.id}`}>{softwareCategoryLabels[section.id]}</h2></div>
                    <p>{section.description}</p><strong>{section.tools.length} TOOLS</strong>
                  </header>
                  <div className="timeline-grid">
                    {section.tools.map((tool) => (
                      <button className="software-card" key={tool.slug} type="button" onClick={() => setSelected(tool)}>
                        <div className="software-card-head">
                          <div className="software-logo"><BrandIcon slug={tool.iconSlug} name={tool.name} color={tool.brandColor}/></div>
                          <div><span>{section.eyebrow}</span><h3>{tool.name}</h3></div>
                          <i className={`status status-${tool.status}`}>{statusLabels[tool.status]}</i>
                        </div>
                        <p>{tool.summary}</p><strong>{tool.useCase}</strong>
                        <div className="software-tags"><span>{difficultyLabels[tool.difficulty]}</span>{tool.ecosystems.slice(0, 2).map((item) => <span key={item}>{ecosystemLabels[item]}</span>)}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      ) : <div className="empty-state software-empty">没有符合当前筛选条件的软件。<button type="button" onClick={clearFilters}>清除筛选</button></div>}

      {selected ? (
        <div className="detail-backdrop" role="presentation" onMouseDown={() => setSelected(null)}>
          <aside className="topic-detail software-detail" role="dialog" aria-modal="true" aria-label={`${selected.name} 详情`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="detail-close icon-button" type="button" onClick={() => setSelected(null)} aria-label="关闭详情"><X size={18}/></button>
            <div className="software-detail-title"><div className="software-logo large"><BrandIcon slug={selected.iconSlug} name={selected.name} color={selected.brandColor}/></div><div><p className="eyebrow">{softwareCategoryLabels[selected.category]}</p><h2>{selected.name}</h2></div></div>
            <p className="detail-lede">{selected.summary}</p><section><h3>适用场景</h3><p>{selected.useCase}</p></section>
            <section className="detail-specs"><div><span>学习难度</span><strong>{difficultyLabels[selected.difficulty]}</strong></div><div><span>维护状态</span><strong>{statusLabels[selected.status]}</strong></div></section>
            <section><h3>技术生态</h3><div className="tag-list">{selected.ecosystems.map((item) => <span key={item}>{ecosystemLabels[item]}</span>)}</div></section>
            <section><h3>官方入口</h3><div className="resource-list"><a href={selected.website} target="_blank" rel="noreferrer"><BookOpen size={16}/><div><strong>官方网站</strong><small>{selected.website}</small></div><ArrowUpRight size={15}/></a><a href={selected.docs} target="_blank" rel="noreferrer"><BookOpen size={16}/><div><strong>官方文档</strong><small>{selected.docs}</small></div><ArrowUpRight size={15}/></a>{selected.github ? <a href={selected.github} target="_blank" rel="noreferrer"><GitFork size={16}/><div><strong>源代码仓库</strong><small>{selected.github}</small></div><ArrowUpRight size={15}/></a> : null}</div></section>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
