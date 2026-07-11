const videoUrl = document.querySelector("#videoUrl");
const videoFile = document.querySelector("#videoFile");
const detectButton = document.querySelector("#detectButton");
const analyzeButton = document.querySelector("#analyzeButton");
const copyButton = document.querySelector("#copyButton");
const exportButton = document.querySelector("#exportButton");
const resetButton = document.querySelector("#resetButton");
const platformPill = document.querySelector("#platformPill");
const sourceSummary = document.querySelector("#sourceSummary");
const videoPreview = document.querySelector("#videoPreview");
const emptyPreview = document.querySelector("#emptyPreview");
const scriptOutput = document.querySelector("#scriptOutput");
const resultHint = document.querySelector("#resultHint");
const toast = document.querySelector("#toast");
const templateGrid = document.querySelector("#templateGrid");
const materialFiles = document.querySelector("#materialFiles");
const materialList = document.querySelector("#materialList");
const durationGroup = document.querySelector("#durationGroup");
const generateDraftButton = document.querySelector("#generateDraftButton");
const draftHint = document.querySelector("#draftHint");
const draftOutput = document.querySelector("#draftOutput");
const phoneTemplate = document.querySelector("#phoneTemplate");
const phoneScenes = document.querySelector("#phoneScenes");
const copyDraftButton = document.querySelector("#copyDraftButton");
const exportDraftButton = document.querySelector("#exportDraftButton");

let currentSource = {
  type: "empty",
  platform: "",
  label: "",
  fileName: "",
};
let selectedTemplate = "探店视频";
let selectedDuration = "15";
let uploadedMaterials = [];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function detectPlatform(url) {
  const value = url.toLowerCase();
  if (!value.trim()) return "等待输入";
  if (value.includes("douyin.com")) return "抖音";
  if (value.includes("xiaohongshu.com") || value.includes("xhslink.com")) return "小红书";
  if (value.includes("bilibili.com") || value.includes("b23.tv")) return "B站";
  if (value.includes("youtube.com") || value.includes("youtu.be")) return "YouTube";
  if (value.includes("kuaishou.com")) return "快手";
  if (value.includes("weibo.com")) return "微博";
  return "通用链接";
}

function updateSourceFromUrl() {
  const url = videoUrl.value.trim();
  if (!url && currentSource.type === "file") {
    platformPill.textContent = "本地上传";
    sourceSummary.textContent = `已上传：${currentSource.fileName}`;
    return;
  }
  const platform = detectPlatform(url);
  currentSource = {
    type: url ? "url" : "empty",
    platform,
    label: url,
    fileName: "",
  };
  platformPill.textContent = platform;
  sourceSummary.textContent = url
    ? `已识别为 ${platform}。原型阶段先展示模拟拆解结果，后续接入真实解析。`
    : "链接识别和视频上传结果会显示在这里。";
}

function handleUpload(file) {
  if (!file) return;
  const objectUrl = URL.createObjectURL(file);
  videoPreview.src = objectUrl;
  videoPreview.hidden = false;
  emptyPreview.hidden = true;
  currentSource = {
    type: "file",
    platform: "本地上传",
    label: file.name,
    fileName: file.name,
  };
  platformPill.textContent = "本地上传";
  sourceSummary.textContent = `已上传：${file.name}`;
  showToast("视频已载入预览");
}

