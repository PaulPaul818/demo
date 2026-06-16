/*
  这个文件负责页面数据和交互。
  你可以把 JavaScript 理解为“让页面动起来”。
*/

// Finnhub 行情 API Key：
// 你以后只需要把引号里的中文替换成自己的 Finnhub API Key。
const FINNHUB_API_KEY = "d8odp3hr01qrbffl0nh0d8odp3hr01qrbffl0nhg";

// 1. AI 产业链数据：这里先写死，第一版不接 API。
const chainLayers = [
  {
    name: "算力芯片",
    items: ["GPU / AI 加速卡", "CPU / ASIC", "先进制程", "光刻设备"]
  },
  {
    name: "云计算 / 数据中心",
    items: ["云平台", "数据中心", "服务器", "网络互联"]
  },
  {
    name: "大模型",
    items: ["基础模型", "多模态模型", "开源模型", "推理服务"]
  },
  {
    name: "AI 应用软件",
    items: ["办公 Copilot", "企业数据分析", "广告推荐", "行业应用"]
  },
  {
    name: "数据 / 安全 / 工具链",
    items: ["数据治理", "模型安全", "开发工具", "MLOps"]
  },
  {
    name: "ETF / 指数化投资",
    items: ["AI 主题 ETF", "半导体 ETF", "宽基科技 ETF", "分散配置"]
  }
];

