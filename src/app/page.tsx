import { ArrowRight, ArrowUpRight, BookOpen, Boxes, Braces, FlaskConical, GitFork, Network, Orbit, Route, Wrench } from "lucide-react";
import Link from "next/link";
import { SearchDialog } from "@/components/search-dialog";
import { TopologyPreview } from "@/components/topology-preview";
import { caseStudies, knowledgeNodes, learningTopics, softwareTools, stageLabels } from "@/content";
import type { Direction } from "@/content";
import { chapterMap, courses, labForLesson, labs, lessonMap } from "@/content/courseware";

const directions: Array<[Direction, string]> = [["parallel", "并行编程"], ["hpc", "HPC 基础"], ["gpu", "GPU 计算"], ["distributed-training", "分布式训练"], ["inference", "推理系统"], ["network-cluster", "网络与集群"]];
const featuredSoftware = ["CUDA", "MPI", "NCCL", "PyTorch", "Slurm", "vLLM", "Docker", "Triton"];

export default function Home() {
  const featuredCourse = courses[0];
  const featuredChapter = featuredCourse ? chapterMap.get(featuredCourse.chapterIds[0]) : undefined;
  const featuredLesson = featuredChapter ? lessonMap.get(featuredChapter.lessonIds[0]) : undefined;
  const featuredLab = featuredLesson ? labForLesson(featuredLesson) : undefined;
  return (
    <main id="main-content" className="home-shell">
      <section className="home-intro">
        <p className="eyebrow"><span className="status-dot" /> OPEN-SOURCE LEARNING SYSTEM · V0.1</p>
        <h1>把 AI Infra 与 HPC 学习，<br /><em>变成一条看得见、跑得通的路径。</em></h1>
        <p className="home-lede">结构化学习路径、交互式知识地图、软件生态图鉴与可执行案例。先建立系统直觉，再进入真实工程。</p>
        <div className="hero-actions"><Link className="primary-button" href="/learn/">开始学习 <ArrowRight size={16} /></Link><Link className="secondary-button" href="/map/">探索知识地图 <Network size={16} /></Link></div>
      </section>

      <section className="bento-grid" aria-label="EasyInfra 站点地图">
        <article className="bento-card bento-hero grid-blueprint">
          <div className="card-heading"><span className="module-index">SYSTEM MAP / 01</span><Route size={20} /></div>
          <div className="hero-card-body"><p className="eyebrow">FROM FOUNDATIONS TO PRODUCTION</p><h2>先知道自己在哪，<br />再决定下一步去哪。</h2><p>27 个学习主题被组织为三阶段、六方向；每一个入口都说明目标、成本与前置知识。</p></div>
          <div className="metric-row"><div><strong>{learningTopics.length}</strong><span>学习主题</span></div><div><strong>{knowledgeNodes.length}</strong><span>知识节点</span></div><div><strong>{softwareTools.length}</strong><span>软件条目</span></div><div><strong>{courses.length}</strong><span>完整课程</span></div></div>
        </article>

        <Link href="/lab/" className="bento-card bento-topology">
          <div className="card-heading"><span className="module-index">SIMULATION / 04</span><span className="coming-chip">LOCAL ALPHA · {featuredLab?.simulationLevel ?? `${labs.length} LAB`}</span></div>
          <TopologyPreview compact />
          <div className="card-bottom"><div><h3>Find a Slow Worker</h3><p>真实 Ubuntu Shell；集群、GPU、网络与指标为 S2 行为模拟。</p></div><ArrowRight size={18} /></div>
        </Link>

        <article className="bento-card bento-search">
          <div className="card-heading"><span className="module-index">QUICK ACCESS</span><Orbit size={19} /></div>
          <h3>找到一个概念，<br />看见它的全部关系。</h3>
          <SearchDialog />
        </article>

        <Link href="/learn/" className="bento-card bento-stages">
          <div className="card-heading"><span className="module-index">LEARNING PATHS / 01</span><BookOpen size={19} /></div>
          <div className="stage-stack">{Object.entries(stageLabels).map(([key, stage]) => <div key={key}><span>{stage.index}</span><strong>{stage.zh}</strong><small>{stage.en}</small></div>)}</div>
          <div className="card-bottom"><div><h3>按当前水平进入</h3><p>不要求先学完全部计算机基础。</p></div><ArrowRight size={18} /></div>
        </Link>

        <Link href="/map/" className="bento-card bento-map">
          <div className="card-heading"><span className="module-index">KNOWLEDGE MAP / 02</span><Network size={19} /></div>
          <div className="mini-map" aria-hidden="true">
            <span className="map-line line-1"/><span className="map-line line-2"/><span className="map-line line-3"/>
            {["C / C++", "进程线程", "MPI", "NCCL", "分布式训练", "Serving"].map((label, index) => <span key={label} className={`mini-node mini-node-${index + 1}`}>{label}</span>)}
          </div>
          <div className="card-bottom"><div><h3>可交互领域地图</h3><p>查看前置、后续、工具和案例。</p></div><ArrowRight size={18} /></div>
        </Link>

        <Link href="/stack/" className="bento-card bento-stack">
          <div className="card-heading"><span className="module-index">SOFTWARE ATLAS / 03</span><Boxes size={19} /></div>
          <div className="software-marquee">{featuredSoftware.map((name, index) => <span key={name} style={{ "--i": index } as React.CSSProperties}><i>{name.slice(0, 2).toUpperCase()}</i>{name}</span>)}</div>
          <div className="card-bottom"><div><h3>软件生态图鉴</h3><p>不只看 Logo；理解每一层为什么存在。</p></div><ArrowRight size={18} /></div>
        </Link>

        <article className="bento-card bento-directions">
          <div className="card-heading"><span className="module-index">DIRECTIONS / 06</span><Braces size={19} /></div>
          <div className="direction-cloud">{directions.map(([id, label], index) => <Link key={id} href={`/learn/?direction=${id}`}>{String(index + 1).padStart(2, "0")}<span>{label}</span></Link>)}</div>
        </article>

        <Link href="/courses/" className="bento-card bento-course">
          <div><span className="module-index">VERSIONED COURSES / {String(courses.length).padStart(2, "0")}</span><h3>{featuredCourse?.title ?? "完整课程"}</h3><p>{featuredCourse?.summary ?? "课程快照尚未同步。"}</p></div>
          <div className="course-route-preview"><span>{featuredCourse?.englishTitle}</span><ArrowRight size={14}/><span>{featuredChapter?.englishTitle}</span><ArrowRight size={14}/><strong>{featuredLesson?.englishTitle}</strong></div>
          <div><span className="coming-chip">LOCAL ALPHA · {featuredLab?.simulationLevel ?? "SYNCING"}</span><FlaskConical size={22}/></div>
        </Link>

        <Link href="/cases/" className="bento-card bento-cases">
          <div className="card-heading"><span className="module-index">CASE STUDIES / {String(caseStudies.length).padStart(2, "0")}</span><Wrench size={19} /></div>
          <div className="case-list">{caseStudies.map((item, index) => <div key={item.slug}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.title}</strong><small>{item.duration}</small></div>)}</div>
          <div className="card-bottom"><div><h3>先做出一个东西</h3><p>五个独立案例保留原 URL、代码、输出、错误和下一步。</p></div><ArrowRight size={18} /></div>
        </Link>

        <a href="https://github.com/InfraEnv" target="_blank" rel="noreferrer" className="bento-card bento-github">
          <GitFork size={28} /><div><span className="module-index">OPEN SOURCE</span><h3>InfraEnv</h3><p>学习网站只是入口。项目、实验与模拟器将持续开放。</p></div><ArrowUpRight size={20} />
        </a>
      </section>
    </main>
  );
}
