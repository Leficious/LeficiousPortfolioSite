import type { GalleryEntry, GalleryTag } from "./gallery";
import type { MediaItem, Project, ProjectSection } from "./projects";

type ProjectTranslation = Pick<Project, "title" | "role" | "summary" | "scope" | "outcomes" | "overview" | "authorNote" | "externalLink" | "downloads" | "references"> & {
  sections: Array<Pick<ProjectSection, "eyebrow" | "title" | "body"> & { captions?: string[] }>;
  mediaCaptions?: string[];
};

const projectTranslations: Record<string, ProjectTranslation> = {
  remarque: {
    title: "Remarque",
    role: "主策划与主笔编剧",
    summary:
      "以五天实习为框架的叙事纹身游戏：贴模板、控速描线，同时与四位推门而入的客人聊完各自的故事。",
    scope:
      "南加州大学电影艺术学院（USC SCA）CTIN 541 / 534 四人 Unity 6 团队项目（主策划与编剧、程序、美术与可用性测试、制作人）。",
    outcomes: [
      "共同主导概念转型，设计核心循环与 3×3 评价矩阵，并独立完成五日主线对话、往来书信与全部评价文案。",
      "统筹全员配音录制与响度规范，设计角色 Lumi，并整理 USC SCI 301 可用性实验室测试数据推动上线前迭代。",
    ],
    overview:
      "学院派纹身新星 Caliper 被导师 Epicurious 派到街角小店实习一周，弄清自己的作品究竟“缺了什么”。屏幕上只有精度% 会显示为数字，客人的舒适度全靠表情、语气与对话反馈，玩家必须在干净的线条和椅上的人之间做取舍。",
    authorNote:
      "在四人团队每周试玩的节奏里，最棘手的是视线分配：贴着曲线描线和读对白都在抢玩家的眼睛。后来改用全屏手臂叠加界面、补齐全员配音，并把选项改成松手后弹出，才让两边顺下来。",
    externalLink: {
      url: "https://leficious.itch.io/remarque",
      label: "在 itch.io 上试玩",
    },
    downloads: [
      {
        url: "/projects/remarque/Remarque_GDD.pdf",
        label: "下载 GDD 设定文档 (EN PDF)",
      },
      {
        url: "/projects/remarque/Remarque_Master_Dialogue_Script.pdf",
        label: "下载完整英文剧本 (PDF)",
      },
      {
        url: "/projects/remarque/Day_and_Night_Wrong_or_Right_Script.pdf",
        label: "下载转型前原型剧本 (EN PDF)",
      },
    ],
    mediaCaptions: [
      "《Remarque》官方上线预告片。",
      "涵盖五天完整流程、周四过劳桥段与周五自由手绘结局的无剪辑实机演示。",
    ],
    sections: [
      {
        eyebrow: "01 / 概念转型与核心支柱",
        title: "概念转型与体验目标",
        body: [
          "《Remarque》起步时是一个基调很压抑的战时读心原型《Day and Night, Wrong or Right》。早期课堂试玩里，玩家觉得氛围太沉重，很快就不在意角色的去向。横向对比了四种贴近交谈的服务职业（穿孔师、临床治疗师、药剂师、纹身师）后，我们找到了一个手里有事做、又能自然聊下去的动作。",
          "纹身把操作和人直接绑在一起：沿模板描线需要专注，拖针太快客人会疼，坐在纹身椅上又天然有聊天的理由。标题 Remarque 带三层意思：法语版画里的边缘余笔（remarque）、英文 remark（留意眼前的人），以及 re-mark（顺着旧纹身或旧疤重画，而不是盖掉抹除）。",
          "清晨店门的主菜单用亲手描出“OPEN”开店作为入口，在任何教程文字出现前先教完鼠标落针，接着由导师 Epicurious 的来信引出五天实习。",
        ],
        captions: [
          "店面木质招牌横幅：周一至周五预约制街角纹身店。",
          "清晨主菜单：亲手描出“OPEN”翻牌开店，第一时间引入鼠标落针操作。",
          "序幕：导师 Epicurious 的来信（Caveat 手写字体），交代五日实习安排。",
        ],
      },
      {
        eyebrow: "02 / 周一至周五宏架构",
        title: "五日“串珠式”叙事与机制递进",
        body: [
          "整周流程按“串珠式（String-of-Pearls）”分成三幕：日常（周一至周三）、断裂（周四）与释放（周五深夜）。在范围锁定时裁掉了原定的第五位客人 Lethe，保持周一到周五每天一位客人的规整节奏，方便一次通关。",
          "每位客人在原有循环上加一个小变化，也带着各自对纹身的态度。周一厨师 Mise 因为打赌来纹儿童菜单汉堡，正好承接交互教学；周二下播的虚拟主播 Lumi 加入前臂内侧无标记痛区与实时人格切字；周三前贝斯手 Coda 要求把飞燕直接对位在歪斜褪色的旧五线谱上而不是涂黑盖掉；周四早上，严重缺觉的 Caliper 迎来了 Epi 的旧同学 Vector 和一张线条笔直的折纸鹤图纸。",
        ],
        captions: [
          "五日宏观架构图：周一至周五推进节奏、双轴循环及终局结构（中文版）。",
          "第 1 天（周一）：Mise 拿着儿童菜单汉堡来兑现一场轻松的赌约。",
          "第 3 天（周三）：手动对位模板，将 Coda 的飞燕直接接在旧五线谱上方。",
        ],
      },
      {
        eyebrow: "03 / 双轴张力与解耦评价",
        title: "显性精度、非数值舒适度与解耦评价",
        body: [
          "玩法的拉扯来自鼠标循环（贴模板 → 左键描线 → 右键擦除晕墨 → 蘸墨 → 缩放平移 → 对话）里的不对称反馈：精度% 一直以数字条显示在屏幕上，客人舒适度却没有原始数值，只能靠立绘神情、液态情绪脸谱、拖针过快或碰到敏感区时的痛呼以及无限时对话选项来判断。",
          "早期版本用加权求和算星级，玩家就算不顾客人、光靠高描线精度也能拿高星。可用性实验室后我们改成乘积模型（星级 = 舒适度 × 精度），只要任何一边失手，星级就会掉下来。同时把 Goggle Maps 评语拆进独立的 3×3 精度×舒适度网格（双轴各分低、中、高三档），覆盖前三位客人并搭配 Vector 的固定剧情评价，让评语准确反映到底是手抖还是态度问题。",
        ],
        captions: [
          "松手触发选项：实验室迭代后改为等待左键松开再弹出无限时的 [+]/[0]/[-] 对话分支。",
          "第 2 天（周二）：全屏手臂叠加界面同屏显示精度% 条、Lumi 立绘与情绪脸谱，前臂内侧藏有无标记痛区。",
          "每日结算：Coda 的拍立得照片与从独立 3×3 网格抽取的 Goggle Maps 评价卡片。",
        ],
      },
      {
        eyebrow: "04 / 编剧、字体与音频导演",
        title: "剧本撰写、专属字体与配音导演",
        body: [
          "作为唯一编剧，我完成了从序幕到终章的完整主线剧本，包括无限时三阶选项、过速痛呼、多结局分支、两封手写信、拍立得题字以及评价矩阵。每位客人都有各自的口吻和节奏，让对话在描线间隙保持简短好辨认。",
          "为了让玩家盯着针尖时不用分神就能认出说话人，每个角色和信件都配了专属字体：Caliper 用 Lora，Epi 来信用 Caveat，Caliper 回信用 Architects Daughter，Mise 用 Shantell Sans，Coda 用 Alegreya Italic，Vector 用 Jost。我同步设计的 Lumi 会在对话中途实时切字：私下用 Space Mono，切到虚拟主播 SugarLumi 营业口吻时立刻变成 DynaPuff。",
          "早期静音试玩表明看字会一直把视线从模板拉走，所以我统筹了全员配音与音频管线，安排试音、痛呼与高潮段补录，并把配音、授权配乐与拟音统一规范到一致的响度。",
        ],
        captions: [
          "实时切字：Lumi 切入 SugarLumi 营业状态时，立绘神态与字体同步从 Space Mono 切换为 DynaPuff。",
        ],
      },
      {
        eyebrow: "05 / 断裂与释放",
        title: "周四机制断裂与周五界面剥离",
        body: [
          "周四和周五没有靠过场动画收尾，而是直接改动纹身操作本身。周四，Vector 带来亡弟 Ori 折的纸鹤，先用建筑制图笔把所有褶皱拉成了直线。严重缺觉的 Caliper 在描线时逐步陷入干扰：慢眨眼暗角、模板重影、手腕漂移与配乐音高微降，临近收笔时触发手部抽筋滑出模板、台灯白闪、配乐骤断为耳鸣并转入宽画幅定格。",
          "Caliper 以为画毁了整件作品，Vector 却觉得歪掉的那一笔反而更像弟弟原本折出的纸鹤。周五深夜则通过界面减法作结：打烊后 Caliper 给自己左臂自由落墨，模板、精度条、情绪 HUD 与配乐全部撤掉，只留轻柔针鸣；随后写回信、把五张拍立得钉上软木板，并在可自由涂鸦的片尾留白画布里支持导出纪念 PNG。",
        ],
        captions: [
          "第 4 天（周四）：渐进暗角、重影模板与手腕漂移一路推高至强制失手。",
          "第 5 天（周五深夜）：移除模板、精度条、立绘 HUD 与配乐，转为安静的自由手绘。",
          "片尾界面：五张拍立得钉在可自由涂鸦的片尾留白画布旁，支持导出 PNG 纪念图。",
        ],
      },
      {
        eyebrow: "06 / 实测数据与迭代历程",
        title: "多轮试玩与 USC 可用性实验室",
        body: [
          "开发中的每次大改动都直接来自试玩观察。早期 Mise 原型证实多格分屏会让玩家完全忽略对话，所以我们重做成全屏手臂叠加界面与贴近针尖的气泡；范围锁定时裁掉了第五位客人 Lethe，移除催促跳字的全局与选项倒计时，补上交互教学，并取消硬性精度失败门槛，让画歪的局也能完整看到评价。",
          "随后在 USC SCI 301 可用性实验室做的单向玻璃正式测试，与早期非正式试玩形成对照：整体评分上升，易懂度、上手速度、视觉与主题表现都有明显改善，难度体感也从偏简单回到适中。观测同时暴露了三个问题：玩家快扫开场信削弱了背景理解、划动中途弹出选项打断手感，以及较短的测试槽很难玩到周四。上线前我们逐一做了修复：松手弹出选项、模板边缘舒适度提示、中性选项微调、收紧开场节奏与乘积 3×3 评价矩阵。",
        ],
        captions: [
          "问卷对比（非正式试玩 vs USC 正式可用性实验室）：易懂度、上手速度与视觉表现提升，同时暴露并修复了开场信被略读的问题。",
          "难度与时长分布：难度体感由偏简单回到适中，并对照实验室测试时长与完整通关流程的进度覆盖。",
        ],
      },
      {
        eyebrow: "07 / 团队分工与项目复盘",
        title: "团队分工与设计复盘",
        body: [
          "明确的职责划分让四人团队每周迭代顺畅得多。我负责核心玩法系统、概念转型、完整剧本与评价矩阵、配音与音频导演、Lumi 角色设计及实测分析；程序负责 Unity 6 纹身与模板系统、周四过劳效果和纹身图案；美术与可用性负责其余角色立绘、2D 工作室场景并主持实验室测试；制作人负责设计日志、QA 与范围控制。",
          "这个项目最直接的经验是：精细描线和静音阅读天生会抢眼睛。把无声文本放在画面角落必然有一边被忽略；结合全员配音、近针尖气泡与松手弹出选项，操作和对话才真正合拍。",
        ],
      },
    ],
  },
  "still-life": {
    title: "静物",
    role: "独立游戏与关卡设计",
    summary:
      "第一人称超现实空间解谜：静止无声的动物充当压力板配重、断口桥梁与齿轮塞，而怕黑的台灯伙伴依靠你的引导与温暖前行。",
    scope:
      "使用 Unity 6 独立完成（thatgamecompany 主办 thatgamejam #02 机制类第 2 名 / 513 份作品），源自南加州大学（USC）Peter Brinson 教授课程课题 [情境化玩家角色 4：梦游者（世界作为谜题）](https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-4---The-Dreamer,-World-as-Enigma)（独立游戏与关卡设计、Maya 建模绑定、AI 辅助 C# 原型）。",
    outcomes: [
      "以独立开发者身份在 thatgamecompany 主办的 thatgamejam #02 中获机制类第 2 名（共 513 份参赛作品）。",
      "搭建涵盖五间展厅的线性设施，核心 2 号房采用无冗余四阶段多层架构，每阶段必须将当前全部解锁配重同步投入升降梯、桥梁、聚光灯座与闸门。",
      "在 Maya 中建模并绑定台灯伙伴，设计其五种响应状态（逃跑、发抖、抚摸回暖、跳跃跟随、遇险停步），配合三色地面导流线实现零 HUD 引导。",
    ],
    overview:
      "在这座单色版画质感的展览馆兼铸造厂中，动物与日常器物的行为线索被对调：动物静静立在展座上，台灯却怕黑发抖、受惊跳逃并在你手心回暖，五间展厅顺着这一反差把操作习惯一步步推向终局反转。",
    authorNote:
      "《静物》是我为南加大 Peter Brinson 课程做的作品，想测试纯关卡设计能不能在零对白下靠操作习惯本身把主题讲明白。前三间房里的每块踏板、断口和冲压机都在强化同一套直觉，让 4 号房的反转直接落在玩家自己手里。",
    externalLink: {
      url: "https://leficious.itch.io/still-life",
      label: "在 itch.io 上试玩",
    },
    downloads: [
      {
        url: "/projects/still-life/Still_Life_GDD_ZH.pdf",
        label: "下载 GDD 设定文档 (PDF)",
      },
      {
        url: "/projects/still-life/Still_Life_1Page_Pitch_ZH.pdf",
        label: "下载一页立项提案 (PDF)",
      },
    ],
    references: [
      {
        url: "https://itch.io/jam/thatgamejam02/results",
        label: "thatgamejam #02 赛事结果（机制类第 2 名 / 513 份作品）",
      },
      {
        url: "https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-4---The-Dreamer,-World-as-Enigma",
        label: "Peter Brinson：梦游者（世界作为谜题）",
      },
    ],
    mediaCaptions: [
      "《静物 Still Life》官方预告片。",
      "跨越五间展厅与纯白终局苏醒的完整实机流程演示。",
    ],
    sections: [
      {
        eyebrow: "01 / 核心前提、赛题配乐与解谜循环",
        title: "角色倒置、赛题配乐结构与核心循环",
        body: [
          "《静物》源自南加州大学（USC）Peter Brinson 教授环境叙事框架中的 [情境化玩家角色 4：梦游者（The Dreamer, World as Enigma）](https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-4---The-Dreamer,-World-as-Enigma)。常规解谜考察物理规则允许什么，而“梦游者”遵循梦境逻辑，让机制本身充当隐喻，玩家解开机关的过程就是在演出作品想表达的含义（参考包括《爱丽丝梦游仙境》、《Papo & Yo》与今敏《红辣椒》）。结合雷内·马格利特（René Magritte）的物体悖论，本作对调了动物与家用器物的行为线索。",
          "作品为 thatgamejam #02 开发，五间展厅的节奏呼应作曲家 Jason Grace 的三段式赛题配乐：开篇黑暗中的开关咔哒声与稀疏八音盒旋律，启发了 1 号房台灯受惊逃跑与静止动物对峙的开场；中段发条节拍下的温暖弦乐，对应 2 号与 3 号房搬运配重并护送台灯的核心循环；尾声骤然切断的机械寂静，引出 4 号房工业粉碎机的反转与 5 号房的纯白苏醒。",
          "每间展厅都沿用三步循环：将静止动物放上黄铜压力板、地板断口或冲压机齿轮槽；用聚光灯座定身宝箱怪并关闭冷风喷口；随后护送台灯就位光敏插座，协同重型踏板打开出口。",
        ],
        captions: [
          "主视觉横幅（POSE // PULSE）：陈列于上层档案架配重底座上的大马与老虎。",
          "由作曲家 Jason Grace 创作的 thatgamejam #02 赛题配乐：开关与八音盒（1 号房）、发条节拍与弦乐（2 与 3 号房）、骤然机械静默（4 与 5 号房）。",
          "展览馆总平面与门锁动线图：涵盖 1 至 5 号房与连接走廊的正交关卡平面图。",
          "3D 剖面主菜单界面（POSE // PULSE）：展现多层档案架、台灯伙伴与静止动物的整体空间。",
          "加载界面档案蓝图（FIG. 01: 马）：以工程制图形式将动物标定为标准化配重硬件。",
          "在 Autodesk Maya 中独立建模的台灯伙伴 3D 网格。",
          "Maya 关节骨骼层级绑定，在运行时由程序化脚本驱动动画反馈。",
        ],
      },
      {
        eyebrow: "02 / 配重分级体系",
        title: "标准化配重分级与规格例外",
        body: [
          "为了避免物理堆叠带来的计算混乱，馆内所有动物均采用规整、等步进的配重分级，从轻型禽类递进至重型大型动物。整份目录里只有一个打破标尺的例外：FIG. 04: 台灯伙伴被标定为不规整的家用器物重量，为 4 号房的传感器判定埋下伏笔。",
        ],
      },
      {
        eyebrow: "03 / 1 号房与 1 号走廊",
        title: "无文字伙伴引导与路线软门锁",
        body: [
          "1 号房（书房与大马）在零文字教学下完成两半核心机制的引导。走近书桌会令台灯受惊闪光并跳下桌面沿外圈逃跑；追逐途中中央地舱开启，大马乘液压台升起堵住逃跑回路，让玩家能拦下台灯并按住左键抚摸灯罩令其回暖。",
          "安抚后，台灯会跳跃跟随并自动跳上出口光敏插座，配合压住出口踏板的大马开门。1 号走廊随即引入第一道护送限制：宝箱怪会让台灯停步发抖，直到玩家把猫放上金色踏板激活聚光灯座，用光束将宝箱怪悬浮定身。",
        ],
        captions: [
          "1 号房：大马从中央地舱升起，封堵环形跑道并拦下受惊逃跑的台灯。",
          "1 号走廊：将猫放上金色踏板激活聚光灯座，用金色光束将宝箱怪悬浮定身以护送台灯通过。",
        ],
      },
      {
        eyebrow: "04 / 2 号房",
        title: "三层生物档案馆：无冗余组合式推进",
        body: [
          "2 号房展开为三层立体大厅（一层中庭、二层夹层与三层顶层），四个递进阶段中分布着七只动物。为防止闲置道具跳过后续门锁，每个阶段都严格执行无冗余全额分配：解锁下一只动物时必须将当前全部可用动物同步部署在升降梯、聚光踏板、断口桥梁与展柜闸门上，迫使玩家不断回收并重排旧配置。",
          "长颈鹿是双用途道具：既可横倒架在二层与三层断口充当过道桥，也能在过桥拉闸后重新收回充当重型展柜配重。阶段 3 解锁鹿之后，长颈鹿会永久固定在三层断口上，避免玩家在顶层终局阶段把自己困在高处。",
        ],
        captions: [
          "2 号房动线与门锁平面图：三层立体档案馆完整标注动物展柜、聚光灯座、升降梯与长颈鹿桥梁动线。",
          "2 号房全景概览（“Bridge the Gaps.”）：横跨三层档案馆的广角视野，展现悬浮炼金瓶、盘旋飞书、一层的小鸡、宝箱怪与升降梯框架。",
          "双用途道具：将长颈鹿横放架设在二层断口上搭桥过闸，随后再收回充当展柜配重。",
        ],
      },
      {
        eyebrow: "05 / 2 号走廊与 3 号房",
        title: "低温车间与逆向断电踏板",
        body: [
          "2 号走廊引入横贯通道的低温冷风喷口：玩家可以直接穿过寒流，怕冷的台灯却会在风口边缘结霜停步，必须用黄铜断电踏板切断气流。",
          "3 号房（低温车间）以“取走即断电”踏板反转常规压力板逻辑：预置动物初始压在供能踏板上，持续驱动阻挡台灯的冷风喷口。抱起动物一举两得：既能立刻关闭冷风开辟安全通路，又能腾出重型配重去卡死中央冲压机的三处齿轮槽。",
        ],
        captions: [
          "2 号走廊与 3 号房动线与门锁平面图：低温冷风流向、“取走即断电”踏板，以及连接中央冲压机的三条绿色导流线。",
          "2 号走廊：低温冷风阻断发抖的台灯，直到玩家用狗压住断电踏板。",
          "3 号房全景概览（“Keep it warm.”）：沿结霜钢制走道望向企鹅与中央冲压机的三处发光卡塞槽。",
          "机械卡塞：将老虎直接塞入中央齿轮卡塞槽以停住冲压机主齿轮。",
          "用大马锁死顶层飞轮后，最后一条绿色导流线熄灭，中央冲压机永久锁定开启。",
        ],
      },
      {
        eyebrow: "06 / 4 号房与 5 号房终局",
        title: "工业粉碎机门锁前的习惯反转",
        body: [
          "进入 3 号走廊与 4 号房前，加载蓝图 FIG. 04: 台灯伙伴附有一行批注：“它在黑暗中发抖、像活物一样依偎你的手心，但在展览馆传感器眼里，它依然只是一件无生命物品。”在 4 号房四向延伸的钢网空间中央，工业粉碎机挡住去路，屏幕提示“投入 1 件物品以继续（INSERT 1 OBJECT TO PROCEED）”，料斗旁坐着小狗。",
          "在前三间展厅反复把动物当作配重工具后，玩家会下意识把狗投入料斗，机器立刻拉响红光警报（“安全机制触发：检测到活体生物！”）并将小狗完好弹出。四周没有其他散落道具，反转不靠一句台词就能成立：静止的动物一直都是活物，唯有台灯符合传感器的“无生命物品”判定。投入台灯后，5 号房的纯白门廊开启：单色排线滤镜消融，小狗苏醒过来，开始呼吸、竖耳、歪头并摇起尾巴。",
        ],
        captions: [
          "3 号走廊、4 号房与 5 号房动线与门锁平面图：四向重复钢网平台、工业粉碎机反转门锁与 5 号房纯白终局。",
          "加载界面伏笔（FIG. 04: 台灯伙伴）：蓝图批注点明传感器仍将台灯视作无生命硬件。",
          "粉碎机拒绝小狗（“检测到活体生物！”）：将狗投入料斗触发红色安全警报并将其完好弹出。",
          "4 号房粉碎机门锁：小狗被活体传感器拒绝后，发抖的台灯成为唯一可被接受的无生命物品。",
          "5 号房（纯白空间）：离开单色版画滤镜后，小狗苏醒过来，开始呼吸、歪头注视并摇起尾巴。",
        ],
      },
      {
        eyebrow: "07 / 视觉呈现与关卡复盘",
        title: "视觉反差、导流线寻路与设计总结",
        body: [
          "美术反差在 4 号房之前一直默默铺垫误导：动物采用平面单色交叉排线与零待机动作，看起来像馆藏标准件；台灯与宝箱怪则带有手绘抖动轮廓、遇冷颤抖与暖色光晕。",
          "多层空间内，直角地面与墙面导流线将每处机关与目标直接相连（青色对应闸门与升降梯，金色对应聚光灯座，绿色对应冲压机卡塞槽），无需悬浮 UI 就能交代跨楼层因果；配合 2 号房无冗余配重约束，既保持了空间可读性，也避免了跳关。",
        ],
      },
    ],
  },
  "an-echo-has-no-shape": {
    title: "回声无形",
    role: "独立游戏与关卡设计",
    summary:
      "围绕单一回声按键构建的第一人称无 UI 探索解谜，三大区域各自改变环境对同一次发声的反馈与门锁规则。",
    scope:
      "历时四周使用 Unity 6 独立完成，源自南加州大学（USC）Peter Brinson 教授课程课题 [情境化玩家角色 2：旅人（世界作为在场）](https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-2---The-Traveler,-World-as-Presence)（独立游戏与关卡设计、无 UI 寻路、AI 辅助 C# 原型）。",
    outcomes: [
      "在单一连续场景中搭建浓雾盆地，在零 HUD 路标、零小地图、零加载界面下连通中央中枢与三大分支区域。",
      "围绕同一个回声按键构建三套区域规则：真伪浮冰验证（冰川之海）、三翼街区顺序叠加（遗忘之城）与静默触发岔口门锁（幻影之森）。",
    ],
    overview:
      "我在四周内独立完成了《回声无形》，测试当玩家输入被固定为单一核心动作（按 E 释放回声、按 F 交互）时，仅靠关卡布局与区域规则变化能在连续中枢辐射盆地里撑起多大深度的探索。",
    authorNote:
      "我玩过的许多回声定位原型只把声波当成黑暗里的手电筒：脉冲照出轮廓之后，玩家输入和空间的关系就不再变化了。在南加大 Peter Brinson 的课程里，我想让每个区域改变“按 E”对寻路的意义，直到最后走进一片只有停手不按才会敞开的森林。",
    externalLink: {
      url: "https://leficious.itch.io/an-echo-has-no-shape",
      label: "在 itch.io 上试玩",
    },
    downloads: [
      {
        url: "/projects/an-echo-has-no-shape/An_Echo_Has_No_Shape_GDD_ZH.pdf",
        label: "下载 GDD 设定文档 (PDF)",
      },
    ],
    references: [
      {
        url: "https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-2---The-Traveler,-World-as-Presence",
        label: "Peter Brinson：旅人（世界作为在场）",
      },
    ],
    mediaCaptions: [
      "《回声无形》官方预告片。",
      "跨越三大区域与黄金大门结局的完整实机流程演示。",
    ],
    sections: [
      {
        eyebrow: "01 / 关卡设计支柱",
        title: "走位节奏驱动探索与单一按键约束",
        body: [
          "《回声无形》基于南加州大学（USC）Peter Brinson 教授环境叙事框架中的 [情境化玩家角色 2：旅人（The Traveler, World as Presence）](https://peterbrinson.github.io/teach/PBOH/Design/Storytelling/Situated-Player-Role-2---The-Traveler,-World-as-Presence)。不同于依靠文字线索拼凑过往情节的“调查者（Investigator）”，“旅人”通过当下的移动与注意力感知世界：站在哪里、何时停步、倾听什么，直接决定环境显露什么。在这座盆地里，发声位置与主动留白本身就是核心解谜规则。",
          "玩家的操作全程不变：带范围与冷却的回声脉冲（按 E）和石碑交互（按 F）。省去战斗、背包和技能解锁后，所有区域变化都必须来自关卡布局与声波反馈。",
        ],
        captions: [
          "主视觉：玩家的纯白回声脉冲与塞壬的洋红干扰波在冰川之海正面交汇。",
        ],
      },
      {
        eyebrow: "02 / 区域规则矩阵",
        title: "同一按键在三大区域中的规则变体",
        body: [
          "每条分支各自针对玩家按 E 探路时形成的一种习惯，并改变环境对声波的回应方式。",
        ],
      },
      {
        eyebrow: "03 / 区域 1：冰川之海",
        title: "侧翼安全航线、直线诱饵捷径与真伪信号求证",
        body: [
          "第一人称水面跳台如果所有亮起的落点都安全会沦为机械跑图，如果要求严苛的跳跃手感又容易受挫。冰川之海把挑战放在起跳前的航线求证上。",
          "检查点之间的浮冰分为常驻锚点岛、沿侧翼弧线布置的隐形实体浮冰（玩家按 E 永远将其显形为纯白），以及排布在诱人直线捷径上的无碰撞诱饵假冰。周期扩散的塞壬洋红干扰波会把一部分真冰染成洋红、另一部分抹回浓雾，同时把大多数假冰也点亮为洋红。面对可能是真冰也可能是陷阱的洋红信号，玩家必须在锚点岛驻足，用自己的白波确认纯白实体浮冰后再起跳。",
        ],
        captions: [
          "区域 1 动线与浮冰分类平面图（冰川之海）：侧翼安全主航线（蓝箭）对比直线捷径上的无碰撞塞壬诱饵陷阱（红虚线箭）。",
          "白波验证实体浮冰：玩家在双生冰塔前释放白色回声，确认可靠的纯白实体浮冰。",
          "区域 1 黄金完成态：交互终点石碑平息塞壬干扰，整条航线锁定为常驻黄金态。",
        ],
      },
      {
        eyebrow: "04 / 区域 2：遗忘之城",
        title: "三翼街区顺序回路与越界重置门锁",
        body: [
          "在遗忘之城中，每座地标只能显形废墟街区的一层建筑结构，没有任何单座雕像能独自复原全城。玩家必须按严格的顺时针次序走完三座侧翼街区，把建筑图层一层层叠起来。",
          "交互中心广场石碑只显形基础街道骨架（阶段 0）。三座侧翼雕像依次叠加新的层次：西南翼缪斯（阶段 1）加入庭院花园与林木，东南翼统治者（阶段 2）增添石拱门与市民剪影，东北翼建筑师（阶段 3 至 4）补全高层墙体与屋顶，把全城锁定为黄金态。如果乱序激活雕像或在完成前越过外围边界，中心广场会发出高速重置波，把未锁定的图层清空回阶段 0。",
        ],
        captions: [
          "区域 2 三翼街道回路与重置边界平面图（遗忘之城）：从中心广场依次经由西南缪斯、东南统治者与东北建筑师街区的顺时针回路及外围重置边界。",
          "阶段 0（中心广场）：基础街道骨架与中心广场石碑。",
          "阶段 1（西南缪斯街区）：天蓝雾场、庭院花园、飞鸟与林木图层。",
          "阶段 2（东南统治者街区）：绯红雾场、宏伟拱门与市民剪影。",
          "阶段 3（东北建筑师街区）：翡翠雾场与高层墙体屋顶结构。",
          "阶段 4（黄金完成态）：全部建筑图层同时显形并锁定为常驻黄金态。",
          "黄金完成态下的遗忘之城街道第一人称平视视角。",
        ],
      },
      {
        eyebrow: "05 / 区域 3：幻影之森",
        title: "主干道岔口虚幻门锁与静默窗口",
        body: [
          "通往西南终点哨塔的主干岔口横亘着无碰撞的虚幻树墙。玩家释放白色回声时，白波会把假墙和真实林墙照出一样的轮廓，让直行主路看起来像死胡同，迫使高频按 E 的玩家绕进漫长的外围回路。",
          "当玩家发声一次并在白波消退后克制不按，森林中心会回传一道覆盖全域的翠绿回应波，暂时消融所有虚幻树墙让玩家直穿。如果在这段窗口内过早再按 E，眼前会立刻出现声波相撞并截断绿波，令树墙重新闭合。",
        ],
        captions: [
          "区域 3 岔口虚幻门锁与绕行回路平面图（幻影之森）：静默后穿墙直达哨塔的主干动线（绿箭）对比盲目高频按 E 被迫绕行的长走廊回路（红虚线箭）。",
          "林间主干走廊中被回声唤醒的导引流光。",
          "穿过消融的岔口树墙后抵达的西南终点拱门与哨塔。",
        ],
      },
      {
        eyebrow: "06 / 世界布局与寻路",
        title: "中枢辐射式动线与多尺度无 UI 寻路",
        body: [
          "为了省去 HUD 路标、小地图和加载界面，整座盆地搭在围绕中央石之纪念碑展开的单一连续场景里。交互中枢石碑点亮三条导引流光起点后，玩家可以按任意顺序探索三大分支。",
          "玩家依靠由远及近的四层空间线索定向：全域范围的黄金完成回响与高空天际光柱、区域边界平滑过渡雾色与配乐的缓冲带、主干道上由回声唤醒的地面导引流光，以及近身检查点常驻的微弱剪影。",
        ],
        captions: [
          "世界总览与中枢辐射动线图：中央中枢 (H)、三条区域主干动线 (1/2/3)、区域间次级连通路径及双层雾效过渡边界。",
          "中央中枢初始状态 (0/3)：玩家释放白色回声照亮中央巨石环与预言石碑。",
          "中央中枢完成状态 (3/3)：三座区域光柱全亮，中央三石塔黄金大门开启。",
        ],
      },
      {
        eyebrow: "07 / 设计复盘",
        title: "试玩调优与复盘",
        body: [
          "让玩家的白色脉冲在冷却结束前提前消退，在两次发声之间留出了清晰的暗场空白，使塞壬干扰波和森林绿波都能在地形上清楚辨认。",
          "幻影之森的试玩暴露出一段很窄的时机窗口：延迟太短会让玩家跑动时无意误触，拖到冷却结束又会撞上“冷却一好就按 E”的惯性。把森林回应放进暗场间隙，并让过早按 E 当面截断绿波令树墙闭合，比单纯靠石碑诗句提示有效得多，大幅提高了玩家自主解谜的比例。",
        ],
      },
    ],
  },
  starshore: {
    title: "星岸",
    role: "独立技术设计师",
    summary: "将移动、技能、自动索敌、背包、商店与数据驱动拾取物串联为完整闭环的玩法原型。",
    scope: "历时 15 周的个人原型；角色和环境视觉资产来自第三方。",
    outcomes: [
      "用共享数据结构打通移动、技能、索敌、背包、商店和掉落系统。",
      "以通用 Actor 和 Data Table 驱动拾取物与商店内容，减少一次性蓝图和手工界面。",
    ],
    overview: "《星岸》重点验证如何把几套中小型玩法系统真正接到同一个闭环里。我独立完成了玩法逻辑、角色与动画蓝图、关卡搭建、UI 和系统整合。",
    authorNote: "《星岸》最初来自一个很直接的念头：为什么有些动漫风动作 RPG 操作起来特别顺？我不想只做一段角色控制器演示，于是继续加入索敌、技能、物品、商店，以及让整个玩法循环真正成立的各种小系统。",
    mediaCaptions: ["《星岸》原型的完整实机演示。"],
    sections: [
      { eyebrow: "01 / 场景", title: "关卡设计与搭建", body: ["关卡集中在一块紧凑区域内，方便同时验证移动、战斗、商店和物品交互，不必在多个测试房间之间切换。", "我先用程序化植被快速铺出场景，再围绕路线、地标和交互空间手工调整。角色与环境美术来自现有资产包；关卡设计、场景搭建和玩法实现由我完成。"], captions: ["完成后的原型场景与主要移动区域。", "关卡布局与场景搭建的另一视角。"] },
      { eyebrow: "02 / 角色", title: "操控与动画", body: ["角色有普通移动和高速飞行两种状态。双击前进进入飞行，松开输入或被其他状态打断时退出，不需要额外设置一个常驻切换键。", "动画系统会在覆盖多方向移动与闪避的 Blend Space，和偏向前方飞行的 Blend Space 之间切换。攻击与受击通过专用动画槽播放 Montage，可以叠加在移动之上。"], captions: ["编辑器中的飞行动作与动画混合。", "连接输入、移动状态和动画的蓝图逻辑。"] },
      { eyebrow: "03 / 框架", title: "属性与技能管理", body: ["生命、法力、冷却、技能和临时状态共用一套技能框架。数值变化、技能逻辑和视听反馈彼此分开，方便单独调整。", "Gameplay Tag 记录关键状态，供角色、技能、UI 和受击反馈统一判断条件。"], captions: ["角色属性与技能配置。", "用于应用和传递玩法数值的效果逻辑。"] },
      { eyebrow: "04 / 战斗支持", title: "自动索敌", body: ["基础法术采用被动索敌，让玩家把注意力放在移动和出手时机上。系统定期通过球形检测寻找附近实现伤害接口的 Actor；锁定后暂时停止搜索，避免目标频繁跳动。", "目标在有效射程与镜头前方锥形视野内保持锁定，超出距离或角度边界即解除锁定并恢复搜索；后续也可在不改动底层校验规则的前提下扩展手动切换。"], captions: ["自动索敌与伤害接口筛选。", "通过距离和镜头角度维持目标的判断逻辑。"] },
      { eyebrow: "05 / 界面", title: "背包系统", body: ["背包只保存物品 ID，再通过 ID 读取共享数据。UI 根据物品列表动态生成条目，不需要手工摆出固定界面。", "分类筛选会按物品类型重建显示列表。背包数据与 UI 分开后，同一份物品定义也能直接给商店和掉落系统使用。"], captions: ["模块化背包界面与物品详情。", "筛选与动态创建物品条目的蓝图。"] },
      { eyebrow: "06 / 经济", title: "商店系统", body: ["商人通过可配置物品 ID 列表定义库存，并在购买时调用玩家背包组件。商店界面使用与背包相同的模块化方式，根据数据生成条目。", "物品位置根据列表索引计算，使不同规模的商店都能生成一致网格，无需逐个手工摆放。"], captions: ["通过可复用物品界面显示的商人库存。", "动态网格生成与背包整合。"] },
      { eyebrow: "07 / 数据", title: "通用拾取物", body: ["所有物品共用一个拾取物 Actor，并从 Data Table 读取类型、模型和稀有度特效。特殊物品仍可指定独立模型或附加效果。", "掉落组件负责配置物品种类和数量。生成拾取物时会施加冲量，让战利品有明确的抛出和落地效果。"], captions: ["可玩场景中的稀有度拾取物特效。", "可复用拾取物与掉落配置。"] },
    ],
  },
  "fallen-valkyrie": {
    title: "堕落女武神",
    role: "技术 / 战斗设计师",
    summary: "围绕武器差异化招式、方向受击、锁定系统与多阶段 Boss 战构建的动作战斗原型。",
    scope: "历时 10 周的个人原型；环境、角色与原始动画资产来自第三方。",
    outcomes: ["完成长枪与弓箭两套战斗模式，以及武器相关的索敌、资源和方向受击系统。", "使用可复用 StateTree Task 与阶段专属行为，构建事件驱动的多阶段 Boss 战。"],
    overview: "《堕落女武神》主要验证战斗设计、角色动画和 Boss AI。我独立搭建了玩法逻辑、角色与动画蓝图、Blend Space、关卡脚本、实时过场以及 Boss 行为树。",
    authorNote: "我制作《堕落女武神》，是因为我很喜欢动作游戏中动画、敌人行为、时机与玩家反馈相互影响的部分。Boss 战让我能在同一个场景里把这些东西放在一起测试。",
    mediaCaptions: ["《堕落女武神》战斗原型完整演示。"],
    sections: [
      { eyebrow: "01 / 关卡", title: "Boss 战流程", body: ["关卡采用线性推进结构。Trigger 控制玩家进入各区域，敌人计数和事件状态负责开门、锁场等流程变化。", "Boss 战分为多个阶段，并用引擎内过场连接关键转折。环境和角色使用现有资产包；关卡、玩法逻辑和整套流程由我完成。"], captions: ["主要 Boss 场地及周边战斗区域。", "围绕触发器和战斗条件搭建的推进区域。"] },
      { eyebrow: "02 / 角色", title: "输入与动画", body: ["玩家可在空手、长枪和弓箭三种状态间切换。武器枚举选择对应的移动状态机，也决定输入会触发哪段 Montage，让同一角色框架支持不同招式。", "分层混合与动画槽把瞄准、治疗和换武器等上半身动作从移动中分离。重定向动画接入 Blend Space 和 Montage；翅膀、头发与布料使用 Kawaii Physics 增加动作层次。"], captions: ["武器状态机、分层混合、动画槽与次级动态。", "包含攻击窗口和 Notify 事件的长枪 Montage。"] },
      { eyebrow: "03 / 战斗基础", title: "角色资源与伤害", body: ["生命、耐力和法力使用统一的数值变化、界面更新与恢复逻辑。耐力和法力在消耗后经过短暂延迟再开始恢复，形成清晰的消耗与回复节奏。", "伤害通过蓝图接口传递，同时筛选检测结果并向其他战斗系统提供命中信息。武器碰撞体绑定至骨骼插槽，只在 Anim Notify 窗口启用，使伤害帧与动作一致。"], captions: ["法力消耗、界面反馈与延迟恢复。", "生命修改、UI 更新与死亡状态。"] },
      { eyebrow: "04 / 索敌", title: "武器相关瞄准与锁定", body: ["索敌方式会随武器变化。长枪攻击通过球形检测寻找附近目标，并让角色朝向实现伤害接口的对象；弓箭会切换到越肩镜头，从镜头穿过准星检测并计算弹道方向。", "独立锁定输入会沿镜头前方搜索，并持续让控制器朝向目标。弓箭瞄准时暂时接管镜头，让玩家可以自由瞄准，同时保留原有锁定框架。"], captions: ["通过伤害接口验证目标并旋转角色。", "攻击条件、角色朝向与 Montage 播放逻辑。"] },
      { eyebrow: "05 / 反馈", title: "方向受击系统", body: ["受击反应读取伤害接口传入的碰撞信息。由于 Overlap 事件没有可用的命中位置，系统会立刻从武器插槽或投射物出生点朝受击对象做一次短距离检测。", "检测方向与目标的前向、右向量做点积比较，再选择对应的受击动作。攻击也可以触发击倒；受击 Montage 在高优先级动画槽播放，必要时会打断当前动作。"], captions: ["通过点积判断来袭方向并选择反应。", "补充检测用于取得 Overlap 事件缺失的命中信息。"] },
      { eyebrow: "06 / 敌人行为", title: "模块化 StateTree AI", body: ["Boss 与普通敌人都使用 StateTree 和可复用 Task 组织行为。不同敌人可以共用基础逻辑，再通过参数调整移动、朝向、攻击和状态切换。", "Boss 会定期进入决策状态，按条件和优先级检查近战、突进或法术。若没有攻击满足条件，则执行移动行为。各攻击类别下还会按权重选择具体动作，让连续决策不至于完全重复。"], captions: ["按距离、优先级与动作类别组织的 Boss 决策结构。", "StateTree 中的 Task 配置与血量驱动过渡。"] },
      { eyebrow: "07 / 阶段", title: "多阶段 Boss 战", body: ["关卡控制器按阶段参数生成 Boss，监听死亡事件，并用事件信号衔接下一段过场和战斗状态。每个阶段都能使用独立的 StateTree 和角色配置，不必把所有变化塞进同一个 Actor。", "第二阶段会在指定血量强制转场：Boss 升空并暂时无敌，同时召唤普通敌人、向场地发射投射物。完成这一段后再回到正面对抗，让战斗节奏出现明显变化。"], captions: ["空中阶段同时处理投射物和敌人召唤。", "关卡蓝图通过生成与死亡事件连接各战斗阶段。"] },
    ],
  },
  "sacred-forest": {
    title: "圣域森林",
    role: "环境 / 技术美术",
    summary: "一套从建模、程序化材质、植被，到灯光、特效与 Unreal 场景搭建均由我完成的风格化森林神社环境。",
    scope: "基于 En Moroldo 原创概念完成的个人环境项目。",
    outcomes: ["从主神社、程序化材质到植被、氛围和最终搭建，独立完成整个场景。", "开发工具自动完成球面法线传递，让风格化植被获得更柔和、统一的光照。"],
    overview: "《圣域森林》从单个资产开始，逐步搭成完整场景。我负责建模、雕刻、纹理、灯光、视觉特效、植被和引擎搭建，并使用 Maya、ZBrush、Substance Painter、Substance Designer、Photoshop 与 Unreal Engine 完成整套制作流程。",
    authorNote: "在转向技术设计之前，我的大部分训练都在 3D 美术。《圣域森林》最能体现这段背景。我从主神社开始向外搭建整个场景，并在植被流程变得重复时写了一个工具来处理它。",
    mediaCaptions: ["《圣域森林》环境完整展示。"],
    sections: [
      { eyebrow: "01 / 核心资产", title: "风格化神社", body: ["神社是场景的视觉中心，也决定了整体造型风格。低模在 Maya 中完成，再进入 ZBrush 雕刻高模，随后烘焙并在 Substance Painter 中绘制纹理。", "细节与污渍信息整合进打包贴图，再由可复用材质函数组合。这样既保留引擎内调整空间，也减少独立纹理和材质运算。"], captions: ["最终神社的正反两面纹理展示。", "完成纹理前的神社正面模型与雕刻形体。"] },
      { eyebrow: "02 / 材质", title: "程序化与手绘纹理", body: ["风格化材质先在 Substance Designer 中程序化生成，再用 ZBrush 和 Photoshop 补充需要手工控制的部分。神社、岩石、地面和植被共用一致的形状与磨损处理。", "裂纹石材和木材都优先保留远景中依然清楚的大块形状。程序化流程也便于统一整个场景的磨损程度和风格。"], captions: ["在圆柱与球体上预览的 Substance Designer 程序化石材。", "在 Substance Designer 中制作的程序化木材与树皮。"] },
      { eyebrow: "03 / 场景整合", title: "植被、融合与工具", body: ["植被使用共享手绘 Texture Atlas 的轻量卡片。Unreal Engine 中的 Runtime Virtual Texture 会读取地形颜色并传给植被材质，让植物更自然地融入地面。", "体积较圆的灌木使用从球体传递的顶点法线，获得更柔和统一的光照。我开发了 Maya Python 工具自动完成这套流程，减少重复操作，也让整套植被保持一致。"], captions: ["结合建模茎叶与轻量花朵、地被卡片的植被套件。", "Stylize Normals Toolkit 在 Maya 中预览并应用自定义顶点法线。"] },
    ],
  },
};