// 2. 标的模拟数据：以后接真实 API 时，优先替换这里的数据来源。
//    未来可以把 assets 改成 fetch("你的接口地址").then(...)
const assets = [
  {
    ticker: "NVDA",
    name: "英伟达",
    category: "算力芯片",
    intro: "全球 AI GPU 和加速计算龙头，产品广泛用于训练和推理。",
    reason: "受益于大模型训练、推理需求和数据中心加速计算升级。",
    risk: "估值较高、供应链约束、竞争加剧和客户资本开支波动。",
    price: 128.6,
    trend: [82, 88, 91, 89, 96, 101, 108, 112, 119, 124, 121, 128]
  },
  {
    ticker: "AMD",
    name: "AMD",
    category: "算力芯片",
    intro: "提供 AI GPU、CPU 和数据中心芯片，是英伟达之外的重要竞争者。",
    reason: "如果 AI GPU 供应多元化，AMD 可能获得更多数据中心订单。",
    risk: "AI 软件生态和规模优势仍需追赶，产品放量节奏存在不确定性。",
    price: 164.2,
    trend: [118, 123, 130, 126, 135, 142, 147, 145, 153, 159, 156, 164]
  },
  {
    ticker: "AVGO",
    name: "博通",
    category: "算力芯片",
    intro: "AI 网络芯片和定制 ASIC 的重要供应商。",
    reason: "受益于大型云厂商自研芯片和 AI 数据中心网络升级。",
    risk: "客户集中度较高，定制芯片项目节奏可能影响收入波动。",
    price: 183.5,
    trend: [126, 130, 138, 146, 142, 150, 158, 166, 171, 176, 174, 183]
  },
  {
    ticker: "TSM",
    name: "台积电",
    category: "算力芯片",
    intro: "先进制程晶圆代工龙头，服务 AI 芯片和高性能计算客户。",
    reason: "先进制程需求增长，AI 芯片放量提升高端产能利用率。",
    risk: "地缘政治、资本开支周期和先进封装产能可能带来波动。",
    price: 174.8,
    trend: [112, 117, 121, 126, 132, 139, 143, 150, 156, 162, 168, 175]
  },
  {
    ticker: "ASML",
    name: "阿斯麦",
    category: "算力芯片",
    intro: "全球领先光刻机公司，是先进制程扩产的关键设备供应商。",
    reason: "先进芯片制造离不开高端光刻设备，长期受益于半导体升级。",
    risk: "出口管制、设备交付周期和半导体资本开支下行风险。",
    price: 934.1,
    trend: [690, 710, 735, 760, 748, 802, 835, 860, 884, 902, 918, 934]
  },
  {
    ticker: "MSFT",
    name: "微软",
    category: "云计算 / 数据中心",
    intro: "Azure 云计算与 Copilot 产品线推动 AI 商业化落地。",
    reason: "云基础设施、办公软件和企业客户基础形成 AI 变现优势。",
    risk: "AI 基建投入巨大，Copilot 渗透率和盈利能力仍需验证。",
    price: 451.3,
    trend: [355, 366, 374, 382, 391, 405, 414, 421, 433, 440, 446, 451]
  },
  {
    ticker: "GOOGL",
    name: "Alphabet",
    category: "大模型",
    intro: "拥有 Gemini 模型、Google Cloud、搜索和广告生态。",
    reason: "模型能力、云服务和搜索广告结合，具备多条 AI 商业化路径。",
    risk: "搜索商业模式可能被 AI 交互改变，监管压力也较高。",
    price: 178.9,
    trend: [128, 134, 139, 144, 149, 152, 158, 163, 166, 170, 174, 179]
  },
  {
    ticker: "AMZN",
    name: "亚马逊",
    category: "云计算 / 数据中心",
    intro: "AWS 是全球重要云平台，提供 AI 基础设施和模型服务。",
    reason: "AWS 客户基础深厚，AI 服务有望提升云业务增长质量。",
    risk: "云竞争激烈，资本开支增加可能压制短期利润率。",
    price: 187.4,
    trend: [132, 136, 141, 146, 151, 155, 161, 168, 172, 178, 183, 187]
  },
  {
    ticker: "META",
    name: "Meta",
    category: "大模型",
    intro: "将 AI 用于推荐系统、广告效率提升，并推进开源大模型。",
    reason: "AI 可提升广告转化率，开源模型生态也扩大影响力。",
    risk: "元宇宙和 AI 投入较大，监管与内容安全压力持续存在。",
    price: 512.7,
    trend: [300, 322, 350, 366, 389, 410, 433, 456, 472, 489, 501, 513]
  },
  {
    ticker: "PLTR",
    name: "Palantir",
    category: "AI 应用软件",
    intro: "面向政府和企业的数据分析平台，强调 AI 驱动的运营决策。",
    reason: "企业 AI 应用落地需要数据整合和决策工作流，PLTR 具备先发优势。",
    risk: "估值敏感，政府业务集中度和商业客户扩张节奏需跟踪。",
    price: 25.6,
    trend: [14, 15, 16, 18, 17, 19, 21, 20, 22, 24, 23, 26]
  },
  {
    ticker: "AIQ",
    name: "Global X AI & Technology ETF",
    category: "ETF / 指数化投资",
    intro: "AI 与科技主题 ETF，用于分散持有多家 AI 相关公司。",
    reason: "适合想研究 AI 主题但不想只押注单一公司的投资者观察。",
    risk: "主题 ETF 持仓可能集中于大型科技股，费用率和跟踪误差需关注。",
    price: 36.8,
    trend: [27, 28, 29, 30, 31, 32, 33, 34, 35, 35.5, 36, 36.8]
  },
  {
    ticker: "ARTY",
    name: "iShares Future AI & Tech ETF",
    category: "ETF / 指数化投资",
    intro: "覆盖人工智能和未来科技主题的 ETF。",
    reason: "通过 ETF 方式观察 AI 技术扩散带来的多行业机会。",
    risk: "主题轮动可能导致波动，ETF 内部持仓质量差异较大。",
    price: 42.3,
    trend: [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42.3]
  },
  {
    ticker: "SMH",
    name: "VanEck Semiconductor ETF",
    category: "ETF / 指数化投资",
    intro: "半导体 ETF，覆盖 AI 芯片、设备和制造链条。",
    reason: "AI 算力需求会传导到半导体产业链多个环节。",
    risk: "半导体行业周期性强，对库存、资本开支和利率敏感。",
    price: 260.4,
    trend: [176, 185, 192, 199, 210, 218, 225, 234, 242, 251, 248, 260]
  },
  {
    ticker: "SOXX",
    name: "iShares Semiconductor ETF",
    category: "ETF / 指数化投资",
    intro: "覆盖美国上市半导体公司的 ETF。",
    reason: "可作为观察 AI 硬件链景气度的指数化工具。",
    risk: "持仓集中于芯片公司，受行业周期和估值波动影响明显。",
    price: 235.9,
    trend: [158, 166, 172, 181, 189, 196, 205, 212, 219, 226, 231, 236]
  },
  {
    ticker: "QQQ",
    name: "纳斯达克 100 ETF",
    category: "ETF / 指数化投资",
    intro: "跟踪纳斯达克 100 指数，包含大量大型科技公司。",
    reason: "可作为观察美国大型科技和 AI 龙头整体表现的宽基工具。",
    risk: "并非纯 AI ETF，科技龙头权重高，仍受宏观利率和估值影响。",
    price: 472.5,
    trend: [360, 370, 382, 390, 401, 413, 426, 435, 446, 455, 463, 472]
  }
];

const etfSymbols = new Set(["AIQ", "ARTY", "SMH", "SOXX", "QQQ"]);

