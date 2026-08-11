import { CheckCircle2, CircleAlert, Eye, Lightbulb, TerminalSquare, Wrench } from "lucide-react";
import type { LabDefinition } from "@/content/courseware";
import { commandValue, validatorDescription } from "@/content/courseware";

const channelLabels: Record<string, string> = {
  command: "宿主 CLI",
  observe: "观察",
  diagnose: "诊断",
  submit: "提交判断",
  repair: "修复",
};

export function StructuredLabGuide({ lab }: { lab: LabDefinition }) {
  const startCommand = `infraenv lab start ${lab.slug} --ui`;

  return (
    <section className="structured-lab" aria-labelledby="structured-lab-heading">
      <header className="structured-lab-heading">
        <div>
          <p className="eyebrow">EXECUTABLE LAB · {lab.simulationLevel}</p>
          <h2 id="structured-lab-heading">在 InfraEnv 中完成实验</h2>
          <p>以下命令、观察点和验收项直接由课程快照生成；网页不另存一份容易漂移的实验说明。</p>
        </div>
        <span className="simulation-stamp">SIMULATED / {lab.simulationLevel}</span>
      </header>

      <div className="lab-start-command">
        <div><TerminalSquare size={18} /><span>本地 Alpha 启动命令</span></div>
        <code>{startCommand}</code>
        <small>npm 包尚未发布；请在三个兄弟仓库的本地工作区运行。</small>
      </div>

      <ol className="lab-step-list">
        {[...lab.steps].sort((a, b) => a.order - b.order).map((step, index) => (
          <li key={step.id} className="lab-step-card">
            <div className="lab-step-rail"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
            <div className="lab-step-body">
              <header><div><span>{channelLabels[step.kind] ?? step.kind}</span><h3>{step.title}</h3></div><CheckCircle2 size={18} /></header>
              <p>{step.instruction}</p>
              {step.command ? <div className="lab-command-stack"><code>{commandValue(step.command)}</code></div> : null}
              {step.expectedObservation ? <div className="lab-observation"><Eye size={16} /><div><strong>应该观察到</strong><p>{step.expectedObservation}</p></div></div> : null}
              {step.kind === "repair" ? <div className="lab-fault"><Wrench size={16} /><div><strong>受控故障操作</strong><p>只清除 Scenario 白名单中的故障；最终提交仍由声明式 Validator 验证。</p></div></div> : null}
              {step.hint ? <details><summary><Lightbulb size={15} />查看提示</summary><p>{step.hint}</p></details> : null}
            </div>
          </li>
        ))}
      </ol>

      <div className="lab-validation-summary">
        <CircleAlert size={20} />
        <div><strong>最终验收</strong><p>{lab.validators.map(validatorDescription).join("；")}。</p></div>
      </div>
    </section>
  );
}
