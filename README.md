# EasyInfra

EasyInfra 是 InfraEnv 面向学习者的开放入口，组织 AI Infrastructure、HPC 与并行计算的学习路径、知识地图、软件生态、完整课程和可执行案例。

课程、案例和实验定义的唯一编辑源位于同级 `infraenv-curriculum` 仓库。网站提交一份标有 `DO NOT EDIT` 的版本化生成快照；React Flow 坐标、软件图标和配色继续由网站维护。

## Local development

```bash
npm install
npm --prefix ../infraenv-curriculum run build
npm run content:sync
npm run dev
```

访问 `http://localhost:3000`。

## Validation

```bash
npm run content:check
npm run lint
npm run build
```

EasyInfra 使用 MIT License；课程仓的代码与 Schema 使用 Apache-2.0，课程内容使用 CC BY 4.0。InfraEnv Runtime 当前是本地 Alpha，npm 包与远程仓库尚未发布。