const deepResearchBySymbol = {
  NVDA: {
    aiExposure: "核心暴露在 AI GPU、CUDA 软件生态、数据中心加速计算和推理基础设施。",
    thesis: "英伟达是 AI 算力链最直接的代表之一，研究重点在于数据中心需求是否持续、推理需求是否接棒训练需求，以及软件生态能否继续形成壁垒。",
    keyDrivers: ["大模型训练与推理算力需求", "数据中心 GPU 与网络产品放量", "CUDA 和开发者生态黏性"],
    valuationNotes: "估值通常会提前反映高增长预期，需关注收入增速、毛利率和订单能见度是否支撑估值。",
    watchMetrics: ["数据中心收入增速", "毛利率变化", "主要云厂商资本开支", "新一代 GPU 供给节奏"],
    competitors: ["AMD", "AVGO", "云厂商自研 ASIC"]
  },
  AMD: {
    aiExposure: "AI GPU、服务器 CPU、数据中心加速卡和软硬件生态。",
    thesis: "AMD 的机会在于 AI GPU 供应多元化和数据中心客户希望降低单一供应商依赖，研究重点是产品放量速度和软件生态追赶情况。",
    keyDrivers: ["AI GPU 订单验证", "服务器 CPU 份额变化", "客户导入节奏"],
    valuationNotes: "需观察 AI GPU 业务是否能兑现为可持续收入，而不是短期主题估值扩张。",
    watchMetrics: ["数据中心收入", "AI 加速卡出货", "毛利率", "软件生态进展"],
    competitors: ["NVDA", "INTC", "云厂商自研芯片"]
  },
  AVGO: {
    aiExposure: "AI 数据中心网络芯片、定制 ASIC、交换与互联相关产品。",
    thesis: "博通受益于大型云厂商自研芯片和 AI 网络升级，研究重点是定制芯片项目可持续性和客户集中风险。",
    keyDrivers: ["定制 ASIC 项目", "AI 网络芯片需求", "大型云客户资本开支"],
    valuationNotes: "需区分传统半导体、软件业务和 AI 定制芯片贡献，关注收入结构质量。",
    watchMetrics: ["半导体收入增速", "AI 相关订单", "客户集中度", "自由现金流"],
    competitors: ["NVDA 网络产品", "Marvell", "云厂商内部芯片团队"]
  },
  TSM: {
    aiExposure: "先进制程代工、先进封装和高性能计算芯片制造。",
    thesis: "台积电是 AI 芯片制造链关键环节，研究重点在先进制程需求、先进封装产能和地缘风险。",
    keyDrivers: ["先进制程利用率", "CoWoS 等先进封装产能", "HPC 客户需求"],
    valuationNotes: "需结合半导体周期、资本开支和长期产能回报评估估值。",
    watchMetrics: ["HPC 收入占比", "资本开支计划", "先进制程良率", "产能利用率"],
    competitors: ["Samsung Foundry", "Intel Foundry", "成熟制程代工厂"]
  },
  ASML: {
    aiExposure: "先进制程扩产所需的光刻设备，间接受益于 AI 芯片制造需求。",
    thesis: "ASML 是先进制造设备链核心公司，研究重点是先进制程资本开支周期和出口限制影响。",
    keyDrivers: ["EUV 设备需求", "先进制程扩产", "半导体设备资本开支"],
    valuationNotes: "设备公司订单和交付周期较长，估值需结合 backlog、毛利率和行业周期判断。",
    watchMetrics: ["新增订单", "EUV 交付量", "出口管制变化", "客户资本开支"],
    competitors: ["Nikon", "Canon", "其他半导体设备公司"]
  },
  MSFT: {
    aiExposure: "Azure AI 基础设施、OpenAI 合作、Microsoft 365 Copilot 和企业软件生态。",
    thesis: "微软的 AI 逻辑在于云基础设施和办公软件的商业化闭环，研究重点是 Copilot 渗透率和 AI 云收入质量。",
    keyDrivers: ["Azure 增速", "Copilot 付费渗透", "企业客户续费与加购"],
    valuationNotes: "大型软件公司估值需关注 AI 投入对利润率的影响，以及云增长是否抵消资本开支压力。",
    watchMetrics: ["Azure 增速", "AI 服务贡献", "运营利润率", "资本开支"],
    competitors: ["GOOGL", "AMZN", "Salesforce", "OpenAI 生态竞品"]
  },
  GOOGL: {
    aiExposure: "Gemini 模型、搜索 AI 化、Google Cloud、广告投放与推荐系统。",
    thesis: "Alphabet 同时拥有模型、分发、云和广告场景，研究重点是 AI 对搜索广告模式的影响，以及云业务能否持续提升。",
    keyDrivers: ["搜索广告韧性", "Gemini 产品落地", "Google Cloud 增长"],
    valuationNotes: "需平衡搜索现金流稳定性、AI 资本开支和监管折价。",
    watchMetrics: ["搜索收入", "云业务利润率", "AI 产品用户增长", "监管进展"],
    competitors: ["MSFT", "OpenAI", "AMZN", "META"]
  },
  AMZN: {
    aiExposure: "AWS AI 基础设施、Bedrock 模型服务、电商推荐和广告系统。",
    thesis: "亚马逊的 AI 研究重点在 AWS 是否重新加速，以及 AI 服务能否提升云客户黏性和利润质量。",
    keyDrivers: ["AWS 增速", "企业 AI 服务需求", "广告与推荐效率提升"],
    valuationNotes: "需拆分云、电商、广告业务看估值，尤其关注资本开支对自由现金流的影响。",
    watchMetrics: ["AWS 收入与利润率", "资本开支", "广告收入", "运营现金流"],
    competitors: ["MSFT Azure", "GOOGL Cloud", "Oracle Cloud"]
  },
  META: {
    aiExposure: "广告推荐系统、内容分发、Llama 开源模型和 AI 助手。",
    thesis: "Meta 的 AI 价值主要体现在广告效率和用户时长改善，开源模型生态则提升开发者影响力。",
    keyDrivers: ["广告转化效率", "推荐系统优化", "Llama 生态扩散"],
    valuationNotes: "需关注 AI 与元宇宙投入的资本开支压力，以及广告周期对估值的影响。",
    watchMetrics: ["广告收入增速", "用户活跃度", "资本开支", "Reality Labs 亏损"],
    competitors: ["GOOGL", "TikTok", "Snap", "OpenAI 生态产品"]
  },
  PLTR: {
    aiExposure: "企业和政府数据平台、AI 决策工作流、AIP 应用落地。",
    thesis: "Palantir 的核心看点是企业 AI 从试点走向生产系统，研究重点是商业客户扩张和合同质量。",
    keyDrivers: ["AIP 客户转化", "商业客户数量", "政府合同稳定性"],
    valuationNotes: "估值较容易受增长预期影响，需关注收入增速和自由现金流能否匹配估值。",
    watchMetrics: ["商业收入增速", "客户数量", "剩余履约义务", "利润率"],
    competitors: ["Snowflake", "Databricks", "C3.ai", "大型云厂商数据平台"]
  },
  AIQ: {
    aiExposure: "通过 ETF 持仓分散暴露于 AI、软件、半导体和自动化相关公司。",
    thesis: "AIQ 适合观察 AI 主题扩散，而不是押注单一公司；研究重点是持仓集中度、费用率和指数规则。",
    keyDrivers: ["AI 主题热度", "核心持仓表现", "资金流入流出"],
    valuationNotes: "ETF 估值本质由底层持仓决定，需看前十大持仓估值和行业集中度。",
    watchMetrics: ["前十大持仓", "费用率", "跟踪误差", "资金流向"],
    competitors: ["ARTY", "QQQ", "BOTZ", "ROBO"]
  },
  ARTY: {
    aiExposure: "通过 ETF 持仓覆盖人工智能和未来科技主题。",
    thesis: "ARTY 的研究重点是主题覆盖是否足够纯粹、持仓是否分散，以及是否过度集中于大型科技股。",
    keyDrivers: ["AI 主题表现", "持仓再平衡", "科技成长股风险偏好"],
    valuationNotes: "需从底层持仓估值、费用率和流动性角度判断，而不是只看主题名称。",
    watchMetrics: ["持仓集中度", "成交量", "费用率", "资产规模"],
    competitors: ["AIQ", "QQQ", "其他 AI 主题 ETF"]
  },
  SMH: {
    aiExposure: "半导体 ETF，覆盖 AI 芯片、制造、设备等硬件链条。",
    thesis: "SMH 更偏 AI 硬件链景气度观察工具，研究重点是半导体周期和龙头权重集中度。",
    keyDrivers: ["半导体景气度", "AI 芯片需求", "设备与代工链表现"],
    valuationNotes: "ETF 估值受核心半导体持仓影响，需关注周期顶部风险。",
    watchMetrics: ["前十大持仓", "半导体库存周期", "资金流向", "费用率"],
    competitors: ["SOXX", "QQQ", "个股 NVDA/TSM/ASML"]
  },
  SOXX: {
    aiExposure: "覆盖美国上市半导体公司，间接受益于 AI 算力需求。",
    thesis: "SOXX 可用于观察美股半导体板块整体表现，研究重点是板块估值、盈利周期和持仓结构。",
    keyDrivers: ["芯片需求周期", "AI 数据中心资本开支", "半导体板块风险偏好"],
    valuationNotes: "需关注持仓权重和半导体行业周期，不宜只用 AI 主题叙事判断。",
    watchMetrics: ["持仓变化", "板块盈利预期", "成交量", "费用率"],
    competitors: ["SMH", "QQQ", "半导体个股组合"]
  },
  QQQ: {
    aiExposure: "纳斯达克 100 中包含多家大型 AI 和云计算龙头，但并非纯 AI ETF。",
    thesis: "QQQ 更适合作为大型科技和 AI 龙头整体风险偏好的观察工具，研究重点是权重股表现和宏观利率环境。",
    keyDrivers: ["大型科技盈利", "利率与估值环境", "AI 龙头权重股表现"],
    valuationNotes: "QQQ 是宽基科技工具，估值受大型科技股集中度和宏观流动性影响较大。",
    watchMetrics: ["前十大权重", "指数估值", "资金流向", "利率预期"],
    competitors: ["SPY", "XLK", "AIQ", "SMH"]
  }
};