function buildMockScript() {
  const platform = currentSource.platform || detectPlatform(videoUrl.value);
  const sourceName =
    currentSource.type === "file"
      ? currentSource.fileName
      : videoUrl.value.trim() || "示例视频";

  return `
    <h4>《${sourceName}》脚本拆解</h4>
    <p><strong>来源：</strong>${platform}</p>

    <h5>视频内容摘要</h5>
    <p>这条视频适合拆成“开场钩子 - 场景铺垫 - 细节证明 - 核心卖点 - 结尾引导”的结构。第一版原型先用模拟结果展示页面能力，后续接入真实 AI 后，会根据视频音频、字幕和关键画面自动生成。</p>

    <h5>标题/开头钩子</h5>
    <ul>
      <li>原来这类视频真正吸引人的，不是内容多复杂，而是前三秒把悬念抛出来。</li>
      <li>我把这个视频拆了一遍，发现它的节奏其实很适合复拍。</li>
      <li>如果你也想做同类型内容，可以直接套这个脚本结构。</li>
    </ul>

    <h5>时间线脚本</h5>
    <table>
      <thead>
        <tr>
          <th>时间段</th>
          <th>段落功能</th>
          <th>脚本文字</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>00:00-00:05</td>
          <td>开场钩子</td>
          <td>先把最有吸引力的结果放出来，用一句话告诉观众为什么要继续看。</td>
        </tr>
        <tr>
          <td>00:06-00:20</td>
          <td>背景铺垫</td>
          <td>交代地点、人物、产品或事件，让观众快速知道这是一个什么场景。</td>
        </tr>
        <tr>
          <td>00:21-00:50</td>
          <td>细节证明</td>
          <td>用镜头细节、字幕、人物动作或真实体验证明前面的卖点不是空话。</td>
        </tr>
        <tr>
          <td>00:51-01:20</td>
          <td>核心卖点</td>
          <td>集中表达最值得被记住的点，可以是价格、口味、体验、反差或情绪。</td>
        </tr>
        <tr>
          <td>01:21-结尾</td>
          <td>收束引导</td>
          <td>用一句短结论完成推荐、收藏、关注或行动引导。</td>
        </tr>
      </tbody>
    </table>

    <h5>完整旁白稿</h5>
    <p>这个视频最值得学习的是它的结构。开头先抛出一个明确的看点，让观众知道接下来会有结果；中间用场景、细节和体验一步步补充可信度；最后再把核心卖点收回来，形成一个清楚的记忆点。复拍同类视频时，不需要一开始就追求复杂剪辑，先把钩子、证明和结论讲清楚，视频就会更容易被看完。</p>

    <h5>镜头拆解</h5>
    <ul>
      <li>开头：直接给最强画面，减少铺垫。</li>
      <li>中段：多用近景和手部动作，增强真实感。</li>
      <li>转折：用字幕强化“为什么值得看”。</li>
      <li>结尾：回到明确结论，方便用户收藏或复拍。</li>
    </ul>

    <h5>可复拍脚本</h5>
    <p>今天我来拆一个很适合普通人复拍的视频结构。它不是靠复杂剧情吸引人，而是靠一个明确的开头钩子，把观众先留下来。然后用几个连续细节证明这个看点是真的，最后用一句简单结论收尾。你拍同类型内容时，也可以按这个顺序来：先给结果，再给过程，最后给推荐理由。</p>
  `;
}

