import { useMemo, useState } from "react";

const pets = [
  {
    name: "奶盖",
    avatar: "🐱",
    type: "猫",
    breed: "英短银渐层",
    age: "3 岁",
    sex: "公猫",
    neutered: "未绝育",
    weight: "5.2 kg",
    bodyScore: "6/9",
    city: "杭州",
    status: "需关注泌尿",
    mainFood: "低镁猫粮 + 湿粮",
    allergy: "疑似鸡肉敏感",
    history: "轻度肠胃敏感，曾尿频",
    vaccines: "妙三多 2026-03 已完成",
    deworm: "体内外驱虫 2026-05-20",
    symptoms: "偶发软便、舔尿道口"
  },
  {
    name: "豆包",
    avatar: "🐶",
    type: "狗",
    breed: "柯基",
    age: "6 岁",
    sex: "母犬",
    neutered: "已绝育",
    weight: "12.4 kg",
    bodyScore: "7/9",
    city: "嘉兴",
    status: "体重管理中",
    mainFood: "减重犬粮",
    allergy: "无明确过敏",
    history: "髌骨轻度问题",
    vaccines: "联苗 2026-02 已完成",
    deworm: "体外驱虫 2026-06-01",
    symptoms: "运动后喘、偶尔跛行"
  }
];

const foodResults = {
  葡萄: {
    edible: "绝对禁止",
    level: "danger",
    reason: "葡萄和葡萄干可能引发犬猫急性肾损伤，少量也存在风险。",
    action: "记录误食时间和数量，保留包装或照片，立即联系宠物医院。",
    alternatives: "可选择少量苹果肉、蓝莓、南瓜泥等更安全食材。"
  },
  巧克力: {
    edible: "绝对禁止",
    level: "danger",
    reason: "巧克力中的可可碱和咖啡因会刺激心脏和神经系统。",
    action: "不要自行催吐或喂药，记录种类、克数和误食时间，尽快就医。",
    alternatives: "可选择宠物专用零食或少量熟鸡胸肉。"
  },
  鸡胸肉: {
    edible: "可食用",
    level: "safe",
    reason: "熟制、无盐、无调味的鸡胸肉通常是较温和的蛋白来源。",
    action: "少量尝试，观察是否软便、呕吐或皮肤瘙痒。",
    alternatives: "可轮换火鸡肉、鳕鱼、鸭肉，过敏宠物需更谨慎。"
  },
  南瓜: {
    edible: "少量谨慎",
    level: "caution",
    reason: "熟南瓜可补充膳食纤维，但过量可能导致软便或热量超标。",
    action: "从少量开始，避免糖、油、盐等调味。",
    alternatives: "可选择少量胡萝卜泥、宠物益生元食品。"
  }
};

const todoItems = [
  { icon: "💊", title: "晚 8 点服用益生菌", tone: "green" },
  { icon: "🚿", title: "明天体外驱虫提醒", tone: "orange" },
  { icon: "🥣", title: "今日饮水记录未完成", tone: "blue" },
  { icon: "⚖️", title: "本周体重待记录", tone: "cream" }
];

const healthMetrics = [
  { label: "饮食", value: "正常", icon: "🥣", tone: "green" },
  { label: "排便", value: "偏软", icon: "💩", tone: "orange" },
  { label: "精神", value: "活跃", icon: "💛", tone: "green" },
  { label: "体重", value: "-3%", icon: "⚖️", tone: "orange" },
  { label: "皮肤", value: "轻痒", icon: "🩹", tone: "blue" }
];

const hospitals = [
  {
    name: "安心宠物医院 24H 中心院",
    distance: "1.8 km",
    open: "营业中",
    badges: ["24 小时", "猫友好", "可线上问诊"],
    pets: "猫 / 狗 / 兔",
    rating: "4.8",
    price: "价格透明度 92%",
    highlight: "急诊通道空闲，预计排队 15 分钟"
  },
  {
    name: "暖爪动物诊疗中心",
    distance: "3.2 km",
    open: "营业中",
    badges: ["猫友好", "评分较高"],
    pets: "猫 / 狗",
    rating: "4.7",
    price: "价格透明度 86%",
    highlight: "擅长泌尿、肠胃和老年宠慢病复诊"
  },
  {
    name: "森野异宠与小动物医院",
    distance: "4.6 km",
    open: "今日 22:00 前",
    badges: ["异宠可看", "可线上问诊"],
    pets: "兔 / 鸟 / 仓鼠 / 爬宠",
    rating: "4.6",
    price: "价格透明度 81%",
    highlight: "异宠医生今日 14:00-20:00 在诊"
  }
];

