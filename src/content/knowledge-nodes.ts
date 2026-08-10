import type { KnowledgeLayer, KnowledgeNode } from "./types";

type NodeSeed = Omit<KnowledgeNode, "next" | "position">;

const seed = (
  id: string,
  label: string,
  englishLabel: string,
  layer: KnowledgeLayer,
  summary: string,
  why: string,
  prerequisites: string[] = [],
  resourceIds: string[] = [],
  toolIds: string[] = [],
  caseIds: string[] = [],
): NodeSeed => ({
  id,
  label,
  englishLabel,
  layer,
  summary,
  why,
  prerequisites,
  resourceIds,
  toolIds,
  caseIds,
});

const seeds: NodeSeed[] = [
  seed("python", "Python", "Python", "foundation", "训练、调度与自动化工具最常见的胶水语言。", "它连接实验代码、框架 API 与运维工具。", [], ["python-foundations"], ["pytorch", "jax"], ["ring-allreduce-simulator"]),
  seed("c-cpp", "C / C++", "C / C++", "foundation", "直接表达内存、ABI 与系统调用的核心语言。", "多数高性能运行时、通信库与算子库都建立在这里。", [], ["c-foundations"], ["gcc", "clang"], ["c-socket-echo", "openmp-parallel-reduction", "mpi-first-message"]),
  seed("linux", "Linux", "Linux", "foundation", "AI/HPC 生产环境的共同操作系统基础。", "进程、设备、网络和性能工具最终都落在 Linux 接口上。", [], ["linux-shell"], ["docker", "perf"], ["c-socket-echo"]),
  seed("shell", "Shell", "Shell", "foundation", "组合命令、环境变量、管道与自动化脚本。", "它是进入远程节点和批处理环境的最低摩擦入口。", ["linux"], ["linux-shell"], [], []),
  seed("git", "Git", "Git", "foundation", "记录代码与实验配置的可追溯版本。", "性能结论只有和代码、配置、环境绑定才可复现。", ["shell"], ["git-collaboration"], [], []),
  seed("data-structures", "数据结构", "Data Structures", "foundation", "数组、队列、哈希、树和图的组织方法。", "调度、缓存、计算图和网络拓扑都依赖这些结构。", ["python"], ["data-structures"], [], ["ring-allreduce-simulator"]),
  seed("algorithms", "算法与复杂度", "Algorithms", "foundation", "用时间、空间和通信代价比较方案。", "系统优化首先需要知道成本从哪里增长。", ["data-structures"], ["data-structures"], [], []),
  seed("computer-architecture", "计算机体系结构", "Computer Architecture", "foundation", "指令、流水线、缓存和内存共同构成执行路径。", "只有理解数据如何流动，才能解释性能。", ["c-cpp"], ["computer-architecture"], ["gcc", "llvm"], ["cuda-vector-add"]),
  seed("memory-model", "内存模型", "Memory Model", "foundation", "定义数据可见性、顺序与并发访问约束。", "错误的共享状态假设会产生竞态和不可复现故障。", ["c-cpp"], ["c-foundations"], [], []),
  seed("networking", "计算机网络", "Computer Networking", "foundation", "分层理解地址、路由、传输与拥塞。", "多节点性能最终受到真实网络路径约束。", ["linux"], ["socket-networking"], ["libfabric", "ucx"], ["c-socket-echo"]),
  seed("socket", "Socket", "Socket", "foundation", "进程通过网络端点交换字节流或报文。", "它让抽象网络第一次变成可运行的程序。", ["networking", "c-cpp"], ["socket-networking"], [], ["c-socket-echo"]),

  seed("process", "进程", "Process", "systems", "拥有独立地址空间与资源边界的执行实体。", "MPI Rank、训练 Worker 和服务进程都建立在它之上。", ["linux", "memory-model"], ["process-thread"], [], ["mpi-first-message"]),
  seed("thread", "线程", "Thread", "systems", "在进程内共享地址空间的调度单元。", "共享内存并行与运行时线程池都依赖它。", ["process"], ["process-thread"], ["openmp"], ["openmp-parallel-reduction"]),
  seed("synchronization", "同步原语", "Synchronization", "systems", "锁、原子、屏障与条件变量协调并发。", "正确性和扩展性常常在同步边界发生冲突。", ["thread", "memory-model"], ["process-thread"], ["openmp"], ["openmp-parallel-reduction"]),
  seed("memory-hierarchy", "内存层次", "Memory Hierarchy", "systems", "寄存器、缓存、主存和设备存储具有不同成本。", "大量性能问题本质上是数据放错了位置。", ["computer-architecture"], ["computer-architecture", "memory-numa"], [], ["cuda-vector-add"]),
  seed("cache-coherence", "缓存一致性", "Cache Coherence", "systems", "多个核心维持共享数据视图的硬件协议。", "它解释伪共享、写放大和部分扩展瓶颈。", ["memory-hierarchy", "thread"], ["memory-numa"], [], ["openmp-parallel-reduction"]),
  seed("numa", "NUMA", "NUMA", "systems", "不同 CPU 与内存节点之间访问成本不对称。", "线程与内存放置会直接影响多路服务器性能。", ["memory-hierarchy", "process"], ["memory-numa"], [], []),
  seed("compiler", "编译器", "Compiler", "systems", "把高级程序转换为目标代码并进行优化。", "向量化、内联和设备代码生成都由它驱动。", ["c-cpp", "computer-architecture"], ["compiler-build"], ["gcc", "clang", "llvm", "nvcc"], []),
  seed("build-system", "构建系统", "Build System", "systems", "组织源文件、依赖、选项和产物。", "复杂 HPC 软件的可复现构建离不开明确依赖图。", ["compiler", "shell"], ["compiler-build"], ["cmake", "ninja", "make"], ["mpi-first-message", "cuda-vector-add"]),
  seed("abi", "ABI", "Application Binary Interface", "systems", "约定二进制调用、对象布局与链接行为。", "库能否加载、符号能否解析取决于 ABI 兼容。", ["compiler", "memory-model"], ["compiler-build"], ["gcc", "clang"], []),
  seed("filesystem", "文件系统", "File System", "systems", "将块设备与对象组织成可命名的持久数据。", "数据集、检查点和日志都通过它进入训练流程。", ["linux", "data-structures"], ["filesystem-io"], [], []),
  seed("io-path", "I/O 路径", "I/O Path", "systems", "数据从存储经过页缓存与用户空间的完整路径。", "GPU 空闲有时并非算力问题，而是数据供给不足。", ["filesystem", "memory-hierarchy"], ["filesystem-io"], [], []),
  seed("profiling", "性能剖析", "Profiling", "systems", "用采样、计数器和时间线定位成本。", "优化必须从测量开始，而不是从猜测开始。", ["linux", "computer-architecture"], ["linux-profiling"], ["perf", "vtune"], ["openmp-parallel-reduction"]),
  seed("observability", "可观测性", "Observability", "systems", "将日志、指标与 Trace 组成运行证据。", "生产故障需要跨节点、跨层关联，而不是单点截图。", ["profiling", "networking"], ["linux-profiling"], ["prometheus", "grafana"], []),

  seed("parallel-models", "并行计算模型", "Parallel Models", "parallel", "用任务、数据与通信划分并行工作。", "模型决定可扩展性与编程接口。", ["algorithms", "process", "thread"], ["parallel-models"], [], ["openmp-parallel-reduction", "ring-allreduce-simulator"]),
  seed("performance-model", "性能模型", "Performance Model", "parallel", "以计算、内存和通信成本近似真实运行。", "它帮助在昂贵实验前排除无效设计。", ["parallel-models", "computer-architecture"], ["parallel-models", "hpc-performance"], [], []),
  seed("roofline", "Roofline", "Roofline", "parallel", "用算术强度连接带宽上限与计算上限。", "快速判断优化应该面向访存还是算力。", ["performance-model", "memory-hierarchy"], ["hpc-performance", "gpu-optimization"], [], ["cuda-vector-add"]),
  seed("shared-memory", "共享内存并行", "Shared Memory", "parallel", "线程通过同一地址空间并发工作。", "它是多核 CPU 并行最直接的模型。", ["thread", "synchronization"], ["openmp-basics"], ["openmp"], ["openmp-parallel-reduction"]),
  seed("openmp", "OpenMP", "OpenMP", "parallel", "用编译指令表达循环、任务与归约并行。", "它降低了从串行 CPU 代码进入并行的门槛。", ["shared-memory", "compiler"], ["openmp-basics"], ["openmp"], ["openmp-parallel-reduction"]),
  seed("distributed-memory", "分布式内存", "Distributed Memory", "parallel", "进程拥有独立内存并通过消息交换数据。", "多机扩展必须显式面对通信成本。", ["process", "networking"], ["mpi-basics"], ["mpi", "openmpi", "mpich"], ["mpi-first-message"]),
  seed("mpi", "MPI", "Message Passing Interface", "parallel", "跨进程消息传递的标准接口。", "传统 HPC 程序和大量通信基准都以它为基础。", ["distributed-memory", "compiler"], ["mpi-basics"], ["mpi", "openmpi", "mpich"], ["mpi-first-message", "ring-allreduce-simulator"]),
  seed("collectives", "集合通信", "Collective Communication", "parallel", "一组进程共同完成归约、广播、聚集等操作。", "分布式训练的梯度同步直接依赖它。", ["mpi", "parallel-models"], ["mpi-basics", "multi-gpu-collectives"], ["nccl", "gloo"], ["ring-allreduce-simulator"]),
  seed("gpu-architecture", "GPU 架构", "GPU Architecture", "parallel", "大量执行单元通过 SIMT 处理规则数据并行。", "Kernel 布局和访存策略必须匹配硬件。", ["computer-architecture", "parallel-models"], ["cuda-programming", "gpu-memory"], ["cuda", "rocm"], ["cuda-vector-add"]),
  seed("cuda", "CUDA", "CUDA", "parallel", "NVIDIA GPU 的编程平台、运行时和工具链。", "它是当前大量 AI 算子和系统软件的实现基础。", ["gpu-architecture", "compiler"], ["cuda-programming"], ["cuda", "nvcc"], ["cuda-vector-add"]),
  seed("kernel", "GPU Kernel", "GPU Kernel", "parallel", "在设备上由大量线程并行执行的函数。", "算子性能最终落在 Kernel 的执行和数据移动上。", ["cuda", "gpu-architecture"], ["cuda-programming", "gpu-optimization"], ["cutlass", "triton"], ["cuda-vector-add"]),
  seed("gpu-memory", "GPU 内存层次", "GPU Memory Hierarchy", "parallel", "寄存器、共享内存、缓存和显存具有不同作用域与成本。", "它决定占用率、带宽利用率和大量 OOM 行为。", ["kernel", "memory-hierarchy"], ["gpu-memory"], ["cuda"], ["cuda-vector-add"]),
  seed("gpu-profiling", "GPU Profiling", "GPU Profiling", "parallel", "联合时间线与硬件计数器分析设备工作。", "它把 GPU 空闲和低效 Kernel 变成可定位证据。", ["profiling", "kernel"], ["gpu-profiling"], ["nsight-systems", "nsight-compute"], ["cuda-vector-add"]),

  seed("distributed-systems", "分布式系统", "Distributed Systems", "cluster", "多个不可靠节点协作提供统一行为。", "真实集群必须面对网络、时钟和部分故障。", ["networking", "process"], ["distributed-systems"], [], ["ring-allreduce-simulator"]),
  seed("fault-tolerance", "容错", "Fault Tolerance", "cluster", "在节点、网络或进程故障后维持或恢复任务。", "长时间训练无法假设所有资源永远可靠。", ["distributed-systems"], ["distributed-systems"], [], ["ring-allreduce-simulator"]),
  seed("topology", "拓扑", "Topology", "cluster", "描述 GPU、CPU、交换机与节点之间的连接关系。", "同样的算法在不同拓扑上会产生完全不同的性能。", ["networking", "computer-architecture"], ["multi-gpu-collectives"], ["nccl"], ["ring-allreduce-simulator"]),
  seed("interconnect", "高速互联", "Interconnect", "cluster", "节点内外承载高带宽低延迟数据交换的链路。", "通信密集型任务的扩展上限由它决定。", ["topology", "networking"], ["rdma-interconnect"], ["ucx", "libfabric"], ["ring-allreduce-simulator"]),
  seed("rdma", "RDMA", "Remote Direct Memory Access", "cluster", "让远程数据传输减少内核与 CPU 参与。", "它显著改变多节点通信的延迟和 CPU 成本。", ["interconnect", "memory-model"], ["rdma-interconnect"], ["ucx", "libfabric"], []),
  seed("infiniband-roce", "InfiniBand / RoCE", "InfiniBand / RoCE", "cluster", "承载 RDMA 的两类常见网络技术。", "部署与调优要求理解 Fabric、拥塞和无损网络。", ["rdma", "networking"], ["rdma-interconnect"], ["ucx"], []),
  seed("storage", "集群存储", "Cluster Storage", "cluster", "为多节点提供共享或分布式数据访问。", "数据集和检查点的吞吐会影响整体训练效率。", ["filesystem", "networking"], ["filesystem-io"], [], []),
  seed("scheduler", "调度器", "Scheduler", "cluster", "把任务需求映射到有限的集群资源。", "多 GPU 放置、排队和抢占都由它决定。", ["distributed-systems", "data-structures"], ["cluster-scheduling"], ["slurm", "kubernetes", "volcano"], []),
  seed("slurm", "Slurm", "Slurm", "cluster", "面向 HPC 批处理和资源管理的调度系统。", "它是大量超算与研究集群的标准入口。", ["scheduler", "linux"], ["cluster-scheduling"], ["slurm"], []),
  seed("kubernetes", "Kubernetes", "Kubernetes", "cluster", "通过声明式对象管理容器化工作负载。", "AI 平台常在其上构建训练与推理控制面。", ["scheduler", "distributed-systems"], ["cluster-scheduling"], ["kubernetes", "volcano"], []),

  seed("pytorch", "PyTorch / JAX", "AI Frameworks", "ai-infra", "用张量、自动微分和设备抽象表达模型计算。", "它是算法代码进入运行时、算子与设备的入口。", ["python", "gpu-architecture"], ["distributed-training"], ["pytorch", "jax"], []),
  seed("operator-library", "算子与加速库", "Operator Libraries", "ai-infra", "提供 GEMM、卷积、Attention 等高性能实现。", "框架性能很大程度取决于是否命中合适算子。", ["kernel", "compiler"], ["inference-engines"], ["cublas", "cudnn", "cutlass", "onednn"], ["cuda-vector-add"]),
  seed("nccl", "NCCL / Gloo", "Collective Backends", "ai-infra", "为 GPU 或 CPU 进程组提供集合通信后端。", "DDP 的梯度同步最终通过这些后端执行。", ["collectives", "topology"], ["multi-gpu-collectives"], ["nccl", "gloo"], ["ring-allreduce-simulator"]),
  seed("distributed-training", "分布式训练", "Distributed Training", "ai-infra", "让多个设备或节点协作完成模型训练。", "模型规模、训练时间与成本推动它成为核心能力。", ["pytorch", "nccl", "distributed-systems"], ["distributed-training"], ["pytorch"], ["ring-allreduce-simulator"]),
  seed("ddp", "数据并行 DDP", "Distributed Data Parallel", "ai-infra", "复制模型、切分数据并同步梯度。", "它是理解现代分布式训练的最小完整闭环。", ["distributed-training", "collectives"], ["distributed-training"], ["pytorch"], ["ring-allreduce-simulator"]),
  seed("model-parallelism", "模型并行", "Model Parallelism", "ai-infra", "把模型参数或计算切分到多个设备。", "单卡放不下或吞吐不足时需要更复杂的切分。", ["distributed-training", "gpu-memory"], ["model-parallelism"], [], []),
  seed("fsdp-zero", "FSDP / ZeRO", "FSDP / ZeRO", "ai-infra", "分片参数、梯度与优化器状态以降低显存。", "它让数据并行扩展到更大的模型。", ["ddp", "model-parallelism"], ["model-parallelism"], ["pytorch"], []),
  seed("pipeline-parallel", "流水线并行", "Pipeline Parallelism", "ai-infra", "按层切分模型并让多个 Micro-batch 流过阶段。", "性能取决于气泡、负载平衡和通信。", ["model-parallelism", "performance-model"], ["model-parallelism"], [], []),
  seed("inference-engine", "推理引擎", "Inference Engine", "ai-infra", "将模型图转换为面向目标设备的高效执行计划。", "生产推理需要联合优化算子、内存与批处理。", ["pytorch", "operator-library"], ["inference-engines"], ["tensorrt", "vllm", "tensorrt-llm"], []),
  seed("serving", "模型服务", "Model Serving", "ai-infra", "将推理执行封装为可伸缩、可观测的在线服务。", "最终用户体验取决于延迟、吞吐和可靠性。", ["inference-engine", "distributed-systems", "observability"], ["inference-engines"], ["vllm", "kubernetes", "prometheus"], []),
];

const layerOrder: KnowledgeLayer[] = ["foundation", "systems", "parallel", "cluster", "ai-infra"];

export const knowledgeNodes: KnowledgeNode[] = seeds.map((item) => {
  const siblings = seeds.filter((candidate) => candidate.layer === item.layer);
  const siblingIndex = siblings.findIndex((candidate) => candidate.id === item.id);
  return {
    ...item,
    next: seeds.filter((candidate) => candidate.prerequisites.includes(item.id)).map((candidate) => candidate.id),
    position: {
      x: layerOrder.indexOf(item.layer) * 340,
      y: siblingIndex * 128,
    },
  };
});