const templateDrafts = {
  "探店视频": {
    scenes: ["门头/环境", "体验过程", "核心亮点", "收藏引导"],
    hook: "这家店最值得拍的不是环境，而是一个能被观众立刻记住的体验点。",
    materialMap: [
      ["开场 0-3 秒", "门头、招牌、最诱人的成品画面", "先给结果，把亮点放在第一屏"],
      ["中段体验", "环境、人物动作、产品/菜品细节", "用连续动作证明真实体验"],
      ["卖点强化", "价格、服务、口味、排队或人气素材", "字幕突出最适合收藏的理由"],
      ["结尾", "店名、定位、适合人群", "给出一句清楚推荐"]
    ]
  },
  "美食测评": {
    scenes: ["上桌特写", "入口反应", "口感评价", "价格总结"],
    hook: "这条美食视频先用最有食欲的镜头抓人，再用口感和价格完成判断。",
    materialMap: [
      ["开场 0-3 秒", "拉丝、冒热气、切开、夹起等食欲画面", "直接给最强视觉"],
      ["试吃过程", "入口、咀嚼、表情、餐具动作", "让评价有真实感"],
      ["细节补充", "菜单、价格、环境、分量", "回答值不值得来"],
      ["结尾", "推荐人群和避雷提醒", "形成完整测评结论"]
    ]
  },
  "产品种草": {
    scenes: ["痛点引入", "产品展示", "使用场景", "行动引导"],
    hook: "先说用户痛点，再把产品放进真实使用场景里，而不是只拍外观。",
    materialMap: [
      ["开场 0-3 秒", "问题场景或使用前后对比", "让观众知道为什么需要它"],
      ["卖点展示", "产品外观、功能细节、手持演示", "一个镜头只讲一个卖点"],
      ["场景证明", "真实使用过程、效果反馈", "把卖点变成可感知体验"],
      ["结尾", "适合人群、购买/咨询引导", "降低用户决策成本"]
    ]
  },
  "口播知识": {
    scenes: ["问题抛出", "三点拆解", "案例说明", "总结提醒"],
    hook: "口播视频要先把问题说尖，再用三点结构让观众听得住。",
    materialMap: [
      ["开场 0-3 秒", "人物正脸或问题字幕", "一句话抛出痛点"],
      ["观点一", "人物口播 + 关键词字幕", "只保留一个核心判断"],
      ["观点二/三", "补充图、截图、案例素材", "用例子降低理解成本"],
      ["结尾", "总结金句或行动建议", "方便观众转发收藏"]
    ]
  },
  "房产介绍": {
    scenes: ["区位入口", "户型动线", "空间亮点", "看房引导"],
    hook: "房产介绍不要只扫房间，要先告诉用户这套房为什么值得看。",
    materialMap: [
      ["开场 0-3 秒", "小区外立面、客厅大景、窗外视野", "先给最强空间价值"],
      ["区位/配套", "地图、楼栋、周边道路、商圈学校素材", "交代生活便利度"],
      ["户型动线", "玄关、客厅、厨房、卧室、阳台连续镜头", "让观众形成空间路线"],
      ["核心卖点", "采光、收纳、装修、楼层、景观", "字幕突出 2-3 个硬优势"],
      ["结尾", "适合人群、预约看房、联系方式占位", "明确下一步行动"]
    ]
  }
};

function analyze() {
  if (videoUrl.value.trim() || currentSource.type !== "file") {
    updateSourceFromUrl();
  }
  if (currentSource.type === "empty" && !videoFile.files.length) {
    showToast("请先输入链接或上传视频");
    return;
  }
  analyzeButton.disabled = true;
  analyzeButton.textContent = "拆解中...";
  resultHint.textContent = "正在生成脚本拆解结果";

  window.setTimeout(() => {
    scriptOutput.innerHTML = buildMockScript();
    resultHint.textContent = "当前为可编辑结果，可复制或导出 Word";
    analyzeButton.disabled = false;
    analyzeButton.textContent = "重新拆解";
    showToast("脚本拆解已生成");
  }, 900);
}

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function getMaterialKind(file) {
  if (file.type.startsWith("video/")) return "视频";
  if (file.type.startsWith("image/")) return "图片";
  if (file.type.startsWith("audio/")) return "音频";
  return "素材";
}

function renderMaterials() {
  if (!uploadedMaterials.length) {
    materialList.innerHTML = "<p>还没有上传素材。</p>";
    return;
  }
  materialList.innerHTML = uploadedMaterials
    .map((file) => `
      <div class="material-item">
        <span class="material-kind">${getMaterialKind(file)}</span>
        <span class="material-name" title="${file.name}">${file.name}</span>
        <span class="material-size">${formatSize(file.size)}</span>
      </div>
    `)
    .join("");
}

function selectTemplate(templateName) {
  selectedTemplate = templateName;
  templateGrid.querySelectorAll(".template-card").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.template === templateName);
  });
  phoneTemplate.textContent = templateName;
  const scenes = templateDrafts[templateName].scenes;
  phoneScenes.innerHTML = scenes.map((scene) => `<span>${scene}</span>`).join("");
}