const emergencyCards = [
  ["误食有毒食物", "红色", "停止继续接触，记录食物名称、数量和时间，保留包装。", "不要自行催吐，不要喂人用药。"],
  ["呼吸困难", "红色", "保持安静和通风，减少搬动，立即联系急诊医院。", "不要强行喂水喂食，不要让宠物剧烈活动。"],
  ["抽搐", "红色", "移开周围硬物，记录持续时间，保持环境昏暗安静。", "不要把手伸进嘴里，不要强行按住四肢。"],
  ["中暑", "红色", "转移到阴凉处，用常温湿毛巾辅助降温并尽快就医。", "不要冰水浸泡，不要拖延观察。"],
  ["外伤出血", "红色", "用干净纱布轻压止血，尽快就医。", "不要乱撒药粉，不要自行缝合。"],
  ["骨折", "红色", "限制活动，平稳转运到医院。", "不要强行复位，不要揉捏。"],
  ["猫咪尿闭", "红色", "频繁蹲猫砂盆但无尿应立即就医。", "不要等待过夜，不要自行用药。"],
  ["异物卡喉", "红色", "观察呼吸和口腔可见异物，尽快急诊。", "不要盲目深掏口腔。"],
  ["严重呕吐腹泻", "黄色", "记录次数、颜色和精神状态，停止零食，尽快问诊。", "不要随意止吐止泻或喂人用药。"],
  ["兔子不吃不拉", "红色", "兔子 6-8 小时不吃不拉需高度警惕，尽快就医。", "不要长期居家等待。"]
];

const labIndicators = [
  { name: "白细胞 WBC", value: "21.4 ↑", note: "偏高，可能提示炎症或感染，需要结合症状和医生判断。" },
  { name: "肌酐 CREA", value: "正常", note: "当前未见明显肾功能指标异常。" },
  { name: "尿比重 USG", value: "1.030", note: "需要结合饮水、尿检沉渣和影像检查理解。" }
];

const events = [
  { day: 3, type: "驱虫", icon: "💊" },
  { day: 8, type: "体重", icon: "⚖️" },
  { day: 12, type: "洗澡", icon: "🛁" },
  { day: 18, type: "复诊", icon: "🏥" },
  { day: 24, type: "疫苗", icon: "💉" },
  { day: 28, type: "剪指甲", icon: "✂️" }
];

const communityPosts = [
  {
    title: "新手养猫第一个月，我做对和做错的 12 件事",
    tags: ["新手养宠", "猫咪"],
    summary: "从猫砂盆、换粮、驱虫到第一次体检，整理了可复制清单。",
    saves: 128,
    comments: 36,
    user: "阿梨",
    pet: "🐱"
  },
  {
    title: "柯基减重记录：3 个月从 14kg 到 12.5kg",
    tags: ["体重管理", "科学喂养"],
    summary: "用称重喂食、低冲击运动和复诊记录管理体重。",
    saves: 94,
    comments: 21,
    user: "豆包妈",
    pet: "🐶"
  },
  {
    title: "兔子突然不吃草时，我如何准备就医信息",
    tags: ["异宠专区", "急救知识"],
    summary: "强调时间记录、粪便照片和既往饮食变化。",
    saves: 76,
    comments: 18,
    user: "小满",
    pet: "🐰"
  }
];

const skills = [
  ["🥣", "能不能吃 Skill", "判断常见食材风险，给出误食处理边界。", "误食、喂零食、换食材前"],
  ["🍲", "自制宠物饭 Skill", "按宠物档案生成一日或一周参考食谱。", "减重、肠胃敏感、术后恢复"],
  ["🩺", "症状分诊 Skill", "追问关键信息并输出红黄绿风险等级。", "呕吐、腹泻、尿闭、精神差"],
  ["🚨", "急救指导 Skill", "给出基础安全处理和立即就医信号。", "中暑、抽搐、外伤、异物"],
  ["📋", "检查单解释 Skill", "提取异常指标并翻译成用户能懂的话。", "血常规、生化、账单、药品说明"],
  ["💊", "用药提醒 Skill", "整理用药时间和复诊准备，不生成处方。", "慢病、术后、短期用药"],
  ["⚖️", "体重管理 Skill", "记录体重趋势和体型评分，提示饮食运动。", "肥胖、关节压力、减重计划"],
  ["🧓", "老年宠护理 Skill", "关注牙齿、关节、肾脏和慢病复诊节奏。", "7 岁以上猫狗、银发养宠人"],
  ["🦜", "异宠护理 Skill", "按物种提醒高风险信号和护理清单。", "兔、鸟、仓鼠、爬宠"],
  ["📝", "医生问诊摘要 Skill", "把症状、持续时间、饮食排泄整理成摘要。", "线下就医、线上问诊前"]
];

