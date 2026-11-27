/* Product demo interactions — illustrative only; no live camera/API is connected. */
(() => {
  const capabilityData = {
    factory: {
      kicker: "INDUSTRIAL SAFETY / 01",
      title: "生产现场安全识别",
      description: "识别 PPE 穿戴、危险区域进入、高危作业与人车混行等风险，结合规则配置进行分级提醒。",
      points: ["安全帽、反光衣等 PPE 合规检测", "危险区域、违规操作与高危作业监管", "异常事件记录与安全管理闭环"],
      image: "assets/images/factory-ppe.avif",
      alt: "工厂现场 PPE 智能识别示意画面",
      status: "PPE 合规 · 危险区域 · 高危作业",
      link: "pages/solutions.html#factory",
      linkText: "查看工业安全方案"
    },
    quality: {
      kicker: "INDUSTRIAL QUALITY / 02",
      title: "产线质量视觉检测",
      description: "面向外观、装配与包装环节识别缺陷，并关联产品批次、工位与质量标准，辅助追溯异常工序。",
      points: ["划痕、裂纹、破损、污渍等外观缺陷", "零件缺失、装反、错位与装配异常", "包装标签、数量、型号与 OCR 检测"],
      image: "assets/images/quality-defect.avif",
      alt: "工业产品外观缺陷检测示意画面",
      status: "外观缺陷 · 装配检测 · 包装校验",
      link: "pages/solutions.html#quality",
      linkText: "查看工业质检方案"
    },
    warehouse: {
      kicker: "SMART LOGISTICS / 03",
      title: "仓储物流安全管理",
      description: "识别货物、货架、叉车、人员与通道状态，并可结合 WMS 库位信息判断错放、异常堆放等问题。",
      points: ["叉车超速、禁区进入与人车接近预警", "货架倾斜、货物倒塌与通道占用识别", "视频事件与 WMS 库位信息交叉核对"],
      image: "assets/images/warehouse-tracking.avif",
      alt: "仓储物流智能识别示意画面",
      status: "叉车安全 · 货位异常 · 通道管理",
      link: "pages/solutions.html#warehouse",
      linkText: "查看仓储物流方案"
    },
    personnel: {
      kicker: "PEOPLE SAFETY / 04",
      title: "人员异常行为识别",
      description: "围绕人员活动与行为变化进行分析，识别入侵、徘徊、聚集、跌倒等异常情况并触发分级处置。",
      points: ["非法入侵、越界、翻越与长时间逗留", "打架、推搡、奔跑、倒地与异常静止", "风险等级评估、通知与事件记录"],
      image: "assets/images/personnel-surveillance.avif",
      alt: "人员安全智能识别示意画面",
      status: "入侵行为 · 异常活动 · 风险告警",
      link: "pages/solutions.html#personnel",
      linkText: "查看人员安全方案"
    }
  };
  const capabilityTabs = document.querySelectorAll("[data-capability]");
  const capabilityEls = {
    kicker: document.getElementById("capability-kicker"),
    title: document.getElementById("capability-title"),
    description: document.getElementById("capability-description"),
    points: document.getElementById("capability-points"),
    image: document.getElementById("capability-image"),
    status: document.getElementById("capability-status-text"),
    link: document.getElementById("capability-link")
  };
  const setCapability = (key) => {
    const item = capabilityData[key];
    if (!item || !capabilityEls.title) return;
    capabilityTabs.forEach((tab) => {
      const active = tab.dataset.capability === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    capabilityEls.kicker.textContent = item.kicker;
    capabilityEls.title.textContent = item.title;
    capabilityEls.description.textContent = item.description;
    capabilityEls.points.replaceChildren(...item.points.map((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      return li;
    }));
    capabilityEls.image.src = item.image;
    capabilityEls.image.alt = item.alt;
    capabilityEls.status.textContent = item.status;
    capabilityEls.link.href = item.link;
    capabilityEls.link.firstChild.textContent = item.linkText + " ";
  };
  capabilityTabs.forEach((tab) => tab.addEventListener("click", () => setCapability(tab.dataset.capability)));

  const workflowData = [
    {index:"STEP 01 / PERCEPTION",title:"多源数据实时感知",description:"接入摄像头视频流，并融合 IoT 传感器与业务系统数据，发现人员、设备、环境中的异常信号。",output:"输入：视频流 / IoT / 业务数据"},
    {index:"STEP 02 / UNDERSTANDING",title:"识别目标并理解场景",description:"结合目标检测、行为识别、时序分析与场景上下文，判断事件是什么、发生在哪里，以及是否属于异常。",output:"分析：目标 / 行为 / 场景上下文"},
    {index:"STEP 03 / DECISION",title:"评估风险并匹配策略",description:"结合风险等级、业务规则、人员权限与历史信息，选择告警、跟踪、通知或业务联动等处置策略。",output:"决策：风险等级 / 处置策略"},
    {index:"STEP 04 / EXECUTION",title:"联动处置并形成反馈",description:"执行告警推送、设备联动或工单流程，记录处置结果并反馈到事件闭环。具体动作由接入的业务系统与授权决定。",output:"输出：告警 / 联动 / 工单 / 处置记录"}
  ];
  const workflowTabs = document.querySelectorAll("[data-workflow-step]");
  const workflowEls = {
    index:document.getElementById("workflow-index"),
    title:document.getElementById("workflow-title"),
    description:document.getElementById("workflow-description"),
    output:document.getElementById("workflow-output-label")
  };
  const setWorkflow = (step) => {
    const item = workflowData[step];
    if (!item || !workflowEls.title) return;
    workflowTabs.forEach((tab) => {
      const active = Number(tab.dataset.workflowStep) === step;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    workflowEls.index.textContent = item.index;
    workflowEls.title.textContent = item.title;
    workflowEls.description.textContent = item.description;
    workflowEls.output.textContent = item.output;
  };
  workflowTabs.forEach((tab) => tab.addEventListener("click", () => setWorkflow(Number(tab.dataset.workflowStep))));
})();