function selectDuration(duration) {
  selectedDuration = duration;
  durationGroup.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.duration === duration);
  });
}

function buildDraftPlan() {
  const template = templateDrafts[selectedTemplate];
  const materialCount = uploadedMaterials.length;
  const sourceLine = currentSource.type === "empty"
    ? "未绑定参考视频，可直接使用领域模板生成。"
    : `参考来源：${currentSource.type === "file" ? currentSource.fileName : currentSource.label}`;
  const materialsLine = materialCount
    ? `已上传 ${materialCount} 个素材，系统会按素材类型匹配到对应镜头。`
    : "暂未上传素材，以下先生成素材需求清单。";

  return `
    <h4>${selectedTemplate}｜${selectedDuration} 秒竖屏剪辑草稿</h4>
    <p><strong>生成类型：</strong>纯剪辑草稿，不生成 AI 画面。</p>
    <p><strong>画幅：</strong>9:16 竖屏，适配抖音/小红书/视频号。</p>
    <p><strong>参考信息：</strong>${sourceLine}</p>
    <p><strong>素材状态：</strong>${materialsLine}</p>

    <h5>剪辑思路</h5>
    <p>${template.hook}</p>

    <h5>素材匹配表</h5>
    <table>
      <thead>
        <tr>
          <th>段落</th>
          <th>建议素材</th>
          <th>剪辑说明</th>
        </tr>
      </thead>
      <tbody>
        ${template.materialMap.map((row) => `
          <tr>
            <td>${row[0]}</td>
            <td>${row[1]}</td>
            <td>${row[2]}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>

    <h5>${selectedDuration} 秒节奏建议</h5>
    <ul>
      ${buildDurationBeats(selectedDuration).map((beat) => `<li>${beat}</li>`).join("")}
    </ul>

    <h5>字幕建议</h5>
    <ul>
      <li>第一屏字幕必须说清“看点”或“利益点”。</li>
      <li>每 2-3 秒保留一句短字幕，避免长句压住画面。</li>
      <li>卖点字幕使用数字、地点、价格、对比或结论词。</li>
      <li>结尾字幕给出明确动作：收藏、预约、咨询、到店或复拍。</li>
    </ul>
  `;
}

function buildDurationBeats(duration) {
  if (duration === "15") {
    return [
      "0-3 秒：直接给最强画面和一句钩子。",
      "4-9 秒：展示 2-3 个关键素材，快速证明卖点。",
      "10-13 秒：给出核心结论或推荐理由。",
      "14-15 秒：放行动引导，干净收尾。"
    ];
  }
  if (duration === "30") {
    return [
      "0-3 秒：钩子和高价值画面。",
      "4-12 秒：交代背景、地点、产品或空间。",
      "13-23 秒：连续展示关键细节和使用/体验过程。",
      "24-30 秒：总结卖点并给出行动引导。"
    ];
  }
  return [
    "0-5 秒：钩子、结果和高价值画面。",
    "6-18 秒：背景铺垫，建立场景和可信度。",
    "19-42 秒：按脚本分镜展示素材，节奏保持 2-4 秒一切。",
    "43-54 秒：集中呈现核心卖点、对比或体验反馈。",
    "55-60 秒：总结、品牌/地点/预约信息和行动引导。"
  ];
}

function generateDraft() {
  draftHint.textContent = "正在生成剪辑草稿方案";
  generateDraftButton.disabled = true;
  generateDraftButton.textContent = "生成中...";
  window.setTimeout(() => {
    draftOutput.innerHTML = buildDraftPlan();
    draftHint.textContent = "当前为可编辑剪辑方案，可复制或导出";
    generateDraftButton.disabled = false;
    generateDraftButton.textContent = "重新生成剪辑草稿";
    showToast("剪辑草稿已生成");
  }, 700);
}

async function copyDraft() {
  const text = draftOutput.innerText.trim();
  if (!text) {
    showToast("暂无可复制方案");
    return;
  }
  await navigator.clipboard.writeText(text);
  showToast("已复制剪辑方案");
}

function exportDraft() {
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; line-height: 1.7; color: #17202a; }
          h1, h2, h3, h4, h5 { color: #124f5c; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #d9e1ea; padding: 8px; text-align: left; vertical-align: top; }
          th { background: #eef3f7; }
        </style>
      </head>
      <body>
        <h1>吃完了超无聊的小助手 - 竖屏剪辑草稿方案</h1>
        ${draftOutput.innerHTML}
      </body>
    </html>
  `;
  const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "竖屏剪辑草稿方案.doc";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("已导出剪辑方案");
}