const galleryTranslations: Record<string, Pick<GalleryEntry, "title" | "description" | "contribution">> = {
  remarque: { title: "Remarque", description: "以五天实习为框架的叙事纹身游戏：贴模板、控速描线，同时与四位推门而入的客人聊完各自的故事。", contribution: "主策划与唯一编剧：概念转型、核心循环与 3×3 评价矩阵、完整主线剧本、配音与音频导演、Lumi 设计及实验室实测分析" },
  "still-life": { title: "静物", description: "超现实第一人称解谜游戏：静止无声的动物充当压力踏板配重、断口桥梁与齿轮塞，怕黑的台灯伙伴依偎手心取暖，直至 4 号房粉碎机前的反转。", contribution: "独立游戏与多层关卡设计、Maya 台灯建模与骨骼绑定、地面导流线寻路及 AI 辅助 C# 原型" },
  "an-echo-has-no-shape": { title: "回声无形", description: "围绕单一回声按键构建的第一人称声波探索与解谜游戏，通过三大区域不同的空间门锁规则推进关卡。", contribution: "独立游戏与关卡设计、区域门锁布局、多尺度无 UI 寻路、试玩调优及 AI 辅助 C# 原型" },
  "fallen-valkyrie-technical-design": { title: "堕落女武神", description: "围绕武器差异化招式、方向受击、锁定系统与多阶段 Boss 战制作的动作战斗原型。", contribution: "独立技术与战斗设计、蓝图实现、Boss AI、动画系统、实时过场和场景搭建" },
  "starshore-technical-design": { title: "星岸", description: "将移动、技能、索敌、背包、商店与数据驱动拾取物串成完整循环的玩法原型。", contribution: "独立完成技术设计、玩法实现、关卡设计、UI、动画接入与场景搭建" },
  "grid-based-tactical-rpg-template": { title: "网格战术 RPG 模板", description: "可复用的 Unreal Engine 战术网格框架，支持吸附式关卡编辑、移动范围显示与网格寻路。", contribution: "技术设计、A* 与 Dijkstra 寻路、UMG 网格生成工具、共享玩法数据结构和可复用动画蓝图模板" },
  "water-blossoms": { title: "水之花", description: "围绕 Idafaber 的角色资产搭建的实时环境作品。", contribution: "场景布置、灯光、植被、地形，以及桥梁建模与纹理" },
  "stylized-classroom": { title: "风格化教室 · 原画还原", description: "基于 ArseniXC 原画制作的 3D 环境，在场景中还原构图、材质与灯光。", contribution: "3D 环境制作、材质、灯光与最终呈现" },
  "flintlock-pistol": { title: "燧发手枪", description: "硬表面道具练习，包含成品渲染与材质拆解。", contribution: "建模、纹理、材质制作与展示" },
  "cube-burst-vfx": { title: "魔方爆裂 VFX", description: "结合自制 Maya 绑定、分层 Niagara 系统与蓝图时序控制的实时魔法爆裂特效。", contribution: "特效概念与实现、魔方绑定和动画、Niagara 粒子、材质与蓝图时序" },
  "homing-projectile-vfx": { title: "追踪弹体 VFX", description: "在 Unreal Engine 中设计并实现的实时追踪弹体特效。", contribution: "实时 VFX 设计与 Unreal Engine 实现" },
  "castle-town-lighting": { title: "城镇灯光练习", description: "以冷色雾气和暖色窗光为重点的室外灯光练习；场景模型与纹理由他人提供。", contribution: "场景布置、灯光、渲染与最终呈现；模型和纹理由他人提供" },
  "stylized-shrine": { title: "风格化神社", description: "完整完成建模、雕刻、烘焙与纹理，并在引擎中配置可调材质。", contribution: "建模、雕刻、烘焙、纹理、着色器设置与展示" },
  "sacred-forest": { title: "圣域森林", description: "基于 En Moroldo 原创概念制作的风格化森林环境，涵盖建模、材质、植被、灯光、VFX 与引擎搭建。", contribution: "建模、材质、植被、灯光、VFX、引擎搭建和 Python 工具" },
  "tenebria-character-rig": { title: "Tenebria 角色与绑定", description: "完整游戏角色流程，包含建模、雕刻、烘焙、纹理、绑定，以及使用 Yeti 程序化生成 Hair Card。", contribution: "建模、雕刻、烘焙、纹理、绑定、程序化 Hair Card 生成与展示" },
  "abigail-williams-sculpt": { title: "阿比盖尔·威廉姆斯雕刻", description: "使用 Maya 与 ZBrush 制作的《Fate/Grand Order》阿比盖尔·威廉姆斯角色雕刻。", contribution: "角色雕刻与展示" },
  "zelda-animation-studies": { title: "角色动画练习", description: "使用 Christoph Schoch 绑定完成的跑酷、体操与坐姿角色动画练习合集。", contribution: "角色动画" },
  "mel-clockwork-platform": { title: "MEL 驱动发条平台", description: "完全通过 Maya MEL 脚本完成绑定与动画的机械发条平台。", contribution: "MEL 脚本、机械绑定与程序化动画" },
  "t14-armata": { title: "T-14 阿玛塔模型", description: "通过 Matcap 与线框视图展示的硬表面载具模型。", contribution: "硬表面建模与拓扑" },
  "fantasy-vehicle": { title: "幻想载具模型", description: "风格化载具设计练习，重点展示硬表面建模与拓扑。", contribution: "硬表面建模与拓扑" },
  "hazy-city": { title: "雾城", description: "从缩略图和线稿逐步完成的数字环境概念，后期尝试了 AI 放大与 Photoshop 滤镜。", contribution: "概念开发、缩略图、线稿与数字绘画" },
  "sketchbook-studies": { title: "透视与形体练习", description: "聚焦透视、比例与复杂硬表面形体的铅笔结构练习。", contribution: "透视绘画与形体构建" },
  "storyboard-master-studies": { title: "分镜大师临摹", description: "通过《终结者》和《千与千寻》片段分析镜头推进、调度、构图与明度。", contribution: "分镜重构、镜头构图与段落分析" },
  "skyward-island-concept": { title: "天空岛概念", description: "用圆珠笔绘制的悬浮景观概念，重点练习夸张透视、尺度和有机形体。", contribution: "环境概念设计与圆珠笔绘画" },
  "vertex-normals-tool": { title: "Stylize Normals Toolkit", description: "面向制作的 Maya 工具，可在风格化资产上转移、生成、预览、检查、修复并比较自定义顶点法线。", contribution: "Python 与 Maya API 开发、UX 与工作流设计、测试和文档" },
  "hotel-room": { title: "酒店房间照片匹配", description: "在 Maya 中根据参考照片建模，并使用 V-Ray 完成灯光与渲染。", contribution: "建模、灯光、Look Development 与渲染" },
  "alien-landscape": { title: "异星景观", description: "先独立制作场景资产，再用 Houdini 程序化散布，并通过 Redshift 完成渲染。", contribution: "资产建模、程序化散布、Look Development 与渲染" },
  "antique-tabletop": { title: "古董桌面", description: "围绕一组古董道具完成的建模、纹理、灯光与渲染练习。", contribution: "建模、纹理、灯光、构图与渲染" },
  "misty-night": { title: "雾夜", description: "使用他人提供的古董汽车模型完成的材质与灯光练习。", contribution: "场景整理、纹理、灯光、渲染与后期" },
  dunes: { title: "沙丘 · 沙中之城", description: "使用他人提供的环境场景完成的材质、灯光与渲染练习。", contribution: "纹理、Look Development、场景整理与渲染" },
};

