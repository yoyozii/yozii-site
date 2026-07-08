const projects = [
  {
    id: "airjam",
    slug: "airjam",
    title: "AirJam Gesture Instrument",
    year: "2026",
    type: "Interaction System / Shared Project",
    summary:
      "我和队友共同完成的手势乐器项目，把摄像头识别到的手部动作映射为声音事件，让身体动作成为一种可演奏的界面。",
    stack: ["Python", "YOLO", "HandLandmarks", "WebSocket", "Interaction Design"],
    problem:
      "AirJam 想回答的问题很直接：如果不依赖键盘或实体乐器，人能不能只用手势完成一次轻量的音乐表达？项目关键不只是识别手势，而是把连续视觉信号变成稳定、可感知、低延迟的交互反馈。",
    role:
      "这是我和龚玟泽共同参与的项目。我关注手势、声音和界面反馈之间的关系，也把它看作一次从算法识别走向可体验原型的练习。",
    process:
      "系统可以拆成视觉识别、手势状态、事件路由和音频触发几层。网页里的交互台是这个逻辑的轻量表达：点击不同手势，会切换信号、乐器、说明和相关项目。",
    impact:
      "这个项目让我更具体地理解了 AI 交互系统的交付方式：模型输出必须被转译成稳定事件，用户也需要通过声音、视觉和状态变化知道系统理解了什么。",
    imageSlots: ["手势到声音的映射关系", "AirJam 交互台", "信号状态与反馈逻辑"],
    doodles: ["♪", "♫", "gtr"],
  },
  {
    id: "hotel-control",
    slug: "hotel-control",
    title: "Multilingual Hotel Device Control",
    year: "2026",
    type: "Embedded AI / Software Lead",
    summary:
      "基于 ESP32-S3 的多语言语音控制酒店设备系统，通过 MCP 协议与 MQTT 桥接大模型、传感器和执行器。",
    stack: ["ESP32-S3", "MCP", "MQTT", "OLED", "Aliyun", "Mini Program"],
    problem:
      "酒店设备控制需要把自然语言指令转成可靠的设备动作，同时让传感器状态、执行器反馈和远程控制入口保持同步。",
    role:
      "我负责软件端，编写温湿度、烟雾、光照传感器与执行器控制代码，并完成 OLED 显示、阿里云数据上传和小程序/网页控制界面。",
    process:
      "我把系统拆成设备采集、指令解析、协议桥接和界面反馈几部分，通过 MCP 与 MQTT 让大模型能参与中英文语音指令解析，并把结果落到真实设备动作里。",
    impact:
      "这个项目把大模型能力放进嵌入式控制闭环中，让语音交互不止停留在文本回答，而是能驱动传感器、执行器和前端界面一起工作。",
    imageSlots: ["设备控制链路", "传感器与执行器模块", "小程序/网页控制界面"],
    doodles: ["mic", "MCP", "chip"],
  },
  {
    id: "fingpt-credit",
    slug: "fingpt-credit",
    title: "FinGPT Synthetic Credit Risk Data",
    year: "2024",
    type: "Research / First Author",
    summary:
      "针对信贷风险评估中真实违约样本稀缺的问题，设计 FinGPT 合成数据增强流程，并完成多模型对比实验。",
    stack: ["FinGPT", "Random Forest", "Decision Tree", "KNN", "Credit Risk"],
    problem:
      "信贷风险建模常常面临违约样本不足、类别不平衡和真实金融数据获取困难的问题，这会影响模型在少数类上的判断能力。",
    role:
      "我作为独立第一作者完成方案设计、数据合成流程、多算法对比实验、论文撰写和评审修改，论文最终由 IEEE 出版并被 EI 收录。",
    process:
      "我使用 FinGPT 生成合成样本，围绕 LR、XGBoost 和 MLP 等模型比较增强前后的分类表现，并通过 AUC、F1 等指标分析合成数据的价值。",
    impact:
      "这段经历让我意识到 AI 不只是模型结构选择，数据能不能被合理构造、评估能不能解释清楚，同样决定系统是否可信。",
    imageSlots: ["合成数据流程", "模型对比实验", "论文结构与结论"],
    doodles: ["CSV", "F1", "risk"],
  },
  {
    id: "yolo-edge",
    slug: "yolo-edge",
    title: "YOLOv5 Tunnel Face Detection",
    year: "2024",
    type: "Computer Vision / Internship",
    summary:
      "围绕隧道掌子面目标检测完成数据整理、训练调参和结果验证，最终版本 mAP@0.5 达到 0.9947。",
    stack: ["YOLOv5", "PyTorch", "Bounding Box", "Data Cleaning", "Evaluation"],
    problem:
      "工业图像识别不仅要训练出模型，还要处理小样本、标注格式、现场泛化和边缘设备运行约束。",
    role:
      "我参与数据清洗、标注转换、训练参数调整、预测结果检查和训练日志整理。",
    process:
      "我围绕 YOLOv5 训练流程查看 train batch、validation prediction、confusion matrix 和 results.csv，比较不同 exp 版本的训练效果。",
    impact:
      "最终版本在验证集上取得 precision 0.9863、recall 1.0、mAP@0.5 0.9947，让我更完整地走过视觉模型从数据到结果验收的流程。",
    imageSlots: ["标注与数据增强", "训练与调参记录", "实时检测 Demo"],
    doodles: ["bbox", "ONNX", "lens"],
  },
  {
    id: "industry-data",
    slug: "industry-data",
    title: "Industry Research Data Analysis",
    year: "2023-2024",
    type: "Data Analysis / Internship",
    summary:
      "在证券公司实习期间，围绕消费电子与新能源方向完成行业研究、结构化数据清洗和可视化分析。",
    stack: ["Python", "SQL", "Financial Indicators", "Visualization"],
    problem:
      "行业研究需要把财务指标、竞争格局和产业信息整理成可判断的结构，而不只是收集材料。",
    role:
      "我独立撰写 3 份行业研究报告，协助完成结构化数据清洗、指标整理和可视化。",
    process:
      "我用 Python 与 SQL 处理数据，把公司、行业、财务指标和趋势判断组织到同一套分析框架中。",
    impact:
      "这段经历让我的工程兴趣多了一层业务视角：模型输出和数据分析最终都要服务于具体判断。",
    imageSlots: ["行业指标结构", "数据清洗流程", "可视化分析图"],
    doodles: ["SQL", "bar", "memo"],
  },
];