assets.forEach(asset => {
  const deep = deepResearchBySymbol[asset.ticker] || {};

  asset.symbol = asset.ticker;
  asset.type = etfSymbols.has(asset.ticker) ? "ETF" : "stock";
  asset.thesis = deep.thesis || asset.reason;
  asset.aiExposure = deep.aiExposure || "AI 相关暴露需结合公司财报、ETF 发行方资料和行情数据继续验证。";
  asset.keyDrivers = deep.keyDrivers || ["行业需求变化", "产品落地节奏", "客户采用情况"];
  asset.risks = deep.risks || [asset.risk, "需关注宏观利率、估值波动和行业竞争变化。"];
  asset.valuationNotes = deep.valuationNotes || "估值关注点需结合盈利增速、现金流、行业周期和可比公司继续验证。";
  asset.watchMetrics = deep.watchMetrics || ["收入增速", "利润率", "资本开支", "客户需求变化"];
  asset.competitors = deep.competitors || ["需结合行业资料继续补充"];
  asset.sourceNotes = "需结合公司财报、SEC EDGAR、ETF 发行方资料、Finnhub 行情数据和 TradingView 图表继续验证。";
  asset.disclaimer = "仅供研究展示，不构成投资建议。";
});

// 3. 一些全局变量：记录当前筛选条件和图表对象。
let activeFilter = "全部";
let activeTicker = null;
let quoteRefreshTimer = null;
let latestQuoteRequestId = 0;
let changeRankChart = null;
let categoryChart = null;
const quoteCache = {};