export const galleryTagZh: Record<GalleryTag, string> = {
  "3D": "3D", "2D": "2D", Environment: "环境", Realtime: "实时", Character: "角色", Rigging: "绑定", Tools: "工具", "Technical Design": "技术设计", VFX: "特效", Animations: "动画", "Props/Vehicles": "道具 / 载具",
};

function localizeMedia(items: MediaItem[], captions?: string[]) {
  if (!captions) return items;
  return items.map((item, index) => {
    const next = captions[index] ? { ...item, caption: captions[index] } : item;
    return next.type === "image" && /\/projects\/[^/]+\/map-.*\.webp$/.test(next.src)
      ? { ...next, src: next.src.replace(".webp", "-zh.webp") }
      : next;
  });
}

export function localizeProject(project: Project, chinese: boolean): Project {
  if (!chinese) return project;
  const translation = projectTranslations[project.slug];
  if (!translation) return project;
  return {
    ...project,
    ...translation,
    media: localizeMedia(project.media, translation.mediaCaptions),
    sections: project.sections?.map((section, index) => {
      const localized = translation.sections[index];
      return localized ? { ...section, ...localized, media: section.media ? localizeMedia(section.media, localized.captions) : undefined } : section;
    }),
  };
}

export function localizeGalleryEntry(entry: GalleryEntry, chinese: boolean): GalleryEntry {
  if (!chinese) return entry;
  const translation = galleryTranslations[entry.id];
  const localizedMedia = entry.media.map((m) =>
    m.type === "image" && /\/projects\/[^/]+\/map-.*\.webp$/.test(m.src)
      ? { ...m, src: m.src.replace(".webp", "-zh.webp") }
      : m,
  );
  return translation ? { ...entry, ...translation, media: localizedMedia } : { ...entry, media: localizedMedia };
}