const gesturePresets = {
  pinch: {
    label: "Pinch",
    instrument: "Piano",
    color: "#f0b429",
    projectId: "airjam",
    message: "Pinch routes to Piano: a small motion becomes a discrete note event.",
  },
  fist: {
    label: "Fist",
    instrument: "Drum",
    color: "#d64532",
    projectId: "hotel-control",
    message: "Fist hits Drum: a command should be compact, clear, and executable.",
  },
  open: {
    label: "Open Palm",
    instrument: "Synth Pad",
    color: "#0e766d",
    projectId: "airjam",
    message: "Open Palm stretches into Synth Pad: the system turns a gesture signal into an audio event.",
  },
  point: {
    label: "Point",
    instrument: "Detector",
    color: "#2958a3",
    projectId: "yolo-edge",
    message: "Point inspects images: model output only matters when it survives real deployment.",
  },
  two: {
    label: "Two Fingers",
    instrument: "Risk Model",
    color: "#7a4cc2",
    projectId: "fingpt-credit",
    message: "Two Fingers compares samples: synthetic data helps reveal what the model can learn.",
  },
  route: {
    label: "Route",
    instrument: "Data View",
    color: "#c05746",
    projectId: "industry-data",
    message: "Route organizes evidence: data becomes useful when it supports a decision.",
  },
};

function getProjectDetail(idOrSlug) {
  return projects.find((project) => project.id === idOrSlug || project.slug === idOrSlug) || projects[0];
}

function getGesturePreset(gesture) {
  return gesturePresets[gesture] || gesturePresets.open;
}

function getProjectLink(project) {
  return `./projects/${project.slug}.html`;
}

function renderProject(project) {
  const focusTitle = document.querySelector("[data-focus-title]");
  const focusMeta = document.querySelector("[data-focus-meta]");
  const focusSummary = document.querySelector("[data-focus-summary]");
  const focusStack = document.querySelector("[data-focus-stack]");
  const focusDoodles = document.querySelector("[data-signal-doodles]");

  if (focusTitle) focusTitle.textContent = project.title;
  if (focusMeta) focusMeta.textContent = `${project.year} / ${project.type}`;
  if (focusSummary) focusSummary.textContent = project.summary;
  if (focusStack) {
    focusStack.innerHTML = project.stack.map((item) => `<span>${item}</span>`).join("");
  }
  if (focusDoodles) {
    focusDoodles.innerHTML = (project.doodles || [])
      .map((item, index) => `<span class="signal-doodle signal-doodle--${index + 1}">${item}</span>`)
      .join("");
  }
}