const filterOptions = [
  "全部",
  "算力芯片",
  "云计算 / 数据中心",
  "大模型",
  "AI 应用软件",
  "工具链",
  "ETF / 指数化投资",
  "仅股票",
  "仅 ETF",
  "今日上涨",
  "今日下跌"
];

// TradingView symbol 映射表：
// 这一块是在根据股票代码切换 TradingView symbol。
// 例如用户点击 NVDA，就会使用 NASDAQ:NVDA。
const tradingViewSymbols = {
  NVDA: "NASDAQ:NVDA",
  AMD: "NASDAQ:AMD",
  AVGO: "NASDAQ:AVGO",
  TSM: "NYSE:TSM",
  ASML: "NASDAQ:ASML",
  MSFT: "NASDAQ:MSFT",
  GOOGL: "NASDAQ:GOOGL",
  AMZN: "NASDAQ:AMZN",
  META: "NASDAQ:META",
  PLTR: "NASDAQ:PLTR",
  QQQ: "NASDAQ:QQQ",
  SMH: "NASDAQ:SMH",
  SOXX: "NASDAQ:SOXX",
  AIQ: "NASDAQ:AIQ",
  ARTY: "NASDAQ:ARTY"
};

// 4. 页面加载完成后，再开始操作页面元素。
document.addEventListener("DOMContentLoaded", () => {
  renderChain();
  renderFilters();
  renderAssets();
  bindSearch();
  initDashboardCharts();
  updateDashboard();
  initResizableLayout();
  bindWindowResize();

  // 默认选中第一个标的，让新手一打开页面就能看到详情区域的效果。
  selectAsset("NVDA");
});

// 5. 渲染产业链卡片。
function renderChain() {
  const chainFlow = document.querySelector("#chainFlow");

  chainFlow.innerHTML = chainLayers.map((layer, index) => {
    const items = layer.items.map(item => `<li>${item}</li>`).join("");

    return `
      <article class="chain-card">
        <h3><span class="chain-index">${index + 1}</span>${layer.name}</h3>
        <ul>${items}</ul>
      </article>
    `;
  }).join("");
}

// 6. 渲染筛选按钮。
function renderFilters() {
  const filterRow = document.querySelector("#filterRow");

  filterRow.innerHTML = filterOptions.map(filter => `
    <button class="filter-btn ${filter === activeFilter ? "active" : ""}" data-filter="${filter}">
      ${filter}
    </button>
  `).join("");

  filterRow.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      renderFilters();
      renderAssets();
    });
  });
}

// 7. 渲染股票和 ETF 卡片。
function renderAssets() {
  const assetGrid = document.querySelector("#assetGrid");
  const keyword = document.querySelector("#searchInput").value.trim().toLowerCase();

  const filteredAssets = assets.filter(asset => {
    const matchFilter = matchesActiveFilter(asset);
    const matchKeyword = !keyword ||
      asset.symbol.toLowerCase().includes(keyword) ||
      asset.name.toLowerCase().includes(keyword);

    return matchFilter && matchKeyword;
  });

  if (filteredAssets.length === 0) {
    assetGrid.innerHTML = `<div class="empty-state">没有找到匹配的标的，请换一个关键词试试。</div>`;
    return;
  }

  assetGrid.innerHTML = filteredAssets.map(asset => `
    <article class="asset-card ${asset.ticker === activeTicker ? "active" : ""}" data-ticker="${asset.ticker}">
      <div class="card-top">
        <div>
          <span class="ticker">${asset.symbol}</span>
          <h3>${asset.name}</h3>
        </div>
        <span class="tag">${asset.category}</span>
      </div>
      <p><strong>简介：</strong>${asset.intro}</p>
      <p><strong>研究逻辑：</strong>${asset.thesis}</p>
      <p class="card-risk"><strong>风险提示：</strong>${asset.risks[0]}</p>
    </article>
  `).join("");

  assetGrid.querySelectorAll(".asset-card").forEach(card => {
    card.addEventListener("click", () => selectAsset(card.dataset.ticker));
  });
}

// 8. 搜索框输入时，重新渲染卡片。
function bindSearch() {
  const searchInput = document.querySelector("#searchInput");

  searchInput.addEventListener("input", () => {
    renderAssets();
  });
}

