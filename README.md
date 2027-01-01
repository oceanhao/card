<div id="card" align="center">
  <a href="https://card.fayo.ai/">
    <img src="banner.png" alt="CARD — Code-as-Representation Distillation" width="720">
  </a>
  <p>
    <a href="https://card.fayo.ai/"><b>card.fayo.ai</b></a> · English · <a href="#中文">中文</a>
  </p>
</div>

---

**CARD** (**C**ode-**a**s-**R**epresentation **D**istillation) treats executable code and neural networks as equivalent representations of functions.

- **Code as Representation** — We fit and distill the representations learned by neural networks into executable code, then iteratively compress the code structure itself.
- **Distilling the Products of Intelligence** — Compact code does not replace foundation models; it crystallizes their output. Fitting fidelity and compression depth are bounded directly by the intelligence ceiling of foundation models—high-ceiling general intelligence remains the ultimate engine.
- **Extreme Compression, Ultra-Real-Time** — Collapsing dense weights into byte- and kilobyte-scale native code yields microsecond-to-millisecond deterministic execution, built for high-frequency embodied control and on-device spatial intelligence.

### Frontier

- **Proven:** 3D geometry, visual perception, multi-agent game-theoretic control, and embodied dynamics.
- **Bottleneck:** NLP—where structural reasoning is entangled with high-entropy lexical and world knowledge.
- **In Progress:** Testing whether this paradigm can scale the mountain of NLP within fundamental information-theoretic bounds.

### Benchmarks

All demos run 100% locally in the browser (`View code` inspects the distilled core).

| Demo | Essence | Core | Performance | Live |
| :--- | :--- | :---: | :--- | :--- |
| **XYZoo** | 3D Geometric Prior | `163.33 KB` | `153,600` pts · `~280 ms` | [card.fayo.ai/xyzoo](https://card.fayo.ai/xyzoo/) |
| **Parking** | End-to-End RGB Visual Control | `7,896 B` | `99.82%` (558 rounds) · 4×RGB | [card.fayo.ai/parking](https://card.fayo.ai/parking/) |
| **LIBERO** | Long-Horizon Manipulation | `2,964 B` | `97.10%` (40×50) · `< 0.1 ms`/step | [card.fayo.ai/libero](https://card.fayo.ai/libero/) |
| **Humanoid** | High-DoF Whole-Body Dynamics | `991 B` | `9,027` / `9,182` mean return | [card.fayo.ai/humanoid](https://card.fayo.ai/humanoid/) |
| **QuickDraw** | Sequential Generative Modeling | `4,096 B` | `80.06%` (7,500 sketches) | [card.fayo.ai/quickdraw](https://card.fayo.ai/quickdraw/) |
| **Animated Drawings** | Visual Structure Parsing | `8,188 B` | `79.53%` PCK@0.10 (1,024) | [card.fayo.ai/animated-drawings](https://card.fayo.ai/animated-drawings/) |
| **Rocket Chairs** | Multi-Agent Game & Control | `825 B` | `99.68%` (5,000 rounds) | [card.fayo.ai/rocket-chairs](https://card.fayo.ai/rocket-chairs/) |
| **InHand** | Contact-Rich Dexterity | `853 B` | 12 objects · real-time MuJoCo | [card.fayo.ai](https://card.fayo.ai/) |
| **`???`** | NLP | `???` | `???` | `???` |

---

## 中文

[English](#card) · 中文

**CARD（Code-as-Representation Distillation）** 将可执行代码与神经网络等价地视为函数表征。

- **代码即表征** — 用代码拟合并蒸馏神经网络习得的表征，再持续压缩代码结构本身。
- **蒸馏“智能的产物”** — 极简代码不是对大模型的替代，而是智能结晶出的产物。拟合精度与压缩极限直接取决于背后的智能高度——基础模型高上限的智能，永远是决定一切的根基。
- **极致压缩与超高实时性** — 将稠密权重压缩为字节至 KB 级原生代码，实现微秒至毫秒级确定性执行，契合具身高频控制与端侧空间智能等超高实时场景。

### 边界与探索

- **已验证**：三维几何、视觉感知、多智能体博弈与具身动力学控制。
- **当前瓶颈**：NLP（推理结构与高熵词汇、长尾世界知识深度耦合）。
- **正在攻关**：在信息论上限壁垒之内，尝试用同一范式攻克 NLP 这座高山。

### 能力矩阵

所有项目均在浏览器本地直接运行（点击页面 `View code` 查看蒸馏后的核心代码）。

| 项目 | 本质问题 | 核心体积 | 实测性能 | 在线体验 |
| :--- | :--- | :---: | :--- | :--- |
| **XYZoo** | 三维几何先验 | `163.33 KB` | `153,600` 点 · `~280 ms` | [card.fayo.ai/xyzoo](https://card.fayo.ai/xyzoo/) |
| **Parking** | 端到端 RGB 视觉控制 | `7,896 B` | `99.82%` (558 局) · 4×RGB | [card.fayo.ai/parking](https://card.fayo.ai/parking/) |
| **LIBERO** | 长程具身操作 | `2,964 B` | `97.10%` (40×50) · `< 0.1 ms`/步 | [card.fayo.ai/libero](https://card.fayo.ai/libero/) |
| **Humanoid** | 高维全身动力学 | `991 B` | `9,027` / `9,182` 平均回报 | [card.fayo.ai/humanoid](https://card.fayo.ai/humanoid/) |
| **QuickDraw** | 序列生成建模 | `4,096 B` | `80.06%` (7,500 张草图) | [card.fayo.ai/quickdraw](https://card.fayo.ai/quickdraw/) |
| **Animated Drawings** | 视觉结构解析 | `8,188 B` | `79.53%` PCK@0.10 (1,024) | [card.fayo.ai/animated-drawings](https://card.fayo.ai/animated-drawings/) |
| **Rocket Chairs** | 多智能体博弈与控制 | `825 B` | `99.68%` (5,000 局) | [card.fayo.ai/rocket-chairs](https://card.fayo.ai/rocket-chairs/) |
| **InHand** | 富接触灵巧操控 | `853 B` | 12 种几何体 · 实时物理仿真 | [card.fayo.ai](https://card.fayo.ai/) |
| **`???`** | NLP | `???` | `???` | `???` |
