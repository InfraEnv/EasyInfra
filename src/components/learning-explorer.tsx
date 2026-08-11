"use client";

import { ArrowUpRight, CheckCircle2, Clock3, Cpu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { directionLabels, learningTopics, stageLabels } from "@/content";
import type { Direction, LearningTopic, Stage } from "@/content";

type ViewMode = "stage" | "direction";

export function LearningExplorer() {
  const [mode, setMode] = useState<ViewMode>("stage");
  const [stage, setStage] = useState<Stage | "all">("all");
  const [direction, setDirection] = useState<Direction | "all">("all");
  const [selected, setSelected] = useState<LearningTopic | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const topic = params.get("topic");
      const requestedDirection = params.get("direction");
      if (topic) setSelected(learningTopics.find((item) => item.slug === topic) ?? null);
      if (requestedDirection && requestedDirection in directionLabels) {
        setMode("direction");
        setDirection(requestedDirection as Direction);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const visible = useMemo(() => learningTopics.filter((topic) => {
    if (mode === "stage") return stage === "all" || topic.stage === stage;
    return direction === "all" || topic.directions.includes(direction);
  }), [mode, stage, direction]);

  return (
    <div className="learning-explorer">
      <div className="filter-toolbar">
        <div className="segmented-control" aria-label="学习路径查看方式">
          <button className={mode === "stage" ? "active" : ""} onClick={() => setMode("stage")}>按阶段</button>
          <button className={mode === "direction" ? "active" : ""} onClick={() => setMode("direction")}>按方向</button>
        </div>
        <div className="filter-pills">
          <button className={(mode === "stage" ? stage : direction) === "all" ? "active" : ""} onClick={() => mode === "stage" ? setStage("all") : setDirection("all")}>全部 {learningTopics.length}</button>
          {mode === "stage" ? Object.entries(stageLabels).map(([key, value]) => <button key={key} className={stage === key ? "active" : ""} onClick={() => setStage(key as Stage)}>{value.zh}</button>) : Object.entries(directionLabels).map(([key, value]) => <button key={key} className={direction === key ? "active" : ""} onClick={() => setDirection(key as Direction)}>{value}</button>)}
        </div>
      </div>

      <div className="topic-grid">
        {visible.map((topic, index) => (
          <button key={topic.id} className="topic-card" onClick={() => setSelected(topic)}>
            <div className="topic-card-top"><span>{String(index + 1).padStart(2, "0")}</span><span>{stageLabels[topic.stage].en}</span></div>
            <h2>{topic.title}</h2><p>{topic.summary}</p>
            <div className="topic-meta"><span><Clock3 size={13}/>{topic.duration}</span><span><Cpu size={13}/>{topic.hardware}</span></div>
            <div className="topic-directions">{topic.directions.slice(0, 3).map((item) => <span key={item}>{directionLabels[item]}</span>)}</div>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="detail-backdrop" role="presentation" onMouseDown={() => setSelected(null)}>
          <aside className="topic-detail" role="dialog" aria-modal="true" aria-label={`${selected.title} 详情`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="detail-close icon-button" onClick={() => setSelected(null)} aria-label="关闭详情"><X size={18}/></button>
            <p className="eyebrow">{stageLabels[selected.stage].en}</p><h2>{selected.title}</h2><p className="detail-lede">{selected.summary}</p>
            <section><h3>完成后你能够</h3><p className="outcome-line"><CheckCircle2 size={17}/>{selected.outcome}</p></section>
            <section className="detail-specs"><div><span>预计时间</span><strong>{selected.duration}</strong></div><div><span>环境要求</span><strong>{selected.hardware}</strong></div></section>
            <section><h3>前置主题</h3><div className="tag-list">{selected.prerequisiteIds.length ? selected.prerequisiteIds.map((id) => <span key={id}>{learningTopics.find((item) => item.id === id)?.title ?? id}</span>) : <span>无需前置主题</span>}</div></section>
            <section><h3>精选资源</h3><div className="resource-list">{selected.resources.map((item) => <a key={item.url} href={item.url} target="_blank" rel="noreferrer"><span>{item.type === "primary" ? "首选" : item.type === "official" ? "官方" : "补充"}</span><div><strong>{item.title}</strong><small>{item.note} · {item.language.toUpperCase()} · 验证于 {item.lastVerified}</small></div><ArrowUpRight size={16}/></a>)}</div></section>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