function matchesActiveFilter(asset) {
  const cachedQuote = quoteCache[asset.symbol];

  if (activeFilter === "全部") return true;
  if (activeFilter === "仅股票") return asset.type === "stock";
  if (activeFilter === "仅 ETF") return asset.type === "ETF";
  if (activeFilter === "今日上涨") return cachedQuote && Number(cachedQuote.dp) > 0;
  if (activeFilter === "今日下跌") return cachedQuote && Number(cachedQuote.dp) < 0;
  if (activeFilter === "工具链") return asset.category.includes("工具链");

  return asset.category === activeFilter;
}

function renderList(selector, items) {
  const list = document.querySelector(selector);
  list.innerHTML = items.map(item => `<li>${item}</li>`).join("");
}

// 9. 选中一个标的后，更新右侧详情区域。
function selectAsset(ticker) {
  const asset = assets.find(item => item.ticker === ticker);

  if (!asset) return;

  activeTicker = ticker;

  document.querySelector("#detailEmpty").classList.add("hidden");
  document.querySelector("#detailContent").classList.remove("hidden");
  document.querySelector("#detail-title").textContent = `${asset.name} (${asset.symbol})`;
  document.querySelector("#detailCategory").textContent = asset.category;
  document.querySelector("#detailTicker").textContent = asset.symbol;
  document.querySelector("#detailName").textContent = asset.name;
  document.querySelector("#detailType").textContent = asset.type === "ETF" ? "类型：ETF" : "类型：股票";
  document.querySelector("#detailCategoryInline").textContent = `产业链位置：${asset.category}`;
  document.querySelector("#detailIntro").textContent = asset.intro;
  document.querySelector("#detailAiExposure").textContent = asset.aiExposure;
  document.querySelector("#detailThesis").textContent = asset.thesis;
  document.querySelector("#detailValuationNotes").textContent = asset.valuationNotes;
  document.querySelector("#detailCompetitors").textContent = asset.competitors.join("、");
  document.querySelector("#detailSourceNotes").textContent = asset.sourceNotes;
  document.querySelector("#detailDisclaimer").textContent = asset.disclaimer;
  renderList("#detailKeyDrivers", asset.keyDrivers);
  renderList("#detailWatchMetrics", asset.watchMetrics);
  renderList("#detailRisks", asset.risks);

  renderAssets();
  startQuoteAutoRefresh(asset.symbol);
  renderTradingViewChart(asset.symbol);
}

// 10. 初始化 Dashboard 里的 ECharts 图表。
function initDashboardCharts() {
  if (typeof echarts === "undefined") {
    document.querySelector("#changeRankChart").innerHTML = "ECharts 加载失败，请检查网络或 CDN。";
    document.querySelector("#categoryChart").innerHTML = "ECharts 加载失败，请检查网络或 CDN。";
    return;
  }

  changeRankChart = echarts.init(document.querySelector("#changeRankChart"));
  categoryChart = echarts.init(document.querySelector("#categoryChart"));
  updateCategoryChart();
  updateChangeRankChart();
}

function updateDashboard() {
  updateDashboardMetrics();
  updateCategoryChart();
  updateChangeRankChart();
}

function updateDashboardMetrics() {
  const cachedQuotes = Object.values(quoteCache);
  const upCount = cachedQuotes.filter(quote => Number(quote.dp) > 0).length;
  const downCount = cachedQuotes.filter(quote => Number(quote.dp) < 0).length;

  document.querySelector("#metricTotal").textContent = assets.length;
  document.querySelector("#metricStocks").textContent = assets.filter(asset => asset.type === "stock").length;
  document.querySelector("#metricEtfs").textContent = assets.filter(asset => asset.type === "ETF").length;
  document.querySelector("#metricUp").textContent = upCount;
  document.querySelector("#metricDown").textContent = downCount;
}

