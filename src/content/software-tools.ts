import type { SoftwareTool } from "./types";

const tool = (...args: [
  slug: string,
  name: string,
  category: SoftwareTool["category"],
  summary: string,
  useCase: string,
  difficulty: SoftwareTool["difficulty"],
  status: SoftwareTool["status"],
  ecosystems: SoftwareTool["ecosystems"],
  website: string,
  docs: string,
  github: string | undefined,
  knowledgeIds: string[],
  caseIds?: string[],
  iconSlug?: string,
  brandColor?: string,
]): SoftwareTool => {
  const [slug, name, category, summary, useCase, difficulty, status, ecosystems, website, docs, github, knowledgeIds, caseIds = [], iconSlug, brandColor] = args;
  return { slug, name, category, summary, useCase, difficulty, status, ecosystems, website, docs, github, knowledgeIds, caseIds, iconSlug, brandColor };
};

export const softwareTools: SoftwareTool[] = [
  tool("gcc", "GCC", "compiler-build", "GNU 编译器套件。", "构建 C/C++、OpenMP 与大量 Linux/HPC 软件。", "beginner", "active", ["linux", "cross-platform"], "https://gcc.gnu.org/", "https://gcc.gnu.org/onlinedocs/", "https://gcc.gnu.org/git.html", ["compiler", "abi"], ["c-socket-echo", "openmp-parallel-reduction", "mpi-first-message"], "gnu", "#a42e2b"),
  tool("clang", "Clang", "compiler-build", "LLVM 体系中的 C/C++ 前端。", "获得清晰诊断、静态分析和现代工具链集成。", "intermediate", "active", ["cross-platform"], "https://clang.llvm.org/", "https://clang.llvm.org/docs/", "https://github.com/llvm/llvm-project", ["compiler", "abi"], [], "llvm", "#5c6bc0"),
  tool("llvm", "LLVM", "compiler-build", "模块化编译器基础设施。", "构建优化器、代码生成器与异构编译栈。", "advanced", "active", ["cross-platform"], "https://llvm.org/", "https://llvm.org/docs/", "https://github.com/llvm/llvm-project", ["compiler", "computer-architecture"], [], "llvm", "#262d3a"),
  tool("nvcc", "NVCC", "compiler-build", "CUDA C++ 编译驱动。", "分离并编译主机与设备代码。", "intermediate", "active", ["nvidia", "linux"], "https://developer.nvidia.com/cuda-compiler-driver-nvcc", "https://docs.nvidia.com/cuda/cuda-compiler-driver-nvcc/", undefined, ["compiler", "cuda"], ["cuda-vector-add"], "nvidia", "#76b900"),
  tool("cmake", "CMake", "compiler-build", "跨平台构建配置生成器。", "描述目标、依赖和平台差异。", "beginner", "active", ["cross-platform"], "https://cmake.org/", "https://cmake.org/cmake/help/latest/", "https://github.com/Kitware/CMake", ["build-system"], ["openmp-parallel-reduction", "mpi-first-message", "cuda-vector-add"], "cmake", "#064f8c"),
  tool("make", "Make", "compiler-build", "基于依赖规则的经典构建工具。", "理解增量构建与传统 HPC 项目。", "beginner", "mature", ["linux", "cross-platform"], "https://www.gnu.org/software/make/", "https://www.gnu.org/software/make/manual/", "https://git.savannah.gnu.org/cgit/make.git", ["build-system"], [], "gnu", "#7a6248"),
  tool("ninja", "Ninja", "compiler-build", "面向速度的小型构建执行器。", "执行 CMake 等生成的大规模构建图。", "intermediate", "active", ["cross-platform"], "https://ninja-build.org/", "https://ninja-build.org/manual.html", "https://github.com/ninja-build/ninja", ["build-system"], [], "ninja", "#4f87c2"),

  tool("openmp", "OpenMP", "parallel", "共享内存并行编程标准。", "用指令并行化循环、任务和归约。", "beginner", "active", ["cross-platform"], "https://www.openmp.org/", "https://www.openmp.org/specifications/", "https://github.com/OpenMP/Examples", ["shared-memory", "openmp"], ["openmp-parallel-reduction"], undefined, "#f5a623"),
  tool("mpi", "MPI", "parallel", "消息传递接口标准。", "编写可跨进程、跨节点运行的并行程序。", "intermediate", "active", ["cross-platform"], "https://www.mpi-forum.org/", "https://www.mpi-forum.org/docs/", undefined, ["distributed-memory", "mpi", "collectives"], ["mpi-first-message", "ring-allreduce-simulator"], undefined, "#6b8afd"),
  tool("openmpi", "Open MPI", "parallel", "广泛使用的 MPI 实现。", "在研究和生产集群运行 MPI 作业。", "intermediate", "active", ["linux", "cross-platform"], "https://www.open-mpi.org/", "https://docs.open-mpi.org/", "https://github.com/open-mpi/ompi", ["mpi"], ["mpi-first-message"], undefined, "#4665a8"),
  tool("mpich", "MPICH", "parallel", "高性能、可移植的 MPI 实现。", "学习标准行为并支撑多个厂商 MPI。", "intermediate", "active", ["linux", "cross-platform"], "https://www.mpich.org/", "https://www.mpich.org/documentation/guides/", "https://github.com/pmodels/mpich", ["mpi"], ["mpi-first-message"], undefined, "#dc6b2f"),

  tool("cuda", "CUDA", "gpu", "NVIDIA GPU 计算平台。", "开发 Kernel、调用加速库并管理设备。", "intermediate", "active", ["nvidia", "linux"], "https://developer.nvidia.com/cuda-zone", "https://docs.nvidia.com/cuda/", "https://github.com/NVIDIA/cuda-samples", ["gpu-architecture", "cuda", "gpu-memory"], ["cuda-vector-add"], "nvidia", "#76b900"),
  tool("rocm", "ROCm", "gpu", "AMD 开源 GPU 计算平台。", "在 AMD GPU 上开发 AI 与 HPC 工作负载。", "advanced", "active", ["amd", "linux"], "https://www.amd.com/en/products/software/rocm.html", "https://rocm.docs.amd.com/", "https://github.com/ROCm/ROCm", ["gpu-architecture", "kernel"], [], "amd", "#ed1c24"),
  tool("oneapi", "oneAPI", "gpu", "Intel 跨架构开发工具栈。", "面向 CPU、GPU 与加速器统一开发。", "advanced", "active", ["intel", "linux", "cross-platform"], "https://www.intel.com/content/www/us/en/developer/tools/oneapi/overview.html", "https://www.intel.com/content/www/us/en/developer/tools/oneapi/documentation.html", "https://github.com/oneapi-src", ["gpu-architecture", "compiler"], [], "intel", "#0068b5"),
  tool("triton", "Triton", "gpu", "面向 GPU Kernel 的 Python DSL 与编译器。", "快速编写接近手工 CUDA 性能的自定义算子。", "advanced", "active", ["nvidia", "amd", "linux"], "https://triton-lang.org/", "https://triton-lang.org/main/index.html", "https://github.com/triton-lang/triton", ["kernel", "compiler"], [], undefined, "#9d7cf4"),

  tool("nccl", "NCCL", "communication", "NVIDIA GPU 集合通信库。", "执行 AllReduce、Broadcast 等多 GPU 通信。", "advanced", "active", ["nvidia", "linux"], "https://developer.nvidia.com/nccl", "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/", "https://github.com/NVIDIA/nccl", ["collectives", "topology", "nccl"], ["ring-allreduce-simulator"], "nvidia", "#76b900"),
  tool("gloo", "Gloo", "communication", "面向机器学习的集合通信库。", "作为 PyTorch CPU 或部分 GPU 通信后端。", "advanced", "mature", ["cross-platform", "linux"], "https://github.com/facebookincubator/gloo", "https://github.com/facebookincubator/gloo/tree/main/docs", "https://github.com/facebookincubator/gloo", ["collectives", "nccl"], ["ring-allreduce-simulator"], undefined, "#5b8def"),
  tool("ucx", "UCX", "communication", "统一高性能通信抽象。", "连接 RDMA、共享内存、GPU 与 MPI 运行时。", "advanced", "active", ["linux", "nvidia", "amd"], "https://openucx.org/", "https://openucx.readthedocs.io/", "https://github.com/openucx/ucx", ["interconnect", "rdma"], [], undefined, "#5da399"),
  tool("libfabric", "libfabric", "communication", "OpenFabrics Interfaces 通信框架。", "为 HPC 中间件提供 Fabric 抽象。", "advanced", "active", ["linux"], "https://ofiwg.github.io/libfabric/", "https://ofiwg.github.io/libfabric/main/", "https://github.com/ofiwg/libfabric", ["networking", "interconnect", "rdma"], [], undefined, "#8557b5"),
  tool("horovod", "Horovod", "communication", "早期流行的分布式深度学习框架。", "理解基于集合通信封装多框架训练的历史路径。", "advanced", "legacy", ["linux", "nvidia"], "https://horovod.ai/", "https://horovod.readthedocs.io/", "https://github.com/horovod/horovod", ["distributed-training", "collectives"], [], undefined, "#ef6f6c"),

  tool("pytorch", "PyTorch", "framework", "主流张量与深度学习框架。", "开发模型、算子、训练与分布式系统。", "beginner", "active", ["cross-platform", "nvidia", "amd"], "https://pytorch.org/", "https://docs.pytorch.org/", "https://github.com/pytorch/pytorch", ["pytorch", "distributed-training", "ddp"], [], "pytorch", "#ee4c2c"),
  tool("tensorflow", "TensorFlow", "framework", "端到端机器学习框架。", "构建训练、数据和部署流水线。", "intermediate", "active", ["cross-platform", "nvidia"], "https://www.tensorflow.org/", "https://www.tensorflow.org/api_docs", "https://github.com/tensorflow/tensorflow", ["pytorch", "distributed-training"], [], "tensorflow", "#ff6f00"),
  tool("jax", "JAX", "framework", "可组合变换与 XLA 加速的数组系统。", "研究自动微分、编译和 SPMD 并行。", "advanced", "active", ["cross-platform", "nvidia", "amd"], "https://jax.dev/", "https://docs.jax.dev/", "https://github.com/jax-ml/jax", ["pytorch", "compiler"], [], "jax", "#5a8dee"),

  tool("tensorrt", "TensorRT", "operator-inference", "NVIDIA 高性能推理 SDK。", "优化计算图、精度和执行引擎。", "advanced", "active", ["nvidia", "linux"], "https://developer.nvidia.com/tensorrt", "https://docs.nvidia.com/deeplearning/tensorrt/", "https://github.com/NVIDIA/TensorRT", ["inference-engine", "operator-library"], [], "nvidia", "#76b900"),
  tool("cudnn", "cuDNN", "operator-inference", "NVIDIA 深度神经网络加速库。", "提供卷积、Attention 等优化算子。", "advanced", "active", ["nvidia", "linux"], "https://developer.nvidia.com/cudnn", "https://docs.nvidia.com/deeplearning/cudnn/", "https://github.com/NVIDIA/cudnn-frontend", ["operator-library", "kernel"], [], "nvidia", "#76b900"),
  tool("cublas", "cuBLAS", "operator-inference", "NVIDIA GPU 线性代数库。", "执行 GEMM 与 BLAS 运算。", "advanced", "active", ["nvidia", "linux"], "https://developer.nvidia.com/cublas", "https://docs.nvidia.com/cuda/cublas/", undefined, ["operator-library", "kernel"], [], "nvidia", "#76b900"),
  tool("cutlass", "CUTLASS", "operator-inference", "CUDA C++ 模板化线性代数组件。", "研究和构建高性能 GEMM 与融合算子。", "advanced", "active", ["nvidia", "linux"], "https://developer.nvidia.com/cutlass", "https://docs.nvidia.com/cutlass/", "https://github.com/NVIDIA/cutlass", ["operator-library", "kernel"], ["cuda-vector-add"], "nvidia", "#76b900"),
  tool("onednn", "oneDNN", "operator-inference", "跨架构深度学习性能库。", "为 CPU 与部分加速器提供优化算子。", "advanced", "active", ["intel", "cross-platform"], "https://www.intel.com/content/www/us/en/developer/tools/oneapi/onednn.html", "https://uxlfoundation.github.io/oneDNN/", "https://github.com/uxlfoundation/oneDNN", ["operator-library", "kernel"], [], "intel", "#0068b5"),
  tool("vllm", "vLLM", "operator-inference", "面向 LLM 的高吞吐推理与服务引擎。", "研究 PagedAttention、连续批处理和 KV Cache。", "advanced", "active", ["nvidia", "amd", "linux"], "https://vllm.ai/", "https://docs.vllm.ai/", "https://github.com/vllm-project/vllm", ["inference-engine", "serving"], [], undefined, "#61a8ff"),
  tool("tensorrt-llm", "TensorRT-LLM", "operator-inference", "NVIDIA LLM 推理优化栈。", "构建量化、并行和高吞吐 LLM 服务。", "advanced", "active", ["nvidia", "linux"], "https://developer.nvidia.com/tensorrt-llm", "https://nvidia.github.io/TensorRT-LLM/", "https://github.com/NVIDIA/TensorRT-LLM", ["inference-engine", "serving", "model-parallelism"], [], "nvidia", "#76b900"),

  tool("docker", "Docker", "environment", "容器镜像与运行时生态。", "封装可复现实验和开发环境。", "beginner", "active", ["cross-platform", "linux", "cloud-native"], "https://www.docker.com/", "https://docs.docker.com/", "https://github.com/docker", ["linux", "filesystem"], ["c-socket-echo"], "docker", "#2496ed"),
  tool("apptainer", "Apptainer", "environment", "面向 HPC 的容器系统。", "在共享集群以非特权方式运行容器工作负载。", "intermediate", "active", ["linux"], "https://apptainer.org/", "https://apptainer.org/docs/", "https://github.com/apptainer/apptainer", ["linux", "scheduler"], [], undefined, "#1b5e80"),
  tool("conda", "Conda", "environment", "跨平台包与环境管理器。", "隔离 Python、原生库和 CUDA 依赖。", "beginner", "mature", ["cross-platform"], "https://conda.org/", "https://docs.conda.io/", "https://github.com/conda/conda", ["python", "build-system"], [], "anaconda", "#44a833"),
  tool("micromamba", "Micromamba", "environment", "轻量高速的 Conda 兼容客户端。", "在容器与 CI 中创建可复现环境。", "beginner", "active", ["cross-platform"], "https://mamba.readthedocs.io/", "https://mamba.readthedocs.io/en/latest/user_guide/micromamba.html", "https://github.com/mamba-org/mamba", ["python", "build-system"], [], undefined, "#88b04b"),

  tool("nsight-systems", "Nsight Systems", "observability", "跨 CPU、GPU、网络的系统时间线分析器。", "定位 GPU 空闲、同步和通信等待。", "advanced", "active", ["nvidia", "linux"], "https://developer.nvidia.com/nsight-systems", "https://docs.nvidia.com/nsight-systems/", undefined, ["gpu-profiling", "observability"], ["cuda-vector-add"], "nvidia", "#76b900"),
  tool("nsight-compute", "Nsight Compute", "observability", "CUDA Kernel 性能分析器。", "分析访存、占用率和硬件计数器。", "advanced", "active", ["nvidia", "linux"], "https://developer.nvidia.com/nsight-compute", "https://docs.nvidia.com/nsight-compute/", undefined, ["gpu-profiling", "roofline"], ["cuda-vector-add"], "nvidia", "#76b900"),
  tool("perf", "perf", "observability", "Linux 内核性能分析工具。", "采样 CPU、调用栈和硬件事件。", "intermediate", "active", ["linux"], "https://perf.wiki.kernel.org/", "https://perf.wiki.kernel.org/index.php/Tutorial", "https://git.kernel.org/pub/scm/linux/kernel/git/perf/perf-tools-next.git/", ["profiling", "observability"], ["openmp-parallel-reduction"], undefined, "#d6b04b"),
  tool("vtune", "Intel VTune", "observability", "CPU 与系统性能分析器。", "定位热点、并发和内存瓶颈。", "advanced", "active", ["intel", "linux", "cross-platform"], "https://www.intel.com/content/www/us/en/developer/tools/oneapi/vtune-profiler.html", "https://www.intel.com/content/www/us/en/docs/vtune-profiler/user-guide/current/overview.html", undefined, ["profiling", "numa"], [], "intel", "#0068b5"),
  tool("prometheus", "Prometheus", "observability", "时序指标采集与查询系统。", "监控训练、推理和集群服务。", "intermediate", "active", ["linux", "cloud-native"], "https://prometheus.io/", "https://prometheus.io/docs/", "https://github.com/prometheus/prometheus", ["observability", "serving"], [], "prometheus", "#e6522c"),
  tool("grafana", "Grafana", "observability", "指标、日志和 Trace 可视化平台。", "构建跨层诊断仪表板。", "beginner", "active", ["cross-platform", "cloud-native"], "https://grafana.com/", "https://grafana.com/docs/grafana/latest/", "https://github.com/grafana/grafana", ["observability", "serving"], [], "grafana", "#f46800"),

  tool("slurm", "Slurm", "scheduler", "HPC 工作负载与资源管理器。", "排队、放置并运行多节点批处理任务。", "intermediate", "active", ["linux"], "https://www.schedmd.com/slurm/", "https://slurm.schedmd.com/documentation.html", "https://github.com/SchedMD/slurm", ["scheduler", "slurm"], [], undefined, "#3c8dbc"),
  tool("kubernetes", "Kubernetes", "scheduler", "容器编排与声明式控制平台。", "构建训练、推理和平台控制面。", "intermediate", "active", ["cloud-native", "linux"], "https://kubernetes.io/", "https://kubernetes.io/docs/", "https://github.com/kubernetes/kubernetes", ["scheduler", "kubernetes", "serving"], [], "kubernetes", "#326ce5"),
  tool("ray", "Ray", "scheduler", "面向 Python 与 AI 的分布式计算框架。", "编排训练、数据与推理工作负载。", "intermediate", "active", ["cross-platform", "cloud-native"], "https://www.ray.io/", "https://docs.ray.io/", "https://github.com/ray-project/ray", ["distributed-systems", "scheduler"], [], "ray", "#028cf0"),
  tool("volcano", "Volcano", "scheduler", "Kubernetes 原生批处理调度系统。", "提供 Gang Scheduling、队列和异构资源能力。", "advanced", "active", ["cloud-native", "linux"], "https://volcano.sh/", "https://volcano.sh/en/docs/", "https://github.com/volcano-sh/volcano", ["scheduler", "kubernetes"], [], undefined, "#4d83ff"),
];