const plans = [
  {
    name: "免费版",
    price: "¥0",
    accent: "cream",
    features: ["每日 5 次 AI 问答", "基础饮食查询", "基础健康档案", "社区浏览"]
  },
  {
    name: "Plus 版",
    price: "¥19.9/月",
    accent: "orange",
    featured: true,
    features: ["无限 AI 问答", "个性化食谱", "症状分诊", "检查单解释", "健康日历提醒", "医院匹配", "问诊摘要生成"]
  },
  {
    name: "家庭版",
    price: "¥29.9/月",
    accent: "green",
    features: ["多宠物档案", "家庭成员共享", "慢病管理", "老年宠护理", "优先线上医生咨询入口"]
  }
];

const pageMeta = {
  home: { title: "首页", icon: "🏠" },
  triage: { title: "AI 症状分诊", icon: "🩺" },
  food: { title: "AI 饮食管家", icon: "🥣" },
  community: { title: "宠物社区", icon: "💬" },
  profile: { title: "宠物档案", icon: "🐾" },
  firstAid: { title: "急救中心", icon: "🚨" },
  hospitals: { title: "附近医院", icon: "🏥" },
  report: { title: "检查单解释", icon: "📋" },
  calendar: { title: "健康日历", icon: "📅" },
  skills: { title: "Skill 中心", icon: "✨" },
  subscription: { title: "会员订阅", icon: "👑" }
};

const bottomNav = [
  { id: "home", label: "首页", icon: "🏠" },
  { id: "triage", label: "分诊", icon: "🩺" },
  { id: "food", label: "饮食", icon: "🥣" },
  { id: "community", label: "社区", icon: "💬" },
  { id: "profile", label: "我的", icon: "🐾" }
];

