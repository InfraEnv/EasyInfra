import type { Metadata } from "next";
import { ArrowUpRight, Compass, GitFork, Layers3, TestTube2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "关于", description: "了解 EasyInfra、InfraEnv Runtime 与统一课程仓的目标、边界和开源关系。" };

export default function AboutPage() {
  return (
    <main id="main-content" className="page-shell">
      <PageHero index="06" eyebrow="ABOUT INFRAENV" title="让基础设施知识可以被看见、运行和验证" description="EasyInfra 负责解释与教学，InfraEnv Runtime 负责运行、观察、破坏、诊断与验证；infraenv-curriculum 是两者共同使用的唯一课程编辑源。" />
      <section className="manifesto"><p>我们不缺更多零散链接。</p><h2>真正缺少的是一条连续、可验证、负担得起、接近真实生产环境的学习路径。</h2></section>
      <section className="principle-grid">
        <article><Compass/><span>01</span><h3>组织，而不是堆积</h3><p>每个资源都说明前置、目标、成本和下一步。最多提供少量精选入口。</p></article>
        <article><Layers3/><span>02</span><h3>跨层，而不是绑定单一 API</h3><p>从芯片、ABI、Runtime 到框架、通信和集群，展示系统如何连接。</p></article>
        <article><TestTube2/><span>03</span><h3>验证，而不是只阅读</h3><p>知识最终落到能够运行、观察、破坏、诊断和优化的实验。</p></article>
      </section>
      <section className="org-relation"><div><p className="eyebrow">THREE-REPOSITORY CONTRACT</p><h2>一份课程，两种消费方式，三条清晰边界。</h2></div><div className="three-repo-diagram"><article className="curriculum-repo"><span>SINGLE EDITING SOURCE</span><strong>infraenv-curriculum</strong><p>课程、案例、Scenario、声明式验证规则、Schema 与版本化校验和。</p></article><div className="repo-branches" aria-hidden="true"><i>↙</i><i>↘</i></div><article><span>LEARNING FRONT DOOR</span><strong>EasyInfra</strong><p>学习路径、知识地图、软件图鉴、课程解释与结构化实验引导。</p></article><article><span>LOCAL EXECUTION</span><strong>InfraEnv</strong><p>CLI、Runtime、真实 Ubuntu Sandbox、行为模拟、故障注入和验证。</p></article></div></section>
      <section className="contribute-cta"><GitFork size={30}/><div><p className="eyebrow">BUILD IN PUBLIC</p><h2>知识地图不是一次性完成的海报。</h2><p>它会随着工具、硬件和真实实践持续修订。欢迎参与内容校验、案例复现和项目建设。</p></div><a href="https://github.com/InfraEnv" target="_blank" rel="noreferrer">访问 GitHub 组织 <ArrowUpRight size={17}/></a></section>
    </main>
  );
}
