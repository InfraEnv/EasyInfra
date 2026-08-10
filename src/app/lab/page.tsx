import type { Metadata } from "next";
import { ArrowRight, Box, Cloud, Cpu, GitFork, Network, ShieldAlert } from "lucide-react";
import { LabSimulator } from "@/components/lab-simulator";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "模拟实验", description: "理解多机多卡通信、拓扑、带宽与故障的浏览器模型。" };

const experiments = [
  ["01", "两节点通信", "比较延迟主导与带宽主导的数据传输。"],
  ["02", "Ring AllReduce", "观察 Reduce-Scatter 与 AllGather 的轮次。"],
  ["03", "慢链路注入", "让一条边降速，观察同步操作的关键路径。"],
  ["04", "节点故障", "理解为什么同步集合通信无法跳过一个 Rank。"],
];

export default function LabPage() {
  return (
    <main id="main-content" className="page-shell">
      <PageHero index="04" eyebrow="SIMULATION LAB · COMING SOON" title="多机多卡模拟实验" description="网站负责解释，模拟器项目负责运行，案例负责引导实践。完整仓库尚未公开；这里先用明确标注的浏览器模型建立系统直觉。"><span className="coming-banner"><span className="status-dot"/>模拟器仓库正在准备中，不提供虚假的 Clone 命令</span></PageHero>
      <LabSimulator />

      <section className="content-section"><div className="section-heading"><p className="eyebrow">CAPABILITY BOUNDARY</p><h2>它会模拟什么，<br />又不能替代什么。</h2></div><div className="boundary-grid"><article><Network/><h3>可以学习</h3><ul><li>节点、Rank 与拓扑关系</li><li>集合通信的数据流与通信量</li><li>带宽、延迟和慢节点的影响</li><li>故障注入与运行诊断流程</li></ul></article><article className="warning"><ShieldAlert/><h3>不能证明</h3><ul><li>真实 NVLink / InfiniBand 性能</li><li>驱动、协议与 Kernel 的全部开销</li><li>跨云公网等价于生产 HPC Fabric</li><li>模拟结果可直接用于容量采购</li></ul></article></div></section>

      <section className="content-section"><div className="section-heading inline"><div><p className="eyebrow">PLANNED EXPERIMENTS</p><h2>四个第一阶段实验</h2></div><span>仓库开放后逐项映射为可运行配置</span></div><div className="experiment-grid">{experiments.map(([index, title, summary]) => <article key={index}><span>{index}</span><h3>{title}</h3><p>{summary}</p><ArrowRight size={17}/></article>)}</div></section>

      <section className="content-section"><div className="section-heading"><p className="eyebrow">THREE LEVELS OF ACCESS</p><h2>先体验，再理解，<br />最后进入真实环境。</h2></div><div className="access-levels"><article><span>01</span><Cloud/><h3>Web Demo</h3><p>零安装调整拓扑和成本参数，建立直觉。</p><small>当前页面已提供最小模型</small></article><article><span>02</span><Box/><h3>Local Simulation</h3><p>在单机容器内模拟多节点、日志与故障。</p><small>仓库尚未开放</small></article><article><span>03</span><Cpu/><h3>Real Cluster</h3><p>通过真实 GPU 验证正确性和性能边界。</p><small>未来能力</small></article></div></section>

      <section className="github-pending"><div><GitFork size={28}/><p className="eyebrow">INFRAENV / SIMULATOR</p><h2>项目开放时，这里会成为产品文档首页。</h2><p>包括支持环境、安装步骤、示例配置、FAQ 和每项实验的可复现版本。</p></div><a href="https://github.com/InfraEnv" target="_blank" rel="noreferrer">关注 InfraEnv 组织 <ArrowRight size={16}/></a></section>
    </main>
  );
}