function App() {
  const [page, setPage] = useState("home");
  const [currentPetIndex, setCurrentPetIndex] = useState(0);
  const currentPet = pets[currentPetIndex];

  const pageTitle = pageMeta[page] ?? pageMeta.home;

  const screen = useMemo(() => {
    const props = { setPage, currentPet, setCurrentPetIndex, currentPetIndex };
    const pages = {
      home: <Dashboard {...props} />,
      triage: <TriagePage setPage={setPage} />,
      food: <FoodPage currentPet={currentPet} />,
      community: <CommunityPage />,
      profile: <PetProfilePage currentPet={currentPet} setPage={setPage} setCurrentPetIndex={setCurrentPetIndex} currentPetIndex={currentPetIndex} />,
      firstAid: <FirstAidPage setPage={setPage} />,
      hospitals: <HospitalsPage />,
      report: <ReportPage />,
      calendar: <CalendarPage currentPet={currentPet} />,
      skills: <SkillCenterPage setPage={setPage} />,
      subscription: <SubscriptionPage />
    };
    return pages[page] ?? pages.home;
  }, [page, currentPet, currentPetIndex]);

  return (
    <div className="app-bg">
      <div className="phone-shell">
        <header className="app-header">
          <div className="brand-row">
            <button className="soft-icon" onClick={() => setPage("home")} aria-label="返回首页">🐾</button>
            <div>
              <div className="brand">宠愈 PetCare AI</div>
              <div className="sub-brand">懂宠物的家庭健康助手</div>
            </div>
            <button className="mini-pill" onClick={() => setPage("skills")}>Skill</button>
          </div>
          <div className="safety-banner">
            AI 建议仅供参考，紧急情况请立即联系执业兽医或附近宠物医院。
          </div>
          {page !== "home" && (
            <div className="page-heading">
              <button className="back-btn" onClick={() => setPage("home")}>‹</button>
              <span>{pageTitle.icon}</span>
              <strong>{pageTitle.title}</strong>
            </div>
          )}
        </header>

        <main className="screen">{screen}</main>

        <nav className="bottom-nav" aria-label="底部导航">
          {bottomNav.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "nav-item active" : "nav-item"}
              onClick={() => setPage(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

function Dashboard({ setPage, currentPet, currentPetIndex, setCurrentPetIndex }) {
  const quickActions = [
    ["🩺", "AI 症状分诊", "红黄绿风险判断", "triage"],
    ["🥣", "能不能吃查询", "常见食物风险", "food"],
    ["🍲", "生成今日食谱", "按档案定制", "food"],
    ["🏥", "附近宠物医院", "24H / 猫友好", "hospitals"],
    ["📋", "上传检查单", "通俗解释指标", "report"],
    ["📅", "健康提醒", "疫苗驱虫复诊", "calendar"]
  ];

  return (
    <section className="stack">
      <div className="hero-card">
        <div>
          <p className="eyebrow">早上好</p>
          <h1>今天也要守护毛孩子的健康呀</h1>
        </div>
        <div className="pet-bubble" aria-hidden="true">
          <span className="pet-face dog">🐶</span>
          <span className="pet-face cat">🐱</span>
          <span className="pet-paw">🐾</span>
        </div>
      </div>

      <article className="pet-card">
        <div className="pet-main">
          <div className="pet-avatar">{currentPet.avatar}</div>
          <div>
            <p className="muted">当前宠物</p>
            <h2>{currentPet.name}</h2>
            <p>{currentPet.breed} · {currentPet.age} · {currentPet.weight}</p>
          </div>
        </div>
        <div className="pet-card-footer">
          <span className="status-chip orange">{currentPet.status}</span>
          <button className="text-btn" onClick={() => setCurrentPetIndex(currentPetIndex === 0 ? 1 : 0)}>切换宠物</button>
        </div>
      </article>

      <div className="quick-grid">
        {quickActions.map(([icon, title, desc, target]) => (
          <button className="quick-card" key={title} onClick={() => setPage(target)}>
            <span className="quick-icon">{icon}</span>
            <strong>{title}</strong>
            <small>{desc}</small>
          </button>
        ))}
      </div>

      <SectionHeader title="今日待办" action="查看全部" onAction={() => setPage("calendar")} />
      <div className="todo-list">
        {todoItems.map((item) => (
          <div className={`todo-item ${item.tone}`} key={item.title}>
            <span>{item.icon}</span>
            <strong>{item.title}</strong>
            <button>完成</button>
          </div>
        ))}
      </div>

      <SectionHeader title="健康状态" action="查看档案" onAction={() => setPage("profile")} />
      <div className="metric-grid">
        {healthMetrics.map((metric) => (
          <div className={`metric-card ${metric.tone}`} key={metric.label}>
            <span>{metric.icon}</span>
            <small>{metric.label}</small>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </div>

      <div className="alert-card">
        <div className="alert-icon">⚠️</div>
        <div>
          <strong>异常提醒</strong>
          <p>最近 7 天体重下降 3%，建议关注食欲、饮水和排便情况。如精神变差或持续呕吐，请及时问诊。</p>
        </div>
      </div>
    </section>
  );
}

function PetProfilePage({ currentPet, setPage, currentPetIndex, setCurrentPetIndex }) {
  const fields = [
    ["宠物类型", currentPet.type],
    ["品种", currentPet.breed],
    ["年龄", currentPet.age],
    ["性别", currentPet.sex],
    ["是否绝育", currentPet.neutered],
    ["体重", currentPet.weight],
    ["体型评分", currentPet.bodyScore],
    ["所在城市", currentPet.city],
    ["疫苗记录", currentPet.vaccines],
    ["驱虫记录", currentPet.deworm],
    ["过敏史", currentPet.allergy],
    ["既往病史", currentPet.history],
    ["当前主食", currentPet.mainFood],
    ["常见症状", currentPet.symptoms]
  ];

  return (
    <section className="stack">
      <article className="pet-profile-top">
        <div className="pet-avatar large">{currentPet.avatar}</div>
        <div>
          <p className="eyebrow">健康档案</p>
          <h1>{currentPet.name}</h1>
          <p>{currentPet.breed} · {currentPet.age} · {currentPet.weight}</p>
        </div>
        <button className="mini-pill" onClick={() => setCurrentPetIndex(currentPetIndex === 0 ? 1 : 0)}>切换</button>
      </article>

      <div className="field-grid">
        {fields.map(([label, value]) => (
          <div className="field-card" key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <article className="ai-card">
        <div className="assistant-avatar">✨</div>
        <div>
          <p className="eyebrow">宠愈小助手画像</p>
          <h2>肠胃较敏感，需要控制体重，并建议关注牙齿与泌尿健康。</h2>
          <p>以上为基于档案和记录的护理参考，不能替代执业兽医诊断。</p>
        </div>
      </article>

      <div className="tag-cloud">
        {["肥胖风险", "泌尿风险", "皮肤风险", "老年护理预备", "牙齿健康"].map((tag, index) => (
          <span className={index < 2 ? "risk-tag orange" : "risk-tag green"} key={tag}>{tag}</span>
        ))}
      </div>

      <div className="profile-actions">
        <button className="primary-btn" onClick={() => setPage("subscription")}>查看会员权益</button>
        <button className="secondary-btn" onClick={() => setPage("skills")}>打开 Skill 中心</button>
      </div>
    </section>
  );
}

function FoodPage({ currentPet }) {
  const [selectedFood, setSelectedFood] = useState("葡萄");
  const result = foodResults[selectedFood];
  const recipeGoals = ["日常健康", "减重", "肠胃敏感", "术后恢复", "老年护理", "幼宠成长"];
  const [goal, setGoal] = useState("肠胃敏感");

  return (
    <section className="stack">
      <article className="feature-card food-hero">
        <div>
          <p className="eyebrow">AI 饮食管家</p>
          <h1>先查风险，再安心喂</h1>
          <p>为 {currentPet.name} 结合体重、年龄和既往敏感情况给出饮食参考。</p>
        </div>
        <span className="hero-emoji">🥣</span>
      </article>

      <article className="card">
        <SectionHeader title="能不能吃" />
        <div className="search-box">
          <span>🔎</span>
          <input value={selectedFood} onChange={(event) => setSelectedFood(event.target.value)} placeholder="输入食物名称，例如葡萄、巧克力、鸡胸肉、南瓜" />
          <button>🎙️</button>
        </div>
        <div className="chip-row">
          {Object.keys(foodResults).map((food) => (
            <button className={selectedFood === food ? "chip active" : "chip"} onClick={() => setSelectedFood(food)} key={food}>{food}</button>
          ))}
        </div>
        <FoodResultCard result={result ?? foodResults["鸡胸肉"]} selectedFood={selectedFood} />
      </article>

      <article className="card">
        <SectionHeader title="个性化食谱生成" />
        <div className="select-line">
          <span>宠物</span>
          <strong>{currentPet.avatar} {currentPet.name}</strong>
        </div>
        <div className="chip-row wrap">
          {recipeGoals.map((item) => (
            <button className={goal === item ? "chip active green" : "chip"} onClick={() => setGoal(item)} key={item}>{item}</button>
          ))}
        </div>
        <div className="recipe-card">
          <div>
            <small>今日参考食谱 · {goal}</small>
            <h3>低负担鸡肉南瓜餐</h3>
          </div>
          <MealRow name="早餐" food="低镁主粮 38g + 温水 30ml" />
          <MealRow name="晚餐" food="熟鸡胸肉 18g + 南瓜泥 8g + 主粮 24g" />
          <MealRow name="加餐" food="冻干碎 2g，训练奖励用" />
          <p className="note">自制饭需注意营养均衡，长期使用建议咨询执业兽医或兽医营养师。</p>
        </div>
      </article>

      <article className="upload-card">
        <div className="upload-visual">📸🥦</div>
        <div>
          <h2>食物拍照识别</h2>
          <p>拍下食物，AI 帮你判断宠物能不能吃。MVP 中此处为视觉占位。</p>
        </div>
        <button className="primary-btn">上传图片</button>
      </article>
    </section>
  );
}

function FoodResultCard({ result, selectedFood }) {
  const levelClass = result.level === "danger" ? "red" : result.level === "caution" ? "orange" : "green";
  return (
    <div className={`result-card ${levelClass}`}>
      <div className="result-head">
        <span className="level-dot" />
        <div>
          <small>查询结果：{selectedFood}</small>
          <h3>{result.edible}</h3>
        </div>
      </div>
      <InfoLine title="原因解释" text={result.reason} />
      <InfoLine title="如果误食了怎么办" text={result.action} />
      <InfoLine title="替代食物" text={result.alternatives} />
    </div>
  );
}

function MealRow({ name, food }) {
  return (
    <div className="meal-row">
      <span>{name}</span>
      <p>{food}</p>
    </div>
  );
}

function TriagePage({ setPage }) {
  const [showResult, setShowResult] = useState(true);
  const [text, setText] = useState("我家猫一直蹲猫砂盆，但尿不出来，已经 8 小时了。");
  const questions = ["宠物类型、年龄、体重？", "症状持续多久？", "是否进食饮水？", "精神是否萎靡？", "是否呕吐、腹泻、便血？", "是否尿不出、抽搐、呼吸异常？", "是否误食异物或有毒食物？", "是否有既往病史？"];

  return (
    <section className="stack">
      <article className="feature-card triage-hero">
        <div>
          <p className="eyebrow">宠愈小助手</p>
          <h1>请描述宠物当前异常情况</h1>
          <p>AI 会帮你判断风险等级，并整理就医建议。</p>
        </div>
        <span className="hero-emoji">🩺</span>
      </article>

      <div className="triage-scale">
        <RiskPill color="green" title="绿色" text="可居家观察" />
        <RiskPill color="orange" title="黄色" text="尽快问诊或当天就医" />
        <RiskPill color="red" title="红色" text="立即就医" />
      </div>

      <article className="chat-card">
        <div className="chat-message ai">
          <span>✨</span>
          <p>我是宠愈小助手。请告诉我症状、持续多久、精神和饮食饮水情况。遇到尿不出、抽搐、呼吸困难、便血、严重外伤或误食毒物，我会直接进入红色风险流程。</p>
        </div>
        <div className="question-grid">
          {questions.map((question) => <button key={question}>{question}</button>)}
        </div>
        <div className="input-panel">
          <textarea value={text} onChange={(event) => setText(event.target.value)} />
          <div className="input-actions">
            <button className="icon-btn">🎙️ 语音</button>
            <button className="icon-btn">📷 照片/视频</button>
            <button className="primary-btn" onClick={() => setShowResult(true)}>立即分诊</button>
          </div>
        </div>
      </article>

      {showResult && (
        <article className="triage-result red">
          <div className="result-head">
            <span className="risk-badge">红色风险</span>
            <strong>建议立即就医</strong>
          </div>
          <p>可能存在泌尿系统急症风险，尤其公猫尿闭可能危及生命。现在请不要自行喂药，请尽快前往宠物医院。</p>
          <div className="triage-block">
            <h3>现在该做什么</h3>
            <ul>
              <li>立即联系附近 24 小时宠物医院，说明“猫 8 小时无尿”。</li>
              <li>保持安静，减少刺激和搬动，准备运输笼。</li>
              <li>不要自行用药，不建议使用人用药，具体处理以执业兽医诊断为准。</li>
            </ul>
          </div>
          <div className="triage-block">
            <h3>医生问诊摘要</h3>
            <p>宠物：猫，公猫，3 岁，未绝育；症状：频繁蹲猫砂盆，8 小时无尿；伴随表现：焦躁、舔尿道口；建议准备：近期饮水、排尿记录、既往病史；可能需要尿检、B 超、血液生化等，具体以医生判断为准。</p>
          </div>
          <div className="action-row">
            <button className="danger-btn" onClick={() => setPage("hospitals")}>查看附近 24 小时医院</button>
            <button className="secondary-btn">复制问诊摘要</button>
          </div>
        </article>
      )}

      <article className="card">
        <SectionHeader title="红黄绿输出边界" />
        <InfoLine title="绿色" text="可居家观察，给出护理步骤、观察时长和升级就医信号。" />
        <InfoLine title="黄色" text="建议尽快线上问诊或当天线下就医，整理信息并提醒不要自行用药。" />
        <InfoLine title="红色" text="立即就医，展示保守急救步骤、附近医院入口和医生问诊摘要。" />
      </article>
    </section>
  );
}

function FirstAidPage({ setPage }) {
  return (
    <section className="stack">
      <article className="feature-card emergency-hero">
        <div>
          <p className="eyebrow">急救中心</p>
          <h1>先稳住，再尽快联系专业医生</h1>
          <p>这里仅提供基础安全处理和就医准备，不指导高风险医疗操作。</p>
        </div>
        <span className="hero-emoji">🚨</span>
      </article>

      <div className="emergency-grid">
        {emergencyCards.map(([title, level, todo, dont]) => (
          <article className="emergency-card" key={title}>
            <div className="emergency-head">
              <h3>{title}</h3>
              <span className={level === "红色" ? "risk-tag red" : "risk-tag orange"}>{level}</span>
            </div>
            <InfoLine title="立即要做" text={todo} />
            <InfoLine title="不要做" text={dont} />
            <InfoLine title="马上就医信号" text="精神明显变差、呼吸异常、持续疼痛、出血、无尿、反复呕吐腹泻或症状快速加重。" />
            <button className="primary-btn" onClick={() => setPage("hospitals")}>一键联系附近医院</button>
          </article>
        ))}
      </div>
    </section>
  );
}

function HospitalsPage() {
  const filters = ["距离最近", "24 小时急诊", "猫友好医院", "异宠可看", "价格透明", "评分较高", "可线上问诊"];
  return (
    <section className="stack">
      <article className="map-card">
        <div className="map-grid" />
        <div className="map-pin one">🏥</div>
        <div className="map-pin two">🐾</div>
        <div className="map-pin three">📍</div>
        <div className="map-info">
          <strong>附近医疗资源</strong>
          <p>已按距离和急诊能力为你排序</p>
        </div>
      </article>

      <div className="chip-row wrap">
        {filters.map((filter, index) => (
          <button className={index < 2 ? "chip active" : "chip"} key={filter}>{filter}</button>
        ))}
      </div>

      <article className="prep-card">
        <SectionHeader title="就医前准备" />
        <p>症状摘要：频繁蹲猫砂盆，8 小时无尿；饮水正常但焦躁，疑似泌尿急症风险。</p>
        <div className="check-list">
          {["疫苗本", "既往检查单", "呕吐物/粪便照片", "误食包装", "用药记录"].map((item) => <span key={item}>✓ {item}</span>)}
        </div>
      </article>

      {hospitals.map((hospital) => (
        <article className="hospital-card" key={hospital.name}>
          <div className="hospital-head">
            <div>
              <h2>{hospital.name}</h2>
              <p>{hospital.distance} · {hospital.open}</p>
            </div>
            <span className="rating">★ {hospital.rating}</span>
          </div>
          <div className="tag-cloud compact">
            {hospital.badges.map((badge) => <span className="risk-tag green" key={badge}>{badge}</span>)}
          </div>
          <InfoLine title="可诊疗宠物" text={hospital.pets} />
          <InfoLine title="价格透明度" text={hospital.price} />
          <p className="hospital-highlight">{hospital.highlight}</p>
          <div className="action-row">
            <button className="primary-btn">电话</button>
            <button className="secondary-btn">导航</button>
            <button className="secondary-btn">线上问诊</button>
          </div>
        </article>
      ))}
    </section>
  );
}

function ReportPage() {
  return (
    <section className="stack">
      <article className="upload-card report-upload">
        <div className="upload-visual">📋🔍</div>
        <div>
          <p className="eyebrow">检查单解释</p>
          <h1>上传报告，帮你看懂关键信息</h1>
          <p>支持检查单、诊疗账单、药品说明。AI 解释仅帮助你理解报告，不构成诊断。</p>
        </div>
        <button className="primary-btn">上传图片</button>
      </article>

      <article className="card">
        <SectionHeader title="AI 提取关键信息" />
        <div className="report-summary">
          <span>宠物：猫 · 3 岁</span>
          <span>报告类型：血常规 + 生化</span>
          <span>重点：白细胞偏高</span>
        </div>
        <div className="indicator-list">
          {labIndicators.map((item) => (
            <div className="indicator-row" key={item.name}>
              <div>
                <strong>{item.name}</strong>
                <p>{item.note}</p>
              </div>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </article>

      <article className="ai-card">
        <div className="assistant-avatar">✨</div>
        <div>
          <h2>通俗解释</h2>
          <p>这份血常规中白细胞偏高，可能提示炎症或感染，但不能单独作为诊断依据。建议结合宠物精神状态、体温、影像检查和执业兽医判断。</p>
        </div>
      </article>

      <article className="card">
        <SectionHeader title="复诊问题清单" />
        <div className="question-list">
          <p>1. 白细胞升高更可能和哪些症状相关？</p>
          <p>2. 是否需要复查血常规或增加影像检查？</p>
          <p>3. 当前护理中哪些情况需要提前复诊？</p>
          <p>4. 用药期间有哪些不良反应需要记录？</p>
        </div>
        <div className="disclaimer">AI 解释仅帮助你理解报告，不构成诊断。所有判断以执业兽医诊断为准。</div>
      </article>
    </section>
  );
}

function CalendarPage({ currentPet }) {
  const days = Array.from({ length: 30 }, (_, index) => index + 1);
  return (
    <section className="stack">
      <article className="feature-card calendar-hero">
        <div>
          <p className="eyebrow">健康日历</p>
          <h1>{currentPet.name} 的 6 月护理计划</h1>
          <p>AI 已根据档案推荐驱虫、体检、体重和复诊提醒。</p>
        </div>
        <span className="hero-emoji">📅</span>
      </article>
      <div className="calendar-grid">
        {days.map((day) => {
          const event = events.find((item) => item.day === day);
          return (
            <button className={event ? "calendar-day has-event" : "calendar-day"} key={day}>
              <span>{day}</span>
              {event && <small>{event.icon} {event.type}</small>}
            </button>
          );
        })}
      </div>
      <button className="primary-btn full">添加提醒</button>
      <article className="card">
        <SectionHeader title="AI 推荐计划" />
        <InfoLine title="驱虫" text="体外驱虫建议按产品说明和医生建议安排，记录使用日期。" />
        <InfoLine title="体重" text="每周固定时间称重，更容易发现食欲和代谢变化。" />
        <InfoLine title="复诊" text="若出现无尿、反复呕吐、精神萎靡等情况，不等待日历提醒，立即就医。" />
      </article>
    </section>
  );
}

function CommunityPage() {
  const categories = ["新手养宠", "科学喂养", "急救知识", "宠物医院避坑", "慢病护理", "老年宠", "异宠专区", "自制宠物饭", "康复日记"];
  return (
    <section className="stack">
      <article className="feature-card community-hero">
        <div>
          <p className="eyebrow">科学养宠经验社区</p>
          <h1>把经验变成更可靠的护理清单</h1>
          <p>AI 可以总结帖子、提取注意事项，并提示可能存在的风险做法。</p>
        </div>
        <span className="hero-emoji">💬</span>
      </article>
      <div className="chip-row wrap">
        {categories.map((item, index) => <button className={index === 0 ? "chip active" : "chip"} key={item}>{item}</button>)}
      </div>
      {communityPosts.map((post) => (
        <article className="post-card" key={post.title}>
          <div className="post-head">
            <span className="user-avatar">{post.pet}</span>
            <div>
              <strong>{post.user}</strong>
              <p>{post.tags.join(" · ")}</p>
            </div>
          </div>
          <h2>{post.title}</h2>
          <p>{post.summary}</p>
          <div className="post-actions">
            <span>⭐ {post.saves}</span>
            <span>💬 {post.comments}</span>
            <button>AI 总结</button>
            <button>风险做法检查</button>
          </div>
        </article>
      ))}
    </section>
  );
}

function SkillCenterPage({ setPage }) {
  const flow = ["用户描述症状", "症状采集 Agent", "风险分级 Agent", "急救指导 Agent", "医院匹配 Agent", "问诊摘要 Agent"];
  const pageTargets = ["food", "food", "triage", "firstAid", "report", "calendar", "profile", "profile", "firstAid", "triage"];
  return (
    <section className="stack">
      <article className="feature-card skill-hero">
        <div>
          <p className="eyebrow">宠物健康 Skill 中心</p>
          <h1>让 AI Agent 分工协作，帮你少慌一点</h1>
          <p>每个 Skill 都围绕风险分级、护理参考、问诊准备和资源匹配展开。</p>
        </div>
        <span className="hero-emoji">✨</span>
      </article>

      <div className="skill-grid">
        {skills.map(([icon, title, desc, scene], index) => (
          <article className="skill-card" key={title}>
            <span className="skill-icon">{icon}</span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <small>适用场景：{scene}</small>
            <button className="secondary-btn" onClick={() => setPage(pageTargets[index])}>立即使用</button>
          </article>
        ))}
      </div>

      <article className="card">
        <SectionHeader title="智能体协作流程" />
        <div className="agent-flow">
          {flow.map((step, index) => (
            <div className="flow-node-wrap" key={step}>
              <div className={index === 0 ? "flow-node user" : "flow-node"}>
                <span>{index === 0 ? "👤" : "🤖"}</span>
                <strong>{step}</strong>
              </div>
              {index < flow.length - 1 && <span className="flow-arrow">→</span>}
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function SubscriptionPage() {
  return (
    <section className="stack">
      <article className="feature-card subscription-hero">
        <div>
          <p className="eyebrow">会员订阅</p>
          <h1>为多宠家庭和长期健康管理准备</h1>
          <p>年付 Plus：168 元。适合需要分诊、报告解释和健康提醒的家庭。</p>
        </div>
        <span className="hero-emoji">👑</span>
      </article>
      {plans.map((plan) => (
        <article className={plan.featured ? "plan-card featured" : "plan-card"} key={plan.name}>
          <div className="plan-head">
            <div>
              <small>{plan.featured ? "推荐" : "计划"}</small>
              <h2>{plan.name}</h2>
            </div>
            <strong>{plan.price}</strong>
          </div>
          <div className="plan-features">
            {plan.features.map((feature) => <span key={feature}>✓ {feature}</span>)}
          </div>
          <button className={plan.featured ? "primary-btn full" : "secondary-btn full"}>{plan.featured ? "开通 Plus" : "选择此版本"}</button>
        </article>
      ))}
    </section>
  );
}

function SectionHeader({ title, action, onAction }) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      {action && <button onClick={onAction}>{action}</button>}
    </div>
  );
}

function InfoLine({ title, text }) {
  return (
    <div className="info-line">
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}

function RiskPill({ color, title, text }) {
  return (
    <div className={`risk-pill ${color}`}>
      <strong>{title}</strong>
      <small>{text}</small>
    </div>
  );
}

export default App;
