import type { Metadata } from "next";
import { ArrowRight, Box, CheckCircle2, Cloud, Cpu, GitFork, LockKeyhole, Network, ShieldAlert, TerminalSquare } from "lucide-react";
import Link from "next/link";
import { LabSimulator } from "@/components/lab-simulator";
import { PageHero } from "@/components/page-hero";
import { labs, lessonRoute, lessons } from "@/content/courseware";

export const metadata: Metadata = { title: "模拟实验", description: "在真实 Ubuntu Shell 中观察、破坏、诊断并验证明确标注为 S2 行为模拟的 AI Infra 集群。" };

const plannedExperiments = [
  ["01", "Find a Slow Worker", "已接通：定位 node03 的带宽下降，解释同步等待与吞吐下降，并清除故障。", "LOCAL ALPHA"],
  ["02", "Ring AllReduce", "计划：观察 Reduce-Scatter 与 AllGather 的通信轮次。", "PLANNED"],
  ["03", "慢链路注入", "计划：比较单链路退化对不同集合通信拓扑的影响。", "PLANNED"],
  ["04", "节点故障", "计划：理解同步集合通信为何无法静默跳过一个 Rank。", "PLANNED"],
];

export default function LabPage() {
  const lab = labs.find((item) => item.slug === "find-slow-worker") ?? labs[0];
  const lesson = lab ? lessons.find((item) => item.labIds.includes(lab.id)) : undefined;

  return (
    <main id="main-content" className="page-shell">
      <PageHero index="04" eyebrow="LOCAL ALPHA · REAL SHELL · SIMULATED / S2" title="多机多卡模拟实验" description="EasyInfra 负责解释与教学；InfraEnv 负责运行、观察、破坏、诊断和验证。Ubuntu Shell 与 Linux 工具是真实的，集群、GPU、网络、任务和指标始终明确标注为行为模拟。">
        <span className="coming-banner"><span className="status-dot" />首个实验已在本地三仓接通；npm 包和远程仓库尚未发布</span>
      </PageHero>

      <section className="alpha-lab-card">
        <div className="alpha-lab-copy">
          <div><span className="simulation-stamp">SIMULATED / {lab?.simulationLevel ?? "S2"}</span><span className="eyebrow">128 VIRTUAL H100 · 16 × 8</span></div>
          <h2>{lab?.title ?? "Find a Slow Worker"}</h2>
          <p>虚拟 T+40 秒时，node03 带宽从 400 Gbps 降至 20 Gbps。你需要沿着网络、GPU 和训练指标找到相关性，提交根因，清除故障，再验证关键指标恢复。</p>
          <div className="alpha-lab-actions">{lesson ? <Link className="primary-button" href={lessonRoute(lesson)}>进入配套课程 <ArrowRight size={16} /></Link> : null}<a className="secondary-button" href="#runtime-contract">查看运行边界 <ShieldAlert size={16} /></a></div>
        </div>
        <div className="alpha-command-panel" aria-label="本地启动命令">
          <p><TerminalSquare size={16} />本地工作区</p>
          <code>infraenv doctor</code><code>infraenv lab list</code><code>infraenv lab start find-slow-worker --ui</code>
          <small>CLI 会在前台持有会话并进入 Sandbox Shell；退出后清理容器和专用网络，学习记录留在本机。</small>
        </div>
      </section>

      <section className="lab-preview-section">
        <div className="section-heading inline"><div><p className="eyebrow">WEB PREVIEW · NOT A BENCHMARK</p><h2>先建立拓扑与慢链路直觉</h2></div><span>这一浏览器模型不连接 Runtime，也不代表真实 HPC 性能。</span></div>
        <LabSimulator />
      </section>

      <section id="runtime-contract" className="content-section"><div className="section-heading"><p className="eyebrow">CAPABILITY BOUNDARY</p><h2>真实地操作，<br />诚实地模拟。</h2></div><div className="boundary-grid"><article><Network/><h3>可以学习</h3><ul><li>节点、Rank、GPU 与任务的关系</li><li>带宽下降到同步等待的因果链</li><li>指标相关性、故障注入和诊断流程</li><li>声明式规则如何验证完整修复</li></ul></article><article className="warning"><ShieldAlert/><h3>不能证明</h3><ul><li>真实 NVLink / InfiniBand 的绝对性能</li><li>驱动、协议、Kernel 与设备的全部开销</li><li>模拟吞吐可直接用于容量或采购决策</li><li>已替代真实 GPU、Hybrid 或生产集群验收</li></ul></article></div></section>

      <section className="content-section"><div className="section-heading inline"><div><p className="eyebrow">EXPERIMENT TRACK</p><h2>一个闭环已经可运行，<br />三个实验保持为计划。</h2></div><span>状态直接来自当前产品边界，不用未来功能冒充已完成能力。</span></div><div className="experiment-grid">{plannedExperiments.map(([index, title, summary, status]) => <article key={index}><span>{index} · {status}</span><h3>{title}</h3><p>{summary}</p>{status === "LOCAL ALPHA" ? <CheckCircle2 size={17}/> : <ArrowRight size={17}/>}</article>)}</div></section>

      <section className="content-section"><div className="section-heading"><p className="eyebrow">THREE LEVELS OF ACCESS</p><h2>同一个概念，<br />三种证据强度。</h2></div><div className="access-levels"><article><span>01</span><Cloud/><h3>Web Preview</h3><p>零安装调节拓扑和成本参数，建立直觉。</p><small>当前页面已提供</small></article><article><span>02</span><Box/><h3>Local Simulation</h3><p>真实 Ubuntu Shell + S2 集群行为模拟，完成可验证实验。</p><small>本地 Alpha 已接通</small></article><article><span>03</span><Cpu/><h3>Real Cluster</h3><p>使用真实硬件验证正确性与性能边界。</p><small>不在本轮范围</small></article></div></section>

      <section className="runtime-security"><div><LockKeyhole size={24}/><p className="eyebrow">LOCAL-FIRST SECURITY</p><h2>Sandbox 不能获得宿主控制权。</h2></div><ul><li>会话专用 Docker 内网，Sandbox 无公网出口</li><li>API / UI 只随机映射到 127.0.0.1</li><li>不挂载 Docker Socket，不使用 privileged</li><li>只读根文件系统、no-new-privileges 与 capability drop</li><li>命令和验证事件仅保存到本地 JSONL</li></ul></section>

      <section className="github-pending"><div><GitFork size={28}/><p className="eyebrow">INFRAENV / LOCAL ALPHA</p><h2>代码已在本地独立仓库中；本轮不发布、不推送。</h2><p>完成容器验收后，仓库才会进入 InfraEnv 组织。这里暂时只链接组织主页，不提供不存在的 Clone 地址。</p></div><a href="https://github.com/InfraEnv" target="_blank" rel="noreferrer">查看 InfraEnv 组织 <ArrowRight size={16}/></a></section>
    </main>
  );
}