function updateChangeRankChart() {
  if (!changeRankChart) return;

  const data = Object.entries(quoteCache)
    .filter(([, quote]) => Number.isFinite(Number(quote.dp)))
    .map(([symbol, quote]) => ({
      symbol,
      value: Number(quote.dp)
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  const empty = document.querySelector("#changeRankEmpty");
  empty.classList.toggle("hidden", data.length > 0);

  changeRankChart.setOption({
    grid: { left: 42, right: 16, top: 24, bottom: 34 },
    tooltip: {
      trigger: "axis",
      valueFormatter: value => `${Number(value).toFixed(2)}%`
    },
    xAxis: {
      type: "category",
      data: data.map(item => item.symbol),
      axisLabel: { color: "#53657a" },
      axisLine: { lineStyle: { color: "#cbd8e5" } }
    },
    yAxis: {
      type: "value",
      axisLabel: {
        color: "#53657a",
        formatter: "{value}%"
      },
      splitLine: { lineStyle: { color: "#e7eef5" } }
    },
    series: [{
      name: "涨跌幅",
      type: "bar",
      data: data.map(item => item.value),
      barWidth: 24,
      itemStyle: {
        color: params => params.value >= 0 ? "#0f8f5a" : "#d92d20",
        borderRadius: [5, 5, 0, 0]
      }
    }]
  });
}

function updateCategoryChart() {
  if (!categoryChart) return;

  const categoryMap = assets.reduce((result, asset) => {
    result[asset.category] = (result[asset.category] || 0) + 1;
    return result;
  }, {});

  const data = Object.entries(categoryMap).map(([name, value]) => ({ name, value }));

  categoryChart.setOption({
    tooltip: { trigger: "item" },
    legend: {
      bottom: 0,
      type: "scroll",
      textStyle: { color: "#53657a" }
    },
    series: [{
      name: "标的数量",
      type: "pie",
      radius: ["42%", "68%"],
      center: ["50%", "44%"],
      avoidLabelOverlap: true,
      label: {
        formatter: "{b}: {c}",
        color: "#34465c"
      },
      data
    }]
  });
}

function resizeDashboardCharts() {
  if (changeRankChart) changeRankChart.resize();
  if (categoryChart) categoryChart.resize();
}

// 11. 左右拖拽布局。
function initResizableLayout() {
  const pageShell = document.querySelector(".page-shell");
  const divider = document.querySelector("#resizeDivider");

  if (!pageShell || !divider) return;

  let isDragging = false;

  divider.addEventListener("mousedown", () => {
    isDragging = true;
    divider.classList.add("active");
    document.body.classList.add("is-resizing");
  });

  window.addEventListener("mousemove", event => {
    if (!isDragging) return;

    const shellRect = pageShell.getBoundingClientRect();
    const shellStyle = getComputedStyle(pageShell);
    const paddingLeft = parseFloat(shellStyle.paddingLeft) || 0;
    const paddingRight = parseFloat(shellStyle.paddingRight) || 0;
    const columnGap = parseFloat(shellStyle.columnGap) || 0;
    const dividerWidth = divider.getBoundingClientRect().width;

    const isMediumScreen = window.innerWidth <= 1200;
    const minLeftWidth = isMediumScreen ? 360 : 600;
    const minRightWidth = isMediumScreen ? 360 : 500;
    const availableWidth = pageShell.clientWidth - paddingLeft - paddingRight - dividerWidth - columnGap * 2;
    if (availableWidth < minLeftWidth + minRightWidth) return;

    const mouseLeftWidth = event.clientX - shellRect.left - paddingLeft;
    const leftWidth = clamp(mouseLeftWidth, minLeftWidth, availableWidth - minRightWidth);
    const rightWidth = availableWidth - leftWidth;

    pageShell.style.gridTemplateColumns = `${leftWidth}px ${dividerWidth}px ${rightWidth}px`;
    resizeDashboardCharts();
  });

  window.addEventListener("mouseup", () => {
    if (!isDragging) return;

    isDragging = false;
    divider.classList.remove("active");
    document.body.classList.remove("is-resizing");
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function bindWindowResize() {
  window.addEventListener("resize", () => {
    // 窗口大小变化时，让 ECharts 跟着自适应；同时清理拖拽后的固定宽度。
    document.querySelector(".page-shell").style.gridTemplateColumns = "";
    resizeDashboardCharts();
  });
}

// 12. 把普通股票代码转换成 TradingView 需要的 symbol。
function getTradingViewSymbol(ticker) {
  return tradingViewSymbols[ticker] || "NASDAQ:NVDA";
}

// 13. 创建 TradingView 图表容器。
function createTradingViewContainer() {
  const chartRoot = document.querySelector("#trendChart");

  // 这块是在创建图表容器：
  // 每次点击新标的时，先清空旧图表，再放入一个新的 TradingView 容器。
  chartRoot.innerHTML = "";

  const widgetContainer = document.createElement("div");
  widgetContainer.className = "tradingview-widget-container";

  const widget = document.createElement("div");
  widget.className = "tradingview-widget-container__widget";

  widgetContainer.appendChild(widget);
  chartRoot.appendChild(widgetContainer);

  return widgetContainer;
}

// 14. 加载 TradingView Advanced Chart Widget。
function renderTradingViewChart(ticker) {
  const symbol = getTradingViewSymbol(ticker);
  const widgetContainer = createTradingViewContainer();

  // 这块是在加载 TradingView 脚本：
  // 官方 embed 脚本会读取下面这段 JSON 配置，并在容器里生成真实 K 线图。
  // 注意：TradingView 只负责展示 K 线图。最新股价不要从 iframe 里读取，
  // 因为 iframe 属于 TradingView 网站，浏览器安全规则也不适合我们去读它内部数据。
  const script = document.createElement("script");
  script.type = "text/javascript";
  script.async = true;
  script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
  script.text = JSON.stringify({
    autosize: true,
    symbol,
    interval: "D",
    timezone: "Etc/UTC",
    theme: "light",
    style: "1",
    locale: "zh_CN",
    withdateranges: true,
    hide_side_toolbar: false,
    allow_symbol_change: true,
    calendar: false,
    support_host: "https://www.tradingview.com"
  }, null, 2);

  widgetContainer.appendChild(script);
}

// 15. Finnhub 行情 API 请求。
async function fetchLatestQuote(symbol) {
  // 这里是行情 API 请求：
  // Finnhub 请求时只用普通 ticker，比如 NVDA，不用 NASDAQ:NVDA。
  const url = `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(symbol)}&token=${encodeURIComponent(FINNHUB_API_KEY)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Finnhub quote request failed");
  }

  return response.json();
}

// 16. 自动刷新当前选中标的的行情。
function startQuoteAutoRefresh(ticker) {
  // 这里是自动刷新：
  // 切换标的时，先清除旧定时器，再立即请求一次新标的行情。
  if (quoteRefreshTimer) {
    clearInterval(quoteRefreshTimer);
  }

  if (quoteCache[ticker]) {
    renderQuoteData(quoteCache[ticker], "已显示缓存行情，正在后台刷新...");
  }

  updateQuoteCard(ticker);

  quoteRefreshTimer = setInterval(() => {
    updateQuoteCard(ticker);
  }, 60000);
}

async function updateQuoteCard(ticker) {
  const requestId = Date.now();
  latestQuoteRequestId = requestId;

  if (!quoteCache[ticker]) {
    setQuoteLoading();
  }

  if (!FINNHUB_API_KEY || FINNHUB_API_KEY === "请在这里填入你的Finnhub API Key") {
    setQuoteError("请先填写 Finnhub API Key。");
    return;
  }

  try {
    const quote = await fetchLatestQuote(ticker);

    // 如果用户在请求过程中切换了标的，就忽略旧请求返回的数据。
    if (latestQuoteRequestId !== requestId || activeTicker !== ticker) return;

    if (!quote || !Number.isFinite(Number(quote.c)) || Number(quote.c) <= 0) {
      throw new Error("Invalid quote data");
    }

    quoteCache[ticker] = quote;
    renderQuoteData(quote);
    updateDashboard();
    renderAssets();
  } catch (error) {
    if (latestQuoteRequestId !== requestId || activeTicker !== ticker) return;
    setQuoteError("行情数据加载失败，请检查 API Key、网络或接口限制。");
  }
}

function setQuoteLoading() {
  const status = document.querySelector("#quoteStatus");
  status.textContent = "正在获取最新行情...";
  status.classList.remove("error");
  resetQuoteFields();
}

function setQuoteError(message) {
  const status = document.querySelector("#quoteStatus");
  status.textContent = message;
  status.classList.add("error");
  resetQuoteFields();
}

function resetQuoteFields() {
  document.querySelector("#quoteCurrent").textContent = "--";
  document.querySelector("#quoteChange").textContent = "--";
  document.querySelector("#quotePercent").textContent = "--";
  document.querySelector("#quoteOpen").textContent = "--";
  document.querySelector("#quoteHigh").textContent = "--";
  document.querySelector("#quoteLow").textContent = "--";
  document.querySelector("#quotePrevClose").textContent = "--";
  document.querySelector("#quoteTime").textContent = "--";
  document.querySelector("#quoteChange").className = "";
  document.querySelector("#quotePercent").className = "";
}

function renderQuoteData(quote, statusText = "最新行情已更新。") {
  const status = document.querySelector("#quoteStatus");
  const changeClass = Number(quote.d) >= 0 ? "positive" : "negative";

  status.textContent = statusText;
  status.classList.remove("error");

  document.querySelector("#quoteCurrent").textContent = formatPrice(quote.c);
  document.querySelector("#quoteChange").textContent = formatSignedNumber(quote.d);
  document.querySelector("#quoteChange").className = changeClass;
  document.querySelector("#quotePercent").textContent = `${formatSignedNumber(quote.dp)}%`;
  document.querySelector("#quotePercent").className = changeClass;
  document.querySelector("#quoteOpen").textContent = formatPrice(quote.o);
  document.querySelector("#quoteHigh").textContent = formatPrice(quote.h);
  document.querySelector("#quoteLow").textContent = formatPrice(quote.l);
  document.querySelector("#quotePrevClose").textContent = formatPrice(quote.pc);
  document.querySelector("#quoteTime").textContent = formatTime(quote.t);
}

function formatPrice(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `$${number.toFixed(2)}` : "--";
}

function formatSignedNumber(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "--";

  const sign = number > 0 ? "+" : "";
  return `${sign}${number.toFixed(2)}`;
}

function formatTime(timestamp) {
  const number = Number(timestamp);
  if (!Number.isFinite(number) || number <= 0) return "--";

  return new Date(number * 1000).toLocaleString("zh-CN");
}

/*
  第二阶段：以后在哪里替换真实数据 API？

  1. 股票/ETF K 线：
     可以在这里新增 fetchTrendData(ticker) 函数，去请求 Alpha Vantage、
     Financial Modeling Prep、Nasdaq Data Link，或者嵌入 TradingView 图表。

  2. 公司财报/基本面：
     可以新增 fetchCompanyFundamentals(ticker) 函数，去请求 SEC EDGAR API。

  3. ETF 持仓：
     可以手动整理 iShares、Global X、VanEck 等官网持仓为 JSON 文件，
     然后用 fetch("./etf-holdings.json") 加载。

  现在公司简介、投资理由、风险提示仍然是静态模拟研究文字。
  最新股价已经改为 Finnhub Quote API；K 线图由 TradingView 嵌入展示。
*/