async function copyResult() {
  const text = scriptOutput.innerText.trim();
  if (!text) {
    showToast("暂无可复制内容");
    return;
  }
  await navigator.clipboard.writeText(text);
  showToast("已复制脚本文字");
}

function exportWord() {
  const html = `
    <!doctype html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; line-height: 1.7; color: #17202a; }
          h1, h2, h3, h4, h5 { color: #124f5c; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #d9e1ea; padding: 8px; text-align: left; vertical-align: top; }
          th { background: #eef3f7; }
        </style>
      </head>
      <body>
        <h1>吃完了超无聊的小助手 - 视频脚本拆解</h1>
        ${scriptOutput.innerHTML}
      </body>
    </html>
  `;
  const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "视频脚本拆解结果.doc";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("已导出 Word 文档");
}

function resetAll() {
  videoUrl.value = "";
  videoFile.value = "";
  videoPreview.removeAttribute("src");
  videoPreview.hidden = true;
  emptyPreview.hidden = false;
  currentSource = { type: "empty", platform: "", label: "", fileName: "" };
  uploadedMaterials = [];
  selectedTemplate = "探店视频";
  selectedDuration = "15";
  platformPill.textContent = "等待输入";
  sourceSummary.textContent = "链接识别和视频上传结果会显示在这里。";
  resultHint.textContent = "点击“开始拆解”后生成示例结果。";
  analyzeButton.textContent = "开始拆解";
  scriptOutput.innerHTML = "<h4>等待生成</h4><p>这里会展示视频摘要、时间线脚本、完整旁白稿和可复拍脚本。生成后可以直接编辑、复制或导出 Word。</p>";
  materialFiles.value = "";
  renderMaterials();
  selectTemplate("探店视频");
  selectDuration("15");
  draftHint.textContent = "选择模板并上传素材后，可生成剪辑方案。";
  generateDraftButton.textContent = "生成剪辑草稿";
  draftOutput.innerHTML = "<h4>等待生成剪辑草稿</h4><p>这里会展示素材匹配表、剪辑节奏、字幕建议和成片结构。当前版本生成方案，不直接渲染真实视频。</p>";
  showToast("已重置");
}

detectButton.addEventListener("click", () => {
  updateSourceFromUrl();
  if (videoUrl.value.trim()) showToast("链接已识别");
});

videoUrl.addEventListener("input", updateSourceFromUrl);

videoFile.addEventListener("change", (event) => {
  handleUpload(event.target.files[0]);
});

templateGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".template-card");
  if (!card) return;
  selectTemplate(card.dataset.template);
  showToast(`已选择${card.dataset.template}模板`);
});

materialFiles.addEventListener("change", (event) => {
  uploadedMaterials = Array.from(event.target.files);
  renderMaterials();
  showToast(uploadedMaterials.length ? `已添加 ${uploadedMaterials.length} 个素材` : "素材已清空");
});

durationGroup.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  selectDuration(button.dataset.duration);
});

analyzeButton.addEventListener("click", analyze);
copyButton.addEventListener("click", copyResult);
exportButton.addEventListener("click", exportWord);
resetButton.addEventListener("click", resetAll);
generateDraftButton.addEventListener("click", generateDraft);
copyDraftButton.addEventListener("click", copyDraft);
exportDraftButton.addEventListener("click", exportDraft);
