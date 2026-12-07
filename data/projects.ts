export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  year: string;
  venue?: string;
  status?: "Published" | "Submitted" | "Deployed" | "Open-Source";
  link?: ProjectLink;
  metrics?: ProjectMetric[];
}

export const projects: Project[] = [
  {
    name: "FLARE — Agentic Hardware Security Verification",
    tagline: "EDA + AI · Multi-agent LLM workflow for formal hardware security verification",
    description:
      "Architected an EDA + AI LLM agentic workflow integrating multi-agent reasoning with commercial formal EDA tooling (Cadence JasperGold) and AST static analysis. Automates threat modeling, SystemVerilog Assertion (SVA) synthesis, and feedback-driven verification closure across 11 OpenTitan IPs—achieving high security coverage under strict IP-confidentiality bounds.",
    tags: ["EDA + AI", "Agentic Workflows", "Cadence JasperGold", "SVA", "OpenTitan", "Python"],
    year: "2026–2027",
    venue: "DAC 2027 (Submitted)",
    status: "Submitted",
    link: { label: "Read paper overview", href: "/work/flare" },
    metrics: [
      { value: "82.3%", label: "White-box coverage" },
      { value: "7.75%", label: "Avg. RTL disclosed" },
      { value: "92.8%", label: "Formal proof rate" },
    ],
  },
  {
    name: "DriverHammer & DRAM Fault Injection Framework",
    tagline: "Circuit-to-system DRAM RowHammer fault characterization",
    description:
      "Built a cross-layer Xyce SPICE (22 nm PTM) and gem5–DRAMsim3 fault-injection framework characterizing covert wordline-driver RowHammer amplification across temperature, activation timing, and six RowHammer defenses.",
    tags: ["Xyce / SPICE", "gem5", "DRAMsim3", "RowHammer", "Python"],
    year: "2026",
    venue: "IEEE HOST 2026 (23%)",
    status: "Published",
    metrics: [
      { value: "27.1%", label: "Threshold reduction" },
      { value: "6", label: "Defenses evaluated" },
    ],
  },
  {
    name: "PoolSpy — GPU Memory Security",
    tagline: "In-process model-weight theft & scrub-on-free mitigation",
    description:
      "Designed an in-process model-weight theft attack on NVIDIA Jetson AGX Orin exploiting deterministic tensor placement in PyTorch's CUDA caching allocator across eight CNN and Transformer models, plus a scrub-on-free mitigation eliminating recovery at under 1% overhead.",
    tags: ["CUDA", "PyTorch", "Jetson AGX Orin", "GPU Security", "Allocator"],
    year: "2026",
    venue: "DATE (In Prep.)",
    status: "Submitted",
    metrics: [
      { value: "100%", label: "Bit-exact recovery" },
      { value: "< 1%", label: "Mitigation overhead" },
    ],
  },
  {
    name: "SentinelEdge",
    tagline: "Real-time adversarial-thermal defense for embedded SoCs",
    description:
      "On-device telemetry monitor for NVIDIA Jetson AGX Orin fusing power, frequency, voltage, temperature, and utilization signals into a PyTorch/CUDA Transformer–MLP fault detector that mitigates thermal attacks in real time.",
    tags: ["PyTorch", "CUDA", "Jetson AGX Orin", "Edge AI", "Transformer"],
    year: "2026",
    venue: "ACM TECS",
    status: "Published",
    link: { label: "DOI: 10.1145/3802543", href: "https://doi.org/10.1145/3802543" },
    metrics: [
      { value: "0.044 ms", label: "Inference latency" },
      { value: "0.90", label: "F1-score" },
      { value: "-14.5°C", label: "Peak temp. drop" },
    ],
  },
  {
    name: "RTL Design & Verification IP Suite",
    tagline: "Class-based SystemVerilog & SVA testbenches for standard IPs",
    description:
      "Implemented and verified UART, SPI, FIFO, D flip-flop, and bus-memory interfaces (APB, AXI, AHB, Wishbone) in SystemVerilog with OOP testbenches, constrained-random stimulus, and SVA. Structured for reuse as undergraduate verification lab material.",
    tags: ["SystemVerilog", "SVA", "Aldec Riviera-PRO", "AXI / APB / AHB", "Python"],
    year: "2025",
    venue: "CREO Lab",
    status: "Open-Source",
    link: { label: "GitHub", href: "https://github.com/Mehdi-0093" },
  },
  {
    name: "CREO Edge Testbed & H100 GPU Cluster",
    tagline: "Multi-node edge-AI testbed and shared NVIDIA H100 HPC infrastructure",
    description:
      "Deployed an isolated-subnet edge-AI testbed (NVIDIA Jetson, Xilinx FPGA) for reproducible fault-injection experiments and led deployment of CoST's first shared NVIDIA H100 GPU cluster with Docker, Singularity, SLURM, and RBAC.",
    tags: ["NVIDIA H100", "SLURM", "Docker / Singularity", "Linux", "Jetson / FPGA"],
    year: "2026",
    venue: "CREO Lab & CoST, NC A&T",
    status: "Deployed",
  },
  {
    name: "Thermal Attack Modeling (Matter, iThermTroj, THERMAP)",
    tagline: "Multi-stage & intermittent thermal Trojans in MPSoCs and 3D-HBM",
    description:
      "Modeled multi-stage adaptive (Matter) and intermittent (iThermTroj) thermal Trojan attacks on MPSoCs and thermal interference vulnerabilities in 3D-stacked High-Bandwidth Memory (THERMAP).",
    tags: ["MPSoC", "3D-HBM", "Thermal Security", "Hardware Trojans"],
    year: "2025–2026",
    venue: "ISQED / MWSCAS / MemSys",
    status: "Published",
    link: {
      label: "DOI: 10.1109/ISQED65160.2025.11014346",
      href: "https://doi.org/10.1109/ISQED65160.2025.11014346",
    },
  },
  {
    name: "LTD-Router",
    tagline: "Low-latency FPGA Network-on-Chip router architecture",
    description:
      "Designed and synthesized a low-latency, traffic-distributed FPGA-based NoC router using dedicated paths to reduce congestion and improve on-chip communication throughput.",
    tags: ["NoC", "FPGA", "Verilog / VHDL", "RTL"],
    year: "2018",
    venue: "IEEE ICEE",
    status: "Published",
    link: {
      label: "DOI: 10.1109/ICEE.2018.8472707",
      href: "https://doi.org/10.1109/ICEE.2018.8472707",
    },
  },
];