function renderGestureEvent(gesture) {
  const preset = getGesturePreset(gesture);
  const project = getProjectDetail(preset.projectId);
  const stage = document.querySelector("[data-stage]");
  const signal = document.querySelector("[data-signal]");
  const readout = document.querySelector("[data-readout]");
  const instrument = document.querySelector("[data-instrument]");
  const wave = document.querySelector("[data-wave]");

  document.documentElement.style.setProperty("--signal-color", preset.color);
  if (stage) stage.dataset.active = gesture;
  if (signal) signal.textContent = preset.label;
  if (readout) readout.textContent = preset.message;
  if (instrument) instrument.textContent = preset.instrument;
  if (wave) {
    wave.animate(
      [
        { transform: "scaleX(0.88)", opacity: 0.55 },
        { transform: "scaleX(1.08)", opacity: 0.95 },
        { transform: "scaleX(0.96)", opacity: 0.72 },
      ],
      { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
  }
  renderProject(project);
}

function renderProjectCards() {
  const grid = document.querySelector("[data-project-grid]");
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (project) => `
        <a class="build-card" href="${getProjectLink(project)}" data-project-card="${project.id}">
          <div class="build-card__year">${project.year}</div>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="build-card__open">Open detail</div>
        </a>
      `,
    )
    .join("");
}

function bindGestureControls() {
  const buttons = document.querySelectorAll("[data-gesture]");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const gesture = button.getAttribute("data-gesture") || "open";
      buttons.forEach((item) => item.removeAttribute("aria-pressed"));
      button.setAttribute("aria-pressed", "true");
      renderGestureEvent(gesture);
    });
  });
}

function renderImageSlots(project) {
  return project.imageSlots
    .map(
      (slot, index) => `
        <figure class="image-slot">
          <div class="image-slot__box">
            <span class="image-slot__index">${String(index + 1).padStart(2, "0")}</span>
            <span class="image-slot__shape"></span>
            <span class="image-slot__line"></span>
            <span class="image-slot__tag">${project.stack[index % project.stack.length]}</span>
          </div>
          <figcaption>${slot}</figcaption>
        </figure>
      `,
    )
    .join("");
}

function renderProjectNav(currentProject) {
  return projects
    .map(
      (project) => `
        <a class="${project.id === currentProject.id ? "is-active" : ""}" href="./${project.slug}.html">
          ${project.title}
        </a>
      `,
    )
    .join("");
}

function initProjectPage() {
  const slug = document.body.dataset.project;
  if (!slug) return;

  const project = getProjectDetail(slug);
  document.title = `${project.title} / 蔡沅希`;

  const title = document.querySelector("[data-project-title]");
  const meta = document.querySelector("[data-project-meta]");
  const summary = document.querySelector("[data-project-summary]");
  const stack = document.querySelector("[data-project-stack]");
  const imageSlots = document.querySelector("[data-image-slots]");
  const projectNav = document.querySelector("[data-project-nav]");
  const problem = document.querySelector("[data-project-problem]");
  const role = document.querySelector("[data-project-role]");
  const process = document.querySelector("[data-project-process]");
  const impact = document.querySelector("[data-project-impact]");

  if (title) title.textContent = project.title;
  if (meta) meta.textContent = `${project.year} / ${project.type}`;
  if (summary) summary.textContent = project.summary;
  if (stack) stack.innerHTML = project.stack.map((item) => `<span>${item}</span>`).join("");
  if (imageSlots) imageSlots.innerHTML = renderImageSlots(project);
  if (projectNav) projectNav.innerHTML = renderProjectNav(project);
  if (problem) problem.textContent = project.problem;
  if (role) role.textContent = project.role;
  if (process) process.textContent = project.process;
  if (impact) impact.textContent = project.impact;
}

function initHomePage() {
  if (!document.querySelector("[data-project-grid]")) return;
  renderProjectCards();
  bindGestureControls();
  renderGestureEvent("open");
}

initHomePage();
initProjectPage();
