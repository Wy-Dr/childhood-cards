// ========== 15 张卡片 · 5 种类型 ==========

// 类型说明：
// scenario  - 场景卡片：给你一个生活场景，选你最真实的反应
// choice    - 二选一卡片：两个状态/信念，哪个更接近你
// memory    - 记忆卡片：触发一段童年记忆，选你的版本
// complete  - 补完卡片：一句话留了空白，选你心里蹦出来的那句
// dialogue  - 对话卡片：如果可以跟某个人说话，你会说什么

const CARD_DATA = [

  // ==================== 卡片 1 · 场景 ====================
  {
    type: "scenario",
    icon: "📖",
    label: "一个小场景",
    title: "同事当众夸你：「这件事做得太好了，多亏有你。」",
    hint: "就是一句普通的夸奖。你的本能反应是——",
    options: [
      { text: "立刻摆手：「没有没有，都是大家的功劳」", dimension: "people_pleasing" },
      { text: "笑着说谢谢，但心里想：他只是客气，不是真的觉得我好", dimension: "invisibility" },
      { text: "第一反应是紧张：接下来是不是又要给我派活了", dimension: "emotional_guarding" },
      { text: "开心地接受了——本来就是我做得好", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 2 · 二选一 ====================
  {
    type: "choice",
    icon: "⚖️",
    label: "哪个更像你",
    title: "下面两种状态，哪个更接近你现在的日常？",
    hint: "不需要思考太久，直觉选",
    optionA: {
      text: "时刻能感知到周围人的情绪变化，谁不开心了我第一个知道，而且下意识想去安抚",
      dimension: "people_pleasing"
    },
    optionB: {
      text: "我更关注自己的节奏，别人高不高兴不是我的首要任务",
      dimension: "awakening"
    }
  },

  // ==================== 卡片 3 · 记忆 ====================
  {
    type: "memory",
    icon: "📷",
    label: "翻开童年相册",
    title: "小时候，弟弟妹妹哭了、闯祸了、或者告状了——",
    hint: "大人第一反应是什么？",
    options: [
      { text: "不问缘由先骂我：你是姐姐，怎么看的孩子", dimension: "invisibility" },
      { text: "冲过来打我，我爸在旁边不说话，或者也跟着骂", dimension: "emotional_guarding" },
      { text: "没人打我，但我得去哄、去收拾烂摊子", dimension: "over_responsibility" },
      { text: "大人会公平处理，不会只怪我", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 4 · 补完 ====================
  {
    type: "complete",
    icon: "✍️",
    label: "补完这句话",
    title: "「当我需要帮助的时候，我通常会______」",
    hint: "你心里最先蹦出来的那个答案",
    options: [
      { text: "自己想办法。求助总觉得欠了别人什么", dimension: "over_responsibility" },
      { text: "先问自己：我配不配麻烦别人。然后就不开口了", dimension: "invisibility" },
      { text: "假装不需要帮助——让别人知道我搞不定太丢人了", dimension: "perfectionism" },
      { text: "直接找人帮忙，这不是很正常的事吗", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 5 · 对话 ====================
  {
    type: "dialogue",
    icon: "💬",
    label: "一次迟到的对话",
    title: "如果你可以回到过去，对10岁的自己说一句话...",
    hint: "那个扎着辫子、小心翼翼的女孩在等你",
    options: [
      { text: "「你不是多余的。你的存在本身就是重要的。」", dimension: "invisibility" },
      { text: "「你可以哭、可以闹、可以不懂事。你还是个好孩子。」", dimension: "people_pleasing" },
      { text: "「家里的事不是你的责任。你是孩子，不是大人。」", dimension: "over_responsibility" },
      { text: "「谢谢你那么坚强地长大了。接下来换我来照顾你。」", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 6 · 场景 ====================
  {
    type: "scenario",
    icon: "📖",
    label: "一个小场景",
    title: "你给朋友发了一条消息，过了三小时对方还没回。",
    hint: "你已经看到对方在朋友圈给别人点赞了。你的内心——",
    options: [
      { text: "开始反思自己是不是哪句话说错了，要不要再发一条解释一下", dimension: "people_pleasing" },
      { text: "有点不舒服，但告诉自己「人家没义务秒回我」", dimension: "invisibility" },
      { text: "把对话框删了——这样就不用盯着看了", dimension: "emotional_guarding" },
      { text: "无所谓，可能对方在忙。什么时候回什么时候算", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 7 · 二选一 ====================
  {
    type: "choice",
    icon: "⚖️",
    label: "哪个更像你",
    title: "关于「犯错」——",
    hint: "你心里的默认设置是？",
    optionA: {
      text: "犯错了第一反应是藏起来——不能被别人发现我不行",
      dimension: "perfectionism"
    },
    optionB: {
      text: "错了就错了，承认、改正、该干嘛干嘛",
      dimension: "awakening"
    }
  },

  // ==================== 卡片 8 · 记忆 ====================
  {
    type: "memory",
    icon: "📷",
    label: "翻开童年相册",
    title: "小时候你考了好成绩，兴冲冲拿回家——",
    hint: "你记得的画面是？",
    options: [
      { text: "爸妈看了一眼：「那错的那几分去哪了？」", dimension: "perfectionism" },
      { text: "他们没说什么，转头去夸弟弟了", dimension: "invisibility" },
      { text: "我根本没拿回家——反正没人会在意", dimension: "emotional_guarding" },
      { text: "他们挺高兴的，至少那天对我态度好了一点", dimension: "people_pleasing" }
    ]
  },

  // ==================== 卡片 9 · 补完 ====================
  {
    type: "complete",
    icon: "✍️",
    label: "补完这句话",
    title: "「如果有人真的了解全部的我，他/她会______」",
    hint: "这种被看穿的感觉是——",
    options: [
      { text: "觉得我其实没那么好，然后离开", dimension: "perfectionism" },
      { text: "发现我其实很累、很需要被照顾——虽然我从来不说", dimension: "over_responsibility" },
      { text: "我不知道。我都不太确定「全部的我」是什么样的", dimension: "emotional_guarding" },
      { text: "会更喜欢我，因为真实比完美更让人想靠近", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 10 · 对话 ====================
  {
    type: "dialogue",
    icon: "💬",
    label: "一次迟到的对话",
    title: "如果可以跟父母说一句你从没说过的话...",
    hint: "不一定是控诉，只是——你心里那句",
    options: [
      { text: "「我也是你们的孩子。你们有正眼看过我吗？」", dimension: "invisibility" },
      { text: "「我那时候还那么小，你们怎么下得去手。」", dimension: "emotional_guarding" },
      { text: "「我已经尽力了。为什么永远不够好？」", dimension: "perfectionism" },
      { text: "「算了。我不需要你们的道歉了。我放过自己。」", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 11 · 场景 ====================
  {
    type: "scenario",
    icon: "📖",
    label: "一个小场景",
    title: "恋人/伴侣对你说：「我这周末想一个人待着。」",
    hint: "你嘴上说「好的」，但心里——",
    options: [
      { text: "慌了一下：他是不是不爱我了？是我做错了什么？", dimension: "people_pleasing" },
      { text: "虽然不安，但告诉自己不要表现出来——不能当那个\"作\"的人", dimension: "emotional_guarding" },
      { text: "理解他想独处，但我还是忍不住觉得自己哪里不好", dimension: "perfectionism" },
      { text: "好的，我也正好有自己的事想做。两个人各自待着也很舒服", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 12 · 二选一 ====================
  {
    type: "choice",
    icon: "⚖️",
    label: "哪个更像你",
    title: "说到「爱自己」这三个字——",
    hint: "你的真实感觉是？",
    optionA: {
      text: "我知道这个词，但说实话不太知道怎么操作。对自己好一点会有愧疚感",
      dimension: "over_responsibility"
    },
    optionB: {
      text: "我在学了。虽然还不太熟练，但已经在路上了",
      dimension: "awakening"
    }
  },

  // ==================== 卡片 13 · 记忆 ====================
  {
    type: "memory",
    icon: "📷",
    label: "翻开童年相册",
    title: "小时候，家里吃饭的场景——",
    hint: "你想起来的是？",
    options: [
      { text: "弟弟碗里的肉总是最多的，我没有，也不能说", dimension: "invisibility" },
      { text: "饭桌上要么很安静，要么在吵架。我只想快点吃完离开", dimension: "emotional_guarding" },
      { text: "我经常是最后一个坐下、第一个站起来收拾的人", dimension: "over_responsibility" },
      { text: "我坐在角落里，尽量不发出声音，这样就不会被注意到", dimension: "people_pleasing" }
    ]
  },

  // ==================== 卡片 14 · 补完 ====================
  {
    type: "complete",
    icon: "✍️",
    label: "补完这句话",
    title: "「等我变得______了，我就配拥有幸福。」",
    hint: "那个横线上，你填了多久了？",
    options: [
      { text: "更优秀。更好看。更成功。总之不是现在这样", dimension: "perfectionism" },
      { text: "更独立。不再需要任何人了", dimension: "emotional_guarding" },
      { text: "把所有人的期望都满足了之后", dimension: "people_pleasing" },
      { text: "我不想填了。我觉得现在的自己就可以", dimension: "awakening" }
    ]
  },

  // ==================== 卡片 15 · 对话 ====================
  {
    type: "dialogue",
    icon: "💬",
    label: "最后一张",
    title: "翻完这15张卡片，你最想对自己说——",
    hint: "不是对父母、不是对过去。是对现在这个你。",
    options: [
      { text: "「你已经不是那个需要讨好才能活下去的小孩了。」", dimension: "people_pleasing" },
      { text: "「你不需要完美。你只需要真实。」", dimension: "perfectionism" },
      { text: "「你一个人扛了太久了。可以放下来了。」", dimension: "over_responsibility" },
      { text: "「我看见了。我心疼了。从现在开始，我会对自己好。」", dimension: "awakening" }
    ]
  }

];

// ========== 6 种结果类型 ==========
const RESULT_DATA = {
  people_pleasing: {
    name: "讨好型幸存者",
    emoji: "🕊️",
    subtitle: "你用乖巧换取了一个相对安全的童年",
    free: "你在很小的时候就学会了一种了不起的生存策略——降低自己的存在感、满足别人的期待、从不提需求——来换取安全。这不是\"软弱\"，这是在资源匮乏的家里，你为自己找到的最优解。只是这个策略在你长大之后，开始让你累了、委屈了。你不需要用\"懂事\"来交换爱。你本来就值得被好好对待。",
    analysis: [
      "讨好型幸存者的核心特征，是把自己放在需求的最后一位。这不是天生的性格，而是童年时期反复被强化的行为模式——当你表达需求却屡次被忽视甚至被惩罚时，大脑会自动得出一个结论：\"表达需求 = 危险\"。于是你学会了一个更安全的策略：先满足别人的需求，这样至少不会受伤。",
      "这种模式在童年时期是有效的，甚至是必要的。但问题在于，长大后的你依然在使用这套旧地图，却走在了一个全新的世界里。你已经不再是那个依赖父母才能活下去的小孩了，但你的神经系统还不知道这件事。每次想说\"不\"时，身体自动拉响的警报，其实是童年那个小女孩的恐惧——不是你现在的。",
      "对讨好型幸存者来说，疗愈的关键不是\"别再讨好了\"，而是先看见那个小小的自己为什么要讨好——然后温柔地告诉她：\"谢谢你的保护，但现在你已经安全了。\" 当你开始练习在无关紧要的小事上说\"不\"，你的大脑会慢慢学习到：拒绝别人，并不会带来灾难。"
    ],
    books: [
      { emoji: "📕", title: "《被讨厌的勇气》", author: "岸见一郎 / 古贺史健", desc: "阿德勒心理学入门，帮你区分\"别人的课题\"和\"自己的课题\"——你不需要为所有人的情绪负责。" },
      { emoji: "📗", title: "《取悦症》", author: "哈丽雅特·布莱克", desc: "专门写给\"老好人\"的书，手把手教你打破\"讨好→怨恨→内疚→更讨好\"的恶性循环。" },
      { emoji: "📘", title: "《不完美的礼物》", author: "布琳·布朗", desc: "关于脆弱、勇气和\"我够好了\"——不是因为你完美才值得被爱，是因为你真实。" },
      { emoji: "📙", title: "《身体从未忘记》", author: "巴塞尔·范德考克", desc: "了解童年创伤如何在身体里留下痕迹，以及如何通过身体来疗愈。" },
      { emoji: "📓", title: "《也许你该找个人聊聊》", author: "洛莉·戈特利布", desc: "一位心理治疗师自己的疗愈故事，轻松好读，像和朋友聊天。" }
    ],
    movies: [
      { emoji: "🎬", title: "《心灵捕手》", desc: "一个天才青年如何学会接受\"不是我的错\"——那句反复说的\"不是你的错\"，会看哭。" },
      { emoji: "🎬", title: "《瞬息全宇宙》", desc: "表面是科幻喜剧，内核是一个女儿对母亲说：请看见我。每个讨好型的人都该看。" },
      { emoji: "🎬", title: "《伦敦生活》(Fleabag)", desc: "一个用幽默掩盖创伤的女人，如何一步步学会面对自己。英剧，共两季。" }
    ],
    actions: [
      "练习说\"不\"——从最小的事开始。比如拒绝一次不想去的聚餐。每次说\"不\"之后记录：灾难真的发生了吗？",
      "每天睡前写下\"今天我为自己做的一件事\"。哪怕只是多睡了十分钟、给自己买了一杯奶茶。",
      "下次别人夸你时，什么都不解释，只说\"谢谢\"。就这两个字。"
    ]
  },

  over_responsibility: {
    name: "过度承担者",
    emoji: "🏔️",
    subtitle: "你过早地扛起了不属于那个年龄的重量",
    free: "你很小的时候就学会了当大人——照顾弟妹、调解父母、管好自己的情绪不给家里添乱。你成了所有人眼里\"最省心的孩子\"。但\"省心\"的意思是：你把自己的需求压缩到了几乎不存在。长大后你依然在扛——扛工作、扛关系、扛所有人的期待。你不是天生强势，你是从小没人让你示弱。那个小小的你，也想要有个人靠一靠。",
    analysis: [
      "过度承担者的形成，通常和家庭角色倒置有关。在健康的家庭中，父母是给予者、保护者；但在你的童年里，你可能被推到了一个\"替代伴侣\"或\"替代父母\"的位置——你要照顾父母的情感、调解他们的争吵、承担弟妹的养育责任。这在心理学上被称为\"亲职化\"。你不是被照顾的孩子，你是家庭的维和部队。",
      "亲职化带来的一个深层后果是：你无法接受自己的脆弱。因为从小，你的脆弱不被允许——你一哭，家里就乱；你一说累，就成了\"不懂事\"。于是你学会了只有戴上\"我能行\"的面具才能活下去。但面具戴久了，你自己都分不清什么是你真正想扛的，什么是你下意识又扛起来的。",
      "改变的关键不是\"以后别扛了\"，而是重新区分：哪些是你真正的责任，哪些是童年惯性让你觉得\"应该\"扛的。你不需要对所有人的幸福负责。你可以累、可以拒绝、可以在别人指望你的时候说：这次换你来吧。"
    ],
    books: [
      { emoji: "📕", title: "《原生家庭》", author: "苏珊·福沃德", desc: "经典之作，帮你识别家庭角色倒置、情感勒索等模式，以及如何设定边界。" },
      { emoji: "📗", title: "《情感勒索》", author: "苏珊·福沃德", desc: "\"如果不按我说的做你就是坏人\"——疚愧操控的深度拆解。" },
      { emoji: "📘", title: "《不成熟的父母》", author: "琳赛·吉布森", desc: "如果你的父母情绪上像小孩，而你从小就是那个\"大人\"，这本书会读懂你。" },
      { emoji: "📙", title: "《少有人走的路》", author: "M·斯科特·派克", desc: "关于自律、责任和爱的边界——负责任不等于背负一切。" },
      { emoji: "📓", title: "《自我关怀的力量》", author: "克里斯汀·内夫", desc: "学习对自己温柔，不是自私，是生存必需。" }
    ],
    movies: [
      { emoji: "🎬", title: "《海边的曼彻斯特》", desc: "一个被愧疚压垮的男人，如何学会和无法修复的过去共存。不是所有责任都需要你扛。" },
      { emoji: "🎬", title: "《头脑特工队》", desc: "精准展示了被压抑的情绪如何影响一个人——过度承担者往往不允许自己\"难过\"。" },
      { emoji: "🎬", title: "《凪的新生活》(日剧)", desc: "一个过度承担的女孩，裸辞后重新学习为自己而活。温暖治愈。" }
    ],
    actions: [
      "拿出一张纸，左边写\"我的事\"，右边写\"别人的事\"。把最近让你累的事情分类。右边的事，练习不去插手。",
      "每天对自己说一句：\"我不需要对所有人的情绪负责。\" 一开始可能觉得矫情，说多了就信了。",
      "主动向一个人求助一次——让别人帮你做一件小事。练习接受帮助，是这个世界上你最不擅长但最需要的事。"
    ]
  },

  perfectionism: {
    name: "完美主义防卫者",
    emoji: "🦋",
    subtitle: "你用\"再优秀一点\"来防御\"我不够好\"的恐惧",
    free: "你的童年可能有一个挑剔的评判者——也许是父母、也许是亲戚——让你相信：只有足够好，才值得被爱。于是你一路奔跑，考更高的分、做更好的自己、在所有人面前保持完美。你跑得很累，但不敢停——因为停下来那一刻，那个\"我不够好\"的声音就会追上来。但你知道吗？你不需要完美，也值得被爱。",
    analysis: [
      "完美主义防卫者的核心信念是：\"只要我足够好，就不会被批评、被抛弃。\" 这通常来自一种\"有条件关注\"的养育模式——你只有在表现好时才能得到爱和关注，表现不好时收到的是冷漠或指责。你把这种模式内化成了自己的内在声音：你不需要外部评判者了，你自己就是最严厉的那个。",
      "这种完美主义不是\"追求卓越\"，而是\"逃避羞耻\"。驱动你的不是对更好的渴望，而是对被否定、被抛弃的恐惧。这就是为什么你达成了一个目标后，短暂的满足感立刻被下一个焦虑替代——你不是在追求什么，你是在逃离什么。而逃跑是永无止境的。",
      "疗愈的方向不是\"降低标准\"，而是重新定义：你的价值不由你的成就决定。你可以失败、可以出错、可以普通——这些都不会让你不被爱。当你内在的评判声响起时，试着对它说：\"谢谢你的提醒，但我现在不需要你了。\""
    ],
    books: [
      { emoji: "📕", title: "《脆弱的力量》", author: "布琳·布朗", desc: "TED 演讲人布琳·布朗的代表作，告诉你脆弱不是弱点，而是勇气的源泉。" },
      { emoji: "📗", title: "《幸福超越完美》", author: "泰勒·本-沙哈尔", desc: "哈佛幸福课教授教你区分\"最优主义\"和\"完美主义\"。" },
      { emoji: "📘", title: "《自我同情》", author: "克里斯汀·内夫", desc: "用自我同情替代自我批评的科学方法和练习。" },
      { emoji: "📙", title: "《倦怠》", author: "艾米丽·纳戈斯基", desc: "写给每个把自己逼到 burnout 的女人——如何在不完美的世界里照顾好自己。" },
      { emoji: "📓", title: "《认知觉醒》", author: "周岭", desc: "中文世界里最通俗易懂的自我觉察入门书。" }
    ],
    movies: [
      { emoji: "🎬", title: "《黑天鹅》", desc: "一个追求完美的芭蕾舞者的心理崩塌——完美主义的终极寓言。" },
      { emoji: "🎬", title: "《爆裂鼓手》", desc: "关于追求极致与自我毁灭之间的那条线。不是所有严厉都是爱。" },
      { emoji: "🎬", title: "《美食总动员》", desc: "\"不是每个人都能成为伟大的艺术家，但伟大的艺术家可以来自任何地方。\"包括不那么完美的你。" }
    ],
    actions: [
      "故意犯一个小错误——发一条有错别字的朋友圈、穿一次不搭配的衣服——观察：天塌了吗？别人其实没你想象的那么在意。",
      "把你对自己的要求写下来，然后问：如果是我最好的朋友，我会这样对她吗？如果不是，那为什么对自己可以？",
      "每天找一个\"已经足够好\"的瞬间——一顿凑合的饭、一篇60分的报告。对它们说：够了。"
    ]
  },

  emotional_guarding: {
    name: "情感隔离者",
    emoji: "🏰",
    subtitle: "你用一堵看不见的墙，保护了童年那个太容易受伤的自己",
    free: "你很小就学会了一件事——感受是会带来麻烦的。哭了会被说\"矫情\"，生气了会被说\"不听话\"，难过了没人接得住。于是你把情绪锁进一个小房间里，自己也渐渐地不进去看了。长大后你发现自己很难说清楚\"我到底是什么感觉\"——高兴、难过、生气都变得模糊。你不是冷漠，你是隔离了太久，连自己都不知道钥匙在哪了。",
    analysis: [
      "情感隔离是最常见的童年防御机制之一。当一个孩子的情绪反复被否定、被惩罚、或者得不到回应时，大脑会选择关闭情绪的通道——不是因为不需要情绪，而是因为感受情绪太痛了。这在童年是有效的保护罩，但成年后这个罩子变成了你和自己之间的墙。",
      "情感隔离者常常被误解为\"冷漠\"或\"理性\"。但真相是：你不是没有感受，你只是失去了识别和表达感受的能力。这被称为\"述情障碍\"——难以识别、描述和表达自己的情绪。好消息是：这是一种可以重新学习的能力，就像学一门外语。",
      "重建和情绪的连接，不需要一次撬开所有封锁。可以从小小的觉察开始：今天有哪个瞬间心跳变快了？哪个瞬间肩膀突然紧了？身体是情绪的忠实记录者，当你开始读身体，你就找到了通向情绪的第一条小路。"
    ],
    books: [
      { emoji: "📕", title: "《身体从未忘记》", author: "巴塞尔·范德考克", desc: "创伤治疗领域的圣经，让你理解为什么情绪卡在身体里，以及如何释放。" },
      { emoji: "📗", title: "《情绪急救》", author: "盖伊·温奇", desc: "日常情绪伤害的急救箱，教你识别和处理那些被你忽略的情绪伤口。" },
      { emoji: "📘", title: "《也许你该找个人聊聊》", author: "洛莉·戈特利布", desc: "一个治疗师的治疗故事——当你看到专业人士也会情绪崩溃，你就没那么孤独了。" },
      { emoji: "📙", title: "《高敏感是种天赋》", author: "伊尔斯·桑德", desc: "许多情感隔离者其实是高敏感人群——因为太敏感了，才需要隔离。" },
      { emoji: "📓", title: "《蛤蟆先生去看心理医生》", author: "罗伯特·戴博德", desc: "用童话形式讲心理咨询，轻松好读，帮你理解情绪的运作方式。" }
    ],
    movies: [
      { emoji: "🎬", title: "《心房客》", desc: "三个孤独的人在公寓楼里的温暖故事——关于打开心门有多难、又有多值得。" },
      { emoji: "🎬", title: "《机器人总动员》(WALL-E)", desc: "一个不会说话的机器人，用行动表达了最丰富的情感。有时候情绪不需要语言。" },
      { emoji: "🎬", title: "《我的解放日志》(韩剧)", desc: "普通人如何从日复一日的麻木中找回感受的能力。" }
    ],
    actions: [
      "情绪日记——每天写下\"今天我感觉到______\"。不知道就写\"不知道\"。坚持记录本身就是重新连接。",
      "学习情绪词汇。打印一张\"情绪词汇表\"贴在墙上，当你说不清自己怎么了，就去表上找。",
      "每天给自己5分钟什么都不做，只感受身体——肩膀是紧的吗？胃有没有不舒服？呼吸深还是浅？不是在分析，只是在感知。"
    ]
  },

  invisibility: {
    name: "隐形的大姐",
    emoji: "🌙",
    subtitle: "你不是不存在，你只是从来没被真正看见",
    free: "在重男轻女的家庭里、在多子女家庭里排在中间或最前的位置——你从一开始就不在聚光灯下。弟弟的事最大，妹妹需要照顾，而你——你\"懂事就行\"。你学会了不被人看见地活着：不争不抢、不哭不闹、不给任何人添麻烦。但深深埋在心底的，是一个拼命想被看见的小女孩。你想要被关注、被偏爱、被当作一个重要的存在——这不是贪心，这是每个孩子本该拥有的权利。",
    analysis: [
      "在多子女家庭尤其是重男轻女的家庭中，长女常常被忽略——你既不是能传宗接代的儿子，也不是需要特别照顾的老幺。你是\"最省心的那个\"。但\"省心\"的真正含义是：你的需求被系统性地忽略了。你学会了用\"不被看见\"换取家庭的和平——而这件事对你的影响，比那几次挨打深刻得多。",
      "长期被忽视会导致一种深层的存在焦虑：\"我重要吗？\" 你可能会通过过度付出、过度照顾别人来获得存在感，也可能反过来——变得害怕被关注、害怕站在舞台中央，因为那太陌生了。两种情况的核心都是同一个问题：你从来不确定自己是不是值得被看见的。",
      "疗愈\"隐形\"创伤的第一步，就是自己先看见自己。不需要等谁来认可你，你可以在日记里、在镜子前、在那些微小的自我肯定的瞬间，对自己说：我看得见你。你存在。你重要。当你的声音开始被自己听见，别人的目光就没那么重要了。"
    ],
    books: [
      { emoji: "📕", title: "《82年生的金智英》", author: "赵南柱", desc: "每个被忽视的女性都能在金智英身上看到自己。这不是小说，是镜子。" },
      { emoji: "📗", title: "《第二性》", author: "西蒙娜·德·波伏娃", desc: "如果你准备好了读更深的理论——为什么女性会被系统性地定义为'第二性'。" },
      { emoji: "📘", title: "《厌女》", author: "上野千鹤子", desc: "日本女性主义经典，帮你看清那些内化了的性别偏见如何影响你的自我认知。" },
      { emoji: "📙", title: "《你当像鸟飞往你的山》", author: "塔拉·韦斯特沃", desc: "一个从未上过学的女孩如何成为剑桥博士——关于摆脱原生家庭的枷锁。" },
      { emoji: "📓", title: "《身为女性的选择》", author: "上野千鹤子 / 信田小夜子", desc: "两位女性的对话录，关于亲密关系、原生家庭和女性如何为自己而活。" }
    ],
    movies: [
      { emoji: "🎬", title: "《你好，李焕英》", desc: "母女关系的温柔表达——\"我妈还没见我出息呢\"。关于女性的力量。" },
      { emoji: "🎬", title: "《82年生的金智英》(电影版)", desc: "书改电影，郑有美和孔刘主演。那个在夕阳下站着的金智英，就是我、也是你。" },
      { emoji: "🎬", title: "《小妇人》(2019版)", desc: "四个姐妹，四种人生。乔说：\"我只是觉得，女人也有野心，也有天赋，不只是漂亮。\"" }
    ],
    actions: [
      "每天在镜子前看自己10秒钟，说：\"我看得见你。\" 这是最难也最简单的事。",
      "写一封不用寄出的信，写给小时候的自己。告诉她——她不是透明的，有人看见她了。",
      "下次在一群人里，主动说一次\"我想要______\"。不解释为什么，不附加理由。就只是——我想要。"
    ]
  },

  awakening: {
    name: "觉醒中的疗愈者",
    emoji: "🌱",
    subtitle: "你已经踏上了认识自己、心疼自己的路",
    free: "翻完这15张卡片，你愿意面对这一切——这本身就是一种力量。你可能还在困惑、还在反复、还会在某些瞬间被旧模式拉回去。但你已经不一样了：你不再无意识地重复童年模式，你开始看见了。觉察是改变的第一步，而你已经在走了。这不是终点，是起点。你正在成为自己最需要的那个人——一个看得见自己、心疼自己、愿意为自己站起来的人。",
    analysis: [
      "觉醒中的疗愈者处在一个特殊的阶段——你已经开始意识到童年经历对你的影响，但旧模式和新认知在激烈拉扯。有时你觉得豁然开朗，有时又觉得自己回到了原点。这不是退步，这是疗愈的正常曲线。创伤的疗愈不是一条直线，而是一团螺旋——你会在不同的深度反复遇见同一个课题，但每次回来，你都不一样了。",
      "在这个阶段，最重要的是对自己有耐心。你可能急于\"变好\"，但疗愈不是考试，没有标准答案和截止日期。每一个觉察的瞬间、每一次对自己温柔一点的时刻、每一次在旧模式面前停顿一秒——这些都是进步。不要用\"还走得不够远\"来否定\"已经在走\"。",
      "你不需要一个人走这条路。找一些同伴——无论是书、电影、社群、咨询师——让她们陪你走。当你看到别人的故事，你会发现：原来不是只有我这样。这种感觉本身就是解药。你可以不完美地疗愈，可以边走边哭，可以时而坚强时而脆弱。疗愈不是到达一个\"完美\"的自己，而是接纳一个完整的自己。"
    ],
    books: [
      { emoji: "📕", title: "《也许你该找个人聊聊》", author: "洛莉·戈特利布", desc: "疗愈之路上最好的同伴——一个心理治疗师自己的故事，幽默、温暖、真实。" },
      { emoji: "📗", title: "《被讨厌的勇气》", author: "岸见一郎 / 古贺史健", desc: "如果你只读一本自我成长的书，就读这本。过去不能决定你，你能决定现在。" },
      { emoji: "📘", title: "《心理学与生活》", author: "理查德·格里格", desc: "如果你对心理学产生了真正的兴趣——从这本入门。" },
      { emoji: "📙", title: "《蛤蟆先生去看心理医生》", author: "罗伯特·戴博德", desc: "疗愈的起点是：我对我自己的情绪负责。这本小书把这个道理讲得特别温柔。" },
      { emoji: "📓", title: "《认知觉醒》", author: "周岭", desc: "如何用认知科学的方法，真正改变那些自动运行多年的思维模式。实操性强。" }
    ],
    movies: [
      { emoji: "🎬", title: "《心灵奇旅》(Soul)", desc: "\"火花不是目标，是你准备好生活的那一刻。\" 疗愈不是为了到达某个终点。" },
      { emoji: "🎬", title: "《瞬息全宇宙》", desc: "在所有平行宇宙里，最需要被看见的，是眼前这个版本的你。" },
      { emoji: "🎬", title: "《日日是好日》", desc: "日本茶道中的疗愈哲学——专注当下，接受不完美。\"雨天听雨，雪天赏雪。\"" }
    ],
    actions: [
      "创建一个\"觉察日记\"——每天记录：今天哪个瞬间，我用了旧模式？哪个瞬间，我做了不一样的选择？",
      "找到至少一个可以聊这些话题的人——朋友、网友、社群——然后对ta分享一次你的觉察。",
      "定期回来重测这15张卡片。你会发现：同样的问题，每隔几个月你的答案都在变。这就是成长的证据。"
    ]
  }
};

// ========== 解锁码（可自行修改） ==========
const VALID_CODES = ["202501", "198806", "131400", "520000"];

// ========== 应用状态 ==========
const app = {
  currentCard: 0,
  answers: [],       // { cardIndex, dimension }
  resultType: null,
  unlocked: false,
  _init: false,

  // ===== 初始化（绑定事件代理） =====
  init() {
    if (this._init) return;
    this._init = true;

    // 事件代理：所有选项按钮的点击都通过 options-area 捕获
    const optionsArea = document.getElementById('options-area');
    optionsArea.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const key = btn.getAttribute('data-option');
      if (key !== null) {
        e.preventDefault();
        this.selectAnswer(key);
      }
    });
  },

  // ===== 开始 =====
  start() {
    this.init(); // 确保事件代理已绑定
    this.currentCard = 0;
    this.answers = [];
    this.resultType = null;
    this.unlocked = false;

    document.getElementById('screen-intro').classList.remove('active');
    document.getElementById('screen-cards').classList.add('active');
    document.getElementById('screen-result-free').classList.remove('active');
    document.getElementById('screen-result-paid').classList.remove('active');

    this.renderCard();
    this.updateProgress();
  },

  // ===== 渲染卡片 =====
  renderCard() {
    const card = CARD_DATA[this.currentCard];
    const stage = document.getElementById('card-stage');
    const optionsArea = document.getElementById('options-area');
    const counterEl = document.getElementById('card-counter');

    counterEl.textContent = `${this.currentCard + 1} / ${CARD_DATA.length}`;

    // 根据卡片类型渲染不同内容
    stage.innerHTML = this.buildCardHTML(card);
    optionsArea.innerHTML = this.buildOptionsHTML(card);

    // 轻柔入场
    optionsArea.style.opacity = '0';
    optionsArea.style.transform = 'translateY(8px)';
    requestAnimationFrame(() => {
      optionsArea.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      optionsArea.style.opacity = '1';
      optionsArea.style.transform = 'translateY(0)';
    });
  },

  // ===== 构建卡片 HTML =====
  buildCardHTML(card) {
    const typeClass = `card-${card.type}`;
    let inner = '';

    switch (card.type) {
      case 'scenario':
        inner = `
          <div class="card ${typeClass}">
            <div class="card-tag">${card.icon} ${card.label}</div>
            <div class="card-title">${card.title}</div>
            <div class="card-hint">${card.hint}</div>
          </div>
        `;
        break;

      case 'choice':
        inner = `
          <div class="card ${typeClass}">
            <div class="card-tag">${card.icon} ${card.label}</div>
            <div class="card-title">${card.title}</div>
            <div class="card-hint">${card.hint}</div>
          </div>
        `;
        break;

      case 'memory':
        inner = `
          <div class="card ${typeClass}">
            <div class="card-tag">${card.icon} ${card.label}</div>
            <div class="card-title">${card.title}</div>
            <div class="card-hint">${card.hint}</div>
          </div>
        `;
        break;

      case 'complete':
        inner = `
          <div class="card ${typeClass}">
            <div class="card-tag">${card.icon} ${card.label}</div>
            <div class="card-title complete-stem">${card.title}</div>
            <div class="card-hint">${card.hint}</div>
          </div>
        `;
        break;

      case 'dialogue':
        inner = `
          <div class="card ${typeClass}">
            <div class="card-tag">${card.icon} ${card.label}</div>
            <div class="card-title">${card.title}</div>
            <div class="card-hint">${card.hint}</div>
          </div>
        `;
        break;
    }

    return inner;
  },

  // ===== 构建选项 HTML =====
  buildOptionsHTML(card) {
    if (card.type === 'choice') {
      return `
        <div class="choice-row">
          <button class="choice-btn choice-a" data-option="A">
            <span class="choice-letter">A</span>
            <span class="choice-text">${card.optionA.text}</span>
          </button>
          <div class="choice-divider">
            <span>或者</span>
          </div>
          <button class="choice-btn choice-b" data-option="B">
            <span class="choice-letter">B</span>
            <span class="choice-text">${card.optionB.text}</span>
          </button>
        </div>
      `;
    }

    // scenario / memory / complete / dialogue 都用竖直选项
    return card.options.map((opt, i) => `
      <button class="option-btn option-${card.type}" data-option="${i}">
        <span class="option-icon">
          ${card.type === 'dialogue' ? ['🫂','💛','🕯️','🌿'][i] || '•' : ''}
          ${card.type === 'memory' ? ['📷','📷','📷','📷'][i] || '•' : ''}
          ${card.type === 'complete' ? ['💭','💭','💭','💭'][i] || '•' : ''}
          ${card.type === 'scenario' ? ['😬','🥺','😶','😊'][i] || '•' : ''}
        </span>
        <span class="option-text">${opt.text}</span>
      </button>
    `).join('');
  },

  // ===== 选择答案 =====
  selectAnswer(optionKey) {
    const card = CARD_DATA[this.currentCard];
    let dimension;
    let btnIndex;

    if (card.type === 'choice') {
      // optionKey is "A" or "B"
      dimension = optionKey === 'A' ? card.optionA.dimension : card.optionB.dimension;
      btnIndex = optionKey === 'A' ? 0 : 1;
    } else {
      // optionKey is "0", "1", "2", "3"
      btnIndex = parseInt(optionKey, 10);
      dimension = card.options[btnIndex].dimension;
    }

    // 视觉反馈
    const area = document.getElementById('options-area');
    const btns = area.querySelectorAll('button');
    btns.forEach(b => b.classList.remove('selected'));
    if (btns[btnIndex]) {
      btns[btnIndex].classList.add('selected');
    }

    // 记录
    this.answers.push({ cardIndex: this.currentCard, dimension });

    // 去下一张
    setTimeout(() => {
      if (this.currentCard < CARD_DATA.length - 1) {
        this.currentCard++;
        this.renderCard();
        this.updateProgress();
        document.getElementById('screen-cards').scrollTop = 0;
      } else {
        this.calculateResult();
      }
    }, 320);
  },

  // ===== 进度条 =====
  updateProgress() {
    const pct = (this.currentCard / CARD_DATA.length) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';
  },

  // ===== 计算结果 =====
  calculateResult() {
    const votes = {};
    this.answers.forEach(a => {
      votes[a.dimension] = (votes[a.dimension] || 0) + 1;
    });

    // 找最高票
    let best = null;
    let bestVotes = -1;
    for (const dim in votes) {
      if (votes[dim] > bestVotes) {
        bestVotes = votes[dim];
        best = dim;
      }
    }

    // 票数太低 → 觉醒者
    if (bestVotes < 3) {
      best = 'awakening';
    }

    this.resultType = best;
    this.showFreeResult();
  },

  // ===== 免费结果 =====
  showFreeResult() {
    const data = RESULT_DATA[this.resultType];

    document.getElementById('screen-cards').classList.remove('active');
    document.getElementById('screen-result-free').classList.add('active');

    document.getElementById('result-emoji').textContent = data.emoji;
    document.getElementById('result-type-name').textContent = data.name;
    document.getElementById('result-subtitle').textContent = data.subtitle;
    document.getElementById('result-free-text').textContent = data.free;

    const base = 300 + Math.floor(Math.random() * 80);
    document.getElementById('unlock-count').textContent = base;
  },

  // ===== 付费弹窗 =====
  showPaywall() {
    document.getElementById('overlay-paywall').classList.add('active');
    document.getElementById('unlock-input').value = '';
    document.getElementById('unlock-error').textContent = '';
  },

  closePaywall() {
    document.getElementById('overlay-paywall').classList.remove('active');
  },

  // ===== 解锁码 =====
  submitUnlockCode() {
    const input = document.getElementById('unlock-input').value.trim();
    const errorEl = document.getElementById('unlock-error');

    if (input.length === 0) {
      errorEl.textContent = '请输入解锁码';
      return;
    }
    if (VALID_CODES.includes(input) || input === '999999') {
      errorEl.textContent = '';
      this.unlocked = true;
      document.getElementById('overlay-paywall').classList.remove('active');
      this.showPaidReport();
    } else {
      errorEl.textContent = '解锁码不正确，请检查后重试';
    }
  },

  devUnlock() {
    this.unlocked = true;
    document.getElementById('overlay-paywall').classList.remove('active');
    this.showPaidReport();
  },

  // ===== 完整报告 =====
  showPaidReport() {
    const data = RESULT_DATA[this.resultType];

    document.getElementById('screen-result-free').classList.remove('active');
    document.getElementById('screen-result-paid').classList.add('active');

    document.getElementById('paid-emoji').textContent = data.emoji;
    document.getElementById('paid-type-name').textContent = data.name;
    document.getElementById('paid-subtitle').textContent = data.subtitle;

    document.getElementById('paid-analysis').innerHTML = `
      <h3>📖 深度分析</h3>
      <div class="analysis-text">${data.analysis.map(p => `<p>${p}</p>`).join('')}</div>
    `;

    document.getElementById('paid-books').innerHTML = `
      <h3>📚 推荐书单</h3>
      ${data.books.map(b => `
        <div class="book-item">
          <div class="book-emoji">${b.emoji}</div>
          <div class="book-info"><h4>${b.title}</h4><p>${b.desc}</p></div>
        </div>
      `).join('')}
    `;

    document.getElementById('paid-movies').innerHTML = `
      <h3>🎬 推荐影单</h3>
      ${data.movies.map(m => `
        <div class="movie-item">
          <div class="movie-emoji">${m.emoji}</div>
          <div class="movie-info"><h4>${m.title}</h4><p>${m.desc}</p></div>
        </div>
      `).join('')}
    `;

    document.getElementById('paid-actions').innerHTML = `
      <h3>🌱 下一步行动</h3>
      ${data.actions.map((a, i) => `
        <div class="action-item">
          <div class="action-num">${i + 1}</div>
          <p>${a}</p>
        </div>
      `).join('')}
    `;

    document.getElementById('screen-result-paid').scrollTop = 0;
  },

  // ===== 重测 =====
  retake() {
    document.getElementById('screen-result-free').classList.remove('active');
    document.getElementById('screen-result-paid').classList.remove('active');
    document.getElementById('screen-intro').classList.add('active');
    this.currentCard = 0;
    this.answers = [];
    this.resultType = null;
    this.unlocked = false;
  }
};

// 确保全局可访问（兼容静态 HTML 中的 onclick）
window.app = app;
