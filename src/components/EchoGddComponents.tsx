import type { ReactNode } from "react";
import { useLanguage } from "../lib/language";
import { useInViewOnce } from "../lib/atelierMotion";

export type EchoGddWidgetId =
  | "traveler-arc"
  | "rule-of-three-matrix"
  | "glacier-state-machine"
  | "city-sequence"
  | "woods-telemetry-and-cadence"
  | "world-topology-and-wayfinding"
  | "still-life-inversion-matrix"
  | "still-life-specimen-catalog"
  | "still-life-lamp-ai-fsm"
  | "still-life-room2-combinatorics"
  | "still-life-room3-foundry-system"
  | "still-life-subversion-arc"
  | "still-life-shader-telemetry"
  | "remarque-pivot-and-pillars"
  | "remarque-week-progression"
  | "remarque-competing-values-matrix"
  | "remarque-script-and-audio-dossier"
  | "remarque-rupture-release-timeline"
  | "remarque-iteration-log";

export function EchoGddWidget({ id }: { id: EchoGddWidgetId }) {
  switch (id) {
    case "traveler-arc":
      return <TravelerArcDiagram />;
    case "rule-of-three-matrix":
      return <RuleOfThreeMatrix />;
    case "glacier-state-machine":
      return <GlacierVerificationDiagram />;
    case "city-sequence":
      return <CitySequenceDiagram />;
    case "woods-telemetry-and-cadence":
      return <WoodsTimelineDiagram />;
    case "world-topology-and-wayfinding":
      return <WayfindingHierarchyDiagram />;
    case "still-life-inversion-matrix":
      return <StillLifeInversionSection />;
    case "still-life-specimen-catalog":
      return <StillLifeSpecimenCatalogDrawer />;
    case "still-life-lamp-ai-fsm":
      return <StillLifeLampOnboardingDiagram />;
    case "still-life-room2-combinatorics":
      return <StillLifeRoom2AllocationDiagram />;
    case "still-life-room3-foundry-system":
      return <StillLifeRoom3FoundryDiagram />;
    case "still-life-subversion-arc":
      return <StillLifeSubversionDiagram />;
    case "still-life-shader-telemetry":
      return <StillLifeShaderDrawer />;
    case "remarque-pivot-and-pillars":
      return <RemarquePivotAndPillarsDiagram />;
    case "remarque-week-progression":
      return <RemarqueWeekProgressionDiagram />;
    case "remarque-competing-values-matrix":
      return <RemarqueCompetingValuesDiagram />;
    case "remarque-script-and-audio-dossier":
      return <RemarqueScriptAndAudioDrawer />;
    case "remarque-rupture-release-timeline":
      return <RemarqueRuptureReleaseDiagram />;
    case "remarque-iteration-log":
      return <RemarqueIterationLogDiagram />;
  }
}

function DiagramFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const { ref, inView } = useInViewOnce<HTMLElement>();

  return (
    <figure
      ref={ref}
      className={`slate-folio my-8 overflow-hidden border border-warm/35 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <figcaption className="flex flex-col gap-1 border-b border-warm/25 bg-[#120d0a]/90 px-3.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:px-5 sm:py-3">
        <span className="font-display text-[17px] font-bold tracking-tight text-[#f2e8d5] sm:text-[18px]">{title}</span>
        {subtitle && <span className="font-numeral tabular-nums text-[13px] text-warm/90 sm:text-[13.5px]">{subtitle}</span>}
      </figcaption>
      <div className="p-3 sm:p-5">{children}</div>
    </figure>
  );
}

function MobileScrollTable({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { text } = useLanguage();
  return (
    <div className={className}>
      <div
        aria-hidden="true"
        className="flex items-center justify-end gap-1 border-b border-border/60 bg-background/55 px-3 py-1 font-numeral text-[11px] tracking-[0.14em] text-warm/85 uppercase md:hidden"
      >
        <span>{text("Swipe table →", "左右滑动查看表格 →")}</span>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

function SpecDrawer({
  summary,
  meta,
  children,
}: {
  summary: string;
  meta: string;
  children: ReactNode;
}) {
  return (
    <details className="slate-folio group my-6 overflow-hidden border border-warm/35">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 font-display text-[17.5px] font-bold text-[#f2e8d5] transition-colors hover:bg-secondary/80 sm:px-5 [&::-webkit-details-marker]:hidden">
        <span>{summary}</span>
        <span className="flex shrink-0 items-center gap-3 font-numeral tabular-nums text-[14px] text-muted-foreground">
          <span className="hidden sm:inline">{meta}</span>
          <span aria-hidden="true" className="inline-block w-3 text-center text-warm group-open:hidden">
            +
          </span>
          <span aria-hidden="true" className="hidden w-3 text-center text-warm group-open:inline-block">
            −
          </span>
        </span>
      </summary>
      <div className="border-t border-warm/25 bg-[#100c09]/85">{children}</div>
    </details>
  );
}

/* ============================================================================
 * AN ECHO HAS NO SHAPE - NATIVE ARCHITECTURAL DIAGRAMS
 * ========================================================================== */

function TravelerArcDiagram() {
  const { text } = useLanguage();
  const spokes = [
    {
      index: "01",
      region: text("Glacial Ocean (NW)", "冰川之海（西北）"),
      layout: text("Flanking stepping-stone arc vs. direct shortcut over non-solid decoys.", "侧翼实体浮冰航线对比直线捷径上的无碰撞假冰。"),
      rule: text("Cast E after each Siren interference wave to confirm solid white ice before jumping.", "在塞壬干扰波过后按 E，验证纯白实体真冰再起跳。"),
      reward: text("Lights Sky Beacon I", "点亮天际光柱 I"),
    },
    {
      index: "02",
      region: text("Unremembered City (NE)", "遗忘之城（东北）"),
      layout: text("Central plaza (Stage 0) surrounded by SW, SE, and NE wings.", "中心广场（阶段 0）连接西南、东南与东北三座侧翼街区。"),
      rule: text("Activate wings in strict clockwise sequence; breaking order fires a reset wave.", "按严格顺时针顺序叠加建筑图层；乱序或越界触发重置波。"),
      reward: text("Lights Sky Beacon II", "点亮天际光柱 II"),
    },
    {
      index: "03",
      region: text("Illusory Woods (S)", "幻影之森（南部）"),
      layout: text("Pass-through illusory tree walls placed across main corridor junctions.", "无碰撞虚幻树墙横跨通往西南哨塔的主干岔口。"),
      rule: text("Casting E outlines false walls solid; pausing in silence invites the forest reply wave to dissolve them.", "高频按 E 会令假墙看似死胡同；停步静默后森林回应波会消融通路。"),
      reward: text("Lights Sky Beacon III", "点亮天际光柱 III"),
    },
  ];

  return (
    <DiagramFrame
      title={text("Single-Verb Core Loop & Hub-and-Spoke Gates", "单一按键核心循环与中枢辐射门锁")}
      subtitle={text("Fixed input: E (Bounded Echo) · F (Interact)", "固定输入：按 E 发声 · 按 F 交互")}
    >
      <div className="space-y-3">
        <div className="border border-border bg-background/70 px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-[16px] font-semibold text-foreground">
              {text("Central Hub · Stone Monument", "中央中枢 · 石之纪念碑")}
            </p>
            <span className="font-numeral tabular-nums text-[13px] text-muted-foreground">
              {text("Non-linear spoke selection", "三大分支可按任意顺序探索")}
            </span>
          </div>
          <p className="mt-1 text-[14.5px] leading-relaxed text-muted-foreground">
            {text(
              "Zero-hazard calibration ring. Reading the central tablet activates three echo-reactive guide trails leading into the fog.",
              "无惩罚安全区。交互中央石碑后点亮三条通往浓雾深处的主干导引流光起点。",
            )}
          </p>
        </div>

        <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {spokes.map((spoke) => (
            <div key={spoke.index} className="flex flex-col justify-between bg-background/85 p-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-numeral tabular-nums text-[13.5px] text-warm">{spoke.index}</span>
                  <span className="font-numeral tabular-nums text-[13px] text-muted-foreground">{spoke.reward}</span>
                </div>
                <h4 className="mt-2 font-display text-[16px] font-semibold text-foreground">{spoke.region}</h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{spoke.layout}</p>
                <p className="mt-2 border-t border-border/70 pt-2 text-[14.5px] leading-relaxed text-foreground/88">{spoke.rule}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-1 border border-warm/45 bg-background/70 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-display text-[16px] font-semibold text-foreground">
            {text("Finale · All Sky Beacons Lit", "终局 · 三座天际光柱全亮")}
          </p>
          <p className="text-[14.5px] text-muted-foreground">
            {text(
              "A basin-wide golden wave clears the fog, locks guide trails on, and opens the central trilithon gate.",
              "全域黄金回响扫过盆地，返程流光常驻点亮，开启中央三石塔大门。",
            )}
          </p>
        </div>
      </div>
    </DiagramFrame>
  );
}

function RuleOfThreeMatrix() {
  const { text } = useLanguage();

  const rows = [
    {
      dimension: text("Level Layout", "关卡空间布局"),
      hub: text("Central Hub Ring (3 spoke heads + final gate)", "中央环形广场（3 条分支起点与终局石塔门）"),
      glacier: text("Branching Floe Lanes (Flanking route vs. direct shortcut)", "双线分岔浮冰航道（侧翼真航线对比直线诱饵捷径）"),
      city: text("3-Wing Street Grid (Center plaza + SW / SE / NE wings)", "三翼棋盘式街区（中心广场 + 西南/东南/东北三翼）"),
      woods: text("Corridor Maze (Choke-point gates vs. detour loops)", "林间走廊迷宫（岔口虚幻树墙对比绕行长走廊）"),
    },
    {
      dimension: text("Habit Tested", "考验的玩家习惯"),
      hub: text("Orienting without permanent sight or UI markers", "在无常驻照明与无 UI 路标下定向"),
      glacier: text("Jumping onto every lit platform along a shortcut", "盲目跳上直线捷径中所有发光的平台"),
      city: text("Activating landmarks out of order or leaving early", "乱序激活地标，或在未完成前离开街区"),
      woods: text("Recasting E immediately whenever the cooldown finishes", "冷却一好就不停按 E 探路"),
    },
    {
      dimension: text("Environmental Signal", "环境声波机制"),
      hub: text("Prophecy Tablet (Lights 3 guide trails)", "中央预言石碑（点亮三条主干道导引流光）"),
      glacier: text("Siren Emitters (periodic magenta interference waves)", "塞壬干扰源（周期性洋红干扰波）"),
      city: text("Wing Statues (chromatic architectural layer waves)", "三翼雕像（释放蓝/红/绿建筑图层波）"),
      woods: text("Forest Reply Core (wide green wave after silent pause)", "森林中心回响源（静默后发出全域翠绿回应波）"),
    },
    {
      dimension: text("Fail State / Reset", "失败惩罚与重置"),
      hub: text("Safe zone (zero hazards or reset states)", "安全区（无陷阱或重置惩罚）"),
      glacier: text("Stepping on a decoy floe respawns at last tablet", "误踩无碰撞诱饵冰落水，退回最近检查点"),
      city: text("Wrong order or exiting bounds fires a rapid reset wave", "乱序或越界触发高速重置波退回阶段 0"),
      woods: text("Pressing E early cuts off green wave & shuts gates", "过早按 E 打断森林绿波，令岔口树墙重新闭合"),
    },
  ];

  return (
    <MobileScrollTable className="my-8 border border-border bg-surface">
      <table className="w-full min-w-[720px] border-collapse text-left text-[14.5px]">
        <thead>
          <tr className="border-b border-border bg-background/60 font-semibold text-foreground">
            <th className="p-3.5">{text("Design Axis", "设计维度")}</th>
            <th className="border-l border-border p-3.5">{text("Hub: Monument", "中央中枢")}</th>
            <th className="border-l border-border p-3.5">{text("Region 1: Glacial Ocean", "区域 1：冰川之海")}</th>
            <th className="border-l border-border p-3.5">{text("Region 2: Unremembered City", "区域 2：遗忘之城")}</th>
            <th className="border-l border-border p-3.5">{text("Region 3: Illusory Woods", "区域 3：幻影之森")}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr key={row.dimension}>
              <td className="p-3.5 font-medium text-foreground">{row.dimension}</td>
              <td className="border-l border-border p-3.5 leading-relaxed text-muted-foreground">{row.hub}</td>
              <td className="border-l border-border p-3.5 leading-relaxed text-muted-foreground">{row.glacier}</td>
              <td className="border-l border-border p-3.5 leading-relaxed text-muted-foreground">{row.city}</td>
              <td className="border-l border-border p-3.5 leading-relaxed text-muted-foreground">{row.woods}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </MobileScrollTable>
  );
}

function GlacierVerificationDiagram() {
  const { text } = useLanguage();
  return (
    <DiagramFrame
      title={text("Region 1: Signal Verification Matrix", "区域 1：真伪浮冰声波验证逻辑")}
      subtitle={text("Player White Pulse (E) vs. Periodic Siren Magenta Wave", "玩家白波 (E) 对比 塞壬周期性洋红干扰波")}
    >
      <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
        <div className="bg-background/85 p-4">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="font-display text-[16px] font-semibold text-foreground">
              {text("Flanking Arc: Solid Stepping Stones", "侧翼弧线：隐形实体真冰")}
            </h4>
            <span className="font-numeral tabular-nums text-[13px] text-warm">{text("Safe route", "安全主航线")}</span>
          </div>
          <dl className="mt-3 space-y-2 text-[14.5px]">
            <div className="flex justify-between gap-4 border-t border-border/70 pt-2">
              <dt className="text-muted-foreground">{text("On Player Echo (E)", "玩家按 E 白波")}</dt>
              <dd className="text-right font-medium text-foreground">{text("Always outlines in pure white (verifiably solid)", "稳定显形为纯白轮廓（可安全起跳）")}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-border/70 pt-2">
              <dt className="text-muted-foreground">{text("On Siren Wave", "塞壬洋红波扫过")}</dt>
              <dd className="text-right text-muted-foreground">{text("Probabilistically tinted magenta, hidden in fog, or left white", "部分染成洋红、部分隐入浓雾，少数保持纯白")}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-background/85 p-4">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="font-display text-[16px] font-semibold text-foreground">
              {text("Direct Line: Non-Solid Decoy Floes", "直线捷径：无碰撞诱饵假冰")}
            </h4>
            <span className="font-numeral tabular-nums text-[13px] text-muted-foreground">{text("Respawn hazard", "踩踏即落水")}</span>
          </div>
          <dl className="mt-3 space-y-2 text-[14.5px]">
            <div className="flex justify-between gap-4 border-t border-border/70 pt-2">
              <dt className="text-muted-foreground">{text("On Player Echo (E)", "玩家按 E 白波")}</dt>
              <dd className="text-right font-medium text-foreground">{text("Zero return (pulse passes straight through)", "无反射（白波直接穿过假冰）")}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-border/70 pt-2">
              <dt className="text-muted-foreground">{text("On Siren Wave", "塞壬洋红波扫过")}</dt>
              <dd className="text-right text-muted-foreground">{text("Frequently lit magenta (indistinguishable from tinted solid ice)", "大概率虚假点亮为洋红（外观与被染色的真冰一致）")}</dd>
            </div>
          </dl>
        </div>
      </div>
    </DiagramFrame>
  );
}

function CitySequenceDiagram() {
  const { text } = useLanguage();
  const stages = [
    {
      step: "00",
      name: text("Center Plaza", "中心广场"),
      wave: text("Neutral grid wave", "基准网格波"),
      layer: text("Reveals baseline street grid", "显形基础棋盘街道骨架"),
    },
    {
      step: "01",
      name: text("SW Wing · The Muse", "西南翼 · 缪斯"),
      wave: text("Sky-blue layer wave", "天蓝图层波"),
      layer: text("Adds courtyards, trees & birds", "叠加庭院花园、林木与飞鸟"),
    },
    {
      step: "02",
      name: text("SE Wing · The Ruler", "东南翼 · 统治者"),
      wave: text("Crimson layer wave", "绯红图层波"),
      layer: text("Adds stone arches & citizens", "叠加拱门柱廊与市民剪影"),
    },
    {
      step: "03",
      name: text("NE Wing · Architect", "东北翼 · 建筑师"),
      wave: text("Emerald layer wave", "翡翠图层波"),
      layer: text("Restores upper walls & roofs", "补全高层墙体、屋顶与拱桥"),
    },
    {
      step: "04",
      name: text("Gold Completion", "黄金完成态"),
      wave: text("Permanent lock", "全城常驻点亮"),
      layer: text("Disables reset gate & lights Beacon II", "解除越界重置并点亮光柱 II"),
    },
  ];

  return (
    <DiagramFrame
      title={text("Region 2: Additive Architectural Layer Sequence", "区域 2：三翼街区逐层叠加顺序回路")}
      subtitle={text("Strict clockwise loop: 00 → 01 → 02 → 03 → 04", "严格顺时针激活：00 → 01 → 02 → 03 → 04")}
    >
      <div className="space-y-3">
        <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-5">
          {stages.map((s) => (
            <div key={s.step} className="bg-background/85 p-3.5">
              <span className="font-numeral tabular-nums text-[13.5px] text-warm">{s.step}</span>
              <h4 className="mt-1.5 font-display text-[15px] font-semibold text-foreground sm:text-[16px]">{s.name}</h4>
              <p className="mt-1 font-numeral tabular-nums text-[13px] text-muted-foreground">{s.wave}</p>
              <p className="mt-2 border-t border-border/70 pt-2 text-[14.5px] leading-relaxed text-muted-foreground">{s.layer}</p>
            </div>
          ))}
        </div>
        <p className="border border-border bg-background/60 px-4 py-2.5 text-[14.5px] text-muted-foreground">
          <span className="font-medium text-foreground">{text("Reset boundary rule: ", "重置门锁规则：")}</span>
          {text(
            "Interacting with a wing statue out of sequence or crossing the outer city perimeter before Stage 04 fires a rapid reset wave from the center plaza, collapsing unfinished layers back to Stage 00.",
            "未按顺序交互雕像或在达成阶段 04 前越过城市外围边界，中心广场将发出高速重置波，将未锁定图层退回阶段 00。",
          )}
        </p>
      </div>
    </DiagramFrame>
  );
}

function WoodsTimelineDiagram() {
  const { text } = useLanguage();
  const { ref, inView } = useInViewOnce<HTMLDivElement>();
  return (
    <DiagramFrame
      title={text("Region 3: Input Cadence & Silence-Gated Choke Points", "区域 3：输入节奏与静默触发的岔口门锁")}
      subtitle={text("Forest reply placed cleanly inside the cooldown dark interval", "将回应窗口置于冷却暗场期内的多轮试玩调优")}
    >
      <div ref={ref} className="space-y-4">
        <div>
          <div className="mb-1.5 flex justify-between font-numeral tabular-nums text-[13px] text-muted-foreground">
            <span>{text("Cast E", "按 E 发声")}</span>
            <span>{text("Pulse Fades", "白波消退")}</span>
            <span className="text-warm">{text("Forest Reply", "绿波回应")}</span>
            <span>{text("Cooldown Ready", "冷却完毕")}</span>
            <span>{text("Window Closes", "通路闭合")}</span>
          </div>
          <div
            style={{
              transformOrigin: "left center",
              transform: inView ? "scaleX(1)" : "scaleX(0)",
              transition: "transform 640ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="grid grid-cols-[17.5fr_20fr_62.5fr] gap-px overflow-hidden border border-border bg-border text-[14.5px]"
          >
            <div className="bg-secondary px-2.5 py-2.5">
              <p className="font-medium text-foreground">{text("White Pulse", "玩家白波")}</p>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{text("False walls look solid", "假墙被照亮如死胡同")}</p>
            </div>
            <div className="bg-background/85 px-2.5 py-2.5">
              <p className="font-medium text-foreground">{text("Dark Interval", "暗场静默")}</p>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{text("Withhold input", "停步等待")}</p>
            </div>
            <div className="bg-background/95 px-3 py-2.5">
              <p className="font-medium text-warm">{text("Forest Reply Wave: Choke Gates Dissolve Open", "森林翠绿回应波：岔口树墙消融敞开")}</p>
              <p className="mt-0.5 text-[13px] text-muted-foreground">
                {text("Direct path to SW Sentinel Tower stays passable unless interrupted", "通往西南终点哨塔的主干捷径敞开，直至被新白波打断")}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
          <div className="bg-background/85 p-3.5">
            <p className="font-display text-[15.5px] font-semibold text-foreground">
              {text("Outcome A: Player Holds Input Through Silence", "分支 A：在暗场期内克制不按 E")}
            </p>
            <p className="mt-1 text-[14.5px] leading-relaxed text-muted-foreground">
              {text(
                "Choke-point gates remain dissolved across the open reply window, allowing direct passage to the Sentinel Tower.",
                "岔口虚幻树墙在回应窗口内保持消融态，玩家直接穿墙抵达西南终点哨塔。",
              )}
            </p>
          </div>
          <div className="bg-background/85 p-3.5">
            <p className="font-display text-[15.5px] font-semibold text-foreground">
              {text("Outcome B: Recasts E Immediately on Cooldown", "分支 B：冷却完毕习惯性按 E")}
            </p>
            <p className="mt-1 text-[14.5px] leading-relaxed text-muted-foreground">
              {text(
                "An immediate wave clash visibly cuts off the green reply and snaps false walls shut, teaching restraint without UI text.",
                "即时声波相撞当面截断绿波并令树墙重新闭合，无需文字提示即教会“留白倾听”。",
              )}
            </p>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}

function WayfindingHierarchyDiagram() {
  const { text } = useLanguage();

  const tiers = [
    {
      index: "01",
      scale: text("Macro Scale", "宏观远景层"),
      range: text("Basin-Wide", "全域远景"),
      mechanism: text("Vertical Sky Beacons & World Wave", "高空天际光柱与黄金回响"),
      fn: text(
        "Completing a spoke sends a golden wave across the basin and ignites a vertical beacon visible above the fog.",
        "每完成一个区域发出覆盖盆地的黄金回响并点亮穿透浓雾的高空光柱，提供远景定向。",
      ),
    },
    {
      index: "02",
      scale: text("Meso Scale", "中观缓冲层"),
      range: text("Regional Border", "区域边界"),
      mechanism: text("Fog & Audio Crossfade Bands", "雾色与配乐过渡带"),
      fn: text(
        "Smoothly crossfades fog tint, view distance, and regional music stems when crossing spoke boundaries.",
        "穿过区域边缘缓冲带时平滑渐变雾效色温、能见度与区域配乐，无 UI 提示边界切换。",
      ),
    },
    {
      index: "03",
      scale: text("Micro Scale", "主干引路层"),
      range: text("Corridor Route", "主干通道"),
      mechanism: text("Echo-Activated Guide Splines", "声波唤醒的主干导引流光"),
      fn: text(
        "Hidden ground splines stay invisible until swept by an echo, then stream forward toward the next tablet.",
        "沿主干道铺设的流光平时隐没，被回声扫过时向前流动指向下一处石碑。",
      ),
    },
    {
      index: "04",
      scale: text("Immediate Scale", "近身视野层"),
      range: text("Close Range", "近身视野"),
      mechanism: text("Checkpoint Silhouettes", "核心检查点微弱剪影"),
      fn: text(
        "Tablets, statues, and spires keep a faint rim outline in the fog so footing stays readable between casts.",
        "石碑、雕像与冰塔在浓雾中保留微弱轮廓剪影，保障冷却间隙的近身落脚可读性。",
      ),
    },
  ];

  return (
    <DiagramFrame
      title={text("Four-Layer Sightless Wayfinding Hierarchy", "四层无 UI 空间寻路层级")}
      subtitle={text("Zero HUD · Zero minimap · Continuous hub-and-spoke basin", "零 HUD · 零小地图 · 连续中枢辐射盆地")}
    >
      <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {tiers.map((tier) => (
          <div key={tier.index} className="flex flex-col justify-between bg-background/85 p-4">
            <div>
              <div className="flex items-baseline justify-between gap-2 font-numeral tabular-nums text-[13.5px]">
                <span className="text-warm">{tier.index}</span>
                <span className="text-muted-foreground">{tier.range}</span>
              </div>
              <h4 className="mt-2 font-display text-[16px] font-semibold text-foreground">{tier.scale}</h4>
              <p className="mt-1 text-[14.5px] font-medium text-foreground/88">{tier.mechanism}</p>
              <p className="mt-2 border-t border-border/70 pt-2 text-[14.5px] leading-relaxed text-muted-foreground">{tier.fn}</p>
            </div>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

/* ============================================================================
 * STILL LIFE - NATIVE ARCHITECTURAL DIAGRAMS & SPEC DRAWERS
 * ========================================================================== */

function StillLifeInversionSection() {
  const { text } = useLanguage();

  const steps = [
    {
      step: "01",
      title: text("Allocate Animal Mass", "收集与分配动物配重"),
      detail: text(
        "Carry motionless animals onto brass pressure plates, tip the Giraffe across floor chasms as a bridge, or wedge heavy specimens into crusher gears.",
        "抱起静止无声的动物压住黄铜踏板、将长颈鹿横架在断口上搭桥，或把重型动物塞入冲压机齿轮槽。",
      ),
    },
    {
      step: "02",
      title: text("Clear Route Hazards", "解除路线软门锁"),
      detail: text(
        "Follow floor conduits: Cyan runs gates and lifts, Gold powers Focus Stands to levitate Chest Mimics, and vent tiles cut cold air jets.",
        "沿三色地面导流线排障：青色驱动闸门与电梯，金色激活聚光灯定身宝箱怪，断电踏板关闭低温冷风。",
      ),
    },
    {
      step: "03",
      title: text("Escort Lamp to Socket", "护送台灯就位开门"),
      detail: text(
        "Once safe, the Desk Lamp hops behind the player and mounts the room's optical socket to open the exit alongside heavy plate locks.",
        "障碍清除后，台灯伙伴沿安全路线跳跃跟随并自动跳上终点光敏插座，配合重型踏板打开下一房门。",
      ),
    },
  ];

  const rows = [
    {
      dim: text("Behavioral Cue", "外在行为线索"),
      appliances: text(
        "Skittish wildlife: shivers in dark or cold, hops behind the player, warms up when petted, or lunges (Chest Mimics).",
        "活物般的情绪反应：怕黑怕冷发抖、弹簧灯颈跳跃跟随、左键抚摸恢复暖光，或张口扑咬（宝箱怪）。",
      ),
      animals: text(
        "Zero idle motion and zero sound on pedestals, conditioning players to treat them as inert weights.",
        "在展座上保持零待机动作与零声音，引导玩家自然将其当作静态配重块。",
      ),
    },
    {
      dim: text("Gameplay Role", "关卡玩法职能"),
      appliances: text(
        "Dynamic light source & escort target; halts outside active Chest Mimics and cold air streams.",
        "动态光源与护送对象；遇到宝箱怪或低温冷风会停在边缘发抖。",
      ),
      animals: text(
        "Standardized counterweights, walkable chasm bridges, and mechanical gear wedges.",
        "标准化压力板配重、横跨断口的实体桥梁，以及卡死工业齿轮的止动塞。",
      ),
    },
    {
      dim: text("Room 4 Sensor Verdict", "4 号房传感器判定"),
      appliances: text(
        "Accepted as '1 INANIMATE OBJECT' (domestic appliance hardware) despite three rooms of companionship.",
        "被展览馆传感器判定为“1 件无生命物品”（家用器物硬件）。",
      ),
      animals: text(
        "Rejected ('LIVING ORGANISM DETECTED!'), and the safety alarm ejects the Dog unharmed.",
        "触发安全警报被拒（“检测到活体生物！”），将小狗完好弹出。",
      ),
    },
  ];

  return (
    <div className="my-8 space-y-4">
      <DiagramFrame
        title={text("Three-Step Room Loop", "单房间三步核心解谜循环")}
        subtitle={text("Zero-HUD floor conduits: Cyan (Lifts/Gates) · Gold (Focus Stands) · Green (Crusher)", "零 HUD 地面导流线：青色（闸门/电梯）· 金色（聚光定身）· 绿色（冲压机）")}
      >
        <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="bg-background/85 p-4">
              <span className="font-numeral tabular-nums text-[13.5px] text-warm">{s.step}</span>
              <h4 className="mt-1.5 font-display text-[16px] font-semibold text-foreground">{s.title}</h4>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{s.detail}</p>
            </div>
          ))}
        </div>
      </DiagramFrame>

      <MobileScrollTable className="border border-border bg-surface">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px]">
          <thead>
            <tr className="border-b border-border bg-background/60 font-semibold text-foreground">
              <th className="p-3.5">{text("Design Axis", "设计维度")}</th>
              <th className="border-l border-border p-3.5">{text("Expressive Appliances (Desk Lamp & Mimics)", "活态家电（台灯伙伴与宝箱怪）")}</th>
              <th className="border-l border-border p-3.5">{text("Motionless Animals (Standardized Mass)", "静止无声的动物（标准配重）")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr key={row.dim}>
                <td className="p-3.5 font-medium text-foreground whitespace-nowrap">{row.dim}</td>
                <td className="border-l border-border p-3.5 leading-relaxed text-muted-foreground">{row.appliances}</td>
                <td className="border-l border-border p-3.5 leading-relaxed text-muted-foreground">{row.animals}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </MobileScrollTable>
    </div>
  );
}

function StillLifeSpecimenCatalogDrawer() {
  const { text } = useLanguage();

  const specimens = [
    { id: "SPEC-01", name: text("Chicken", "鸡"), tier: text("Light I", "轻型 I"), role: text("Smallest counterweight increment for completing compound vault locks", "用于补足复合踏板配重的最小单位") },
    { id: "SPEC-02", name: text("Cat", "猫"), tier: text("Light II", "轻型 II"), role: text("Activates Hallway 1 Focus Stand and lightweight Room 2 pairings", "驱动 1 号走廊聚光踏板及 2 号房轻型组合配重") },
    { id: "SPEC-03", name: text("Penguin", "企鹅"), tier: text("Light III", "轻型 III"), role: text("Single-specimen trigger for early lifts, vaults, and Gold Focus Plates", "单件激活早期升降梯、展柜与金色聚光踏板") },
    { id: "SPEC-04", name: text("Dog", "狗"), tier: text("Medium I", "中型 I"), role: text("Anchors mid-tier gates; rejected by Room 4 shredder & awakens in Room 5", "开启中阶闸门；4 号房触发活体警报弹出，5 号房苏醒") },
    { id: "SPEC-05", name: text("Deer", "鹿"), tier: text("Medium II", "中型 II"), role: text("Room 2 Stage 3 unlock; powers the upper Penthouse Gold Focus Plate", "2 号房阶段 3 解锁；驱动顶层金色聚光踏板") },
    { id: "FIG. 02", name: text("Giraffe", "长颈鹿"), tier: text("Heavy I", "重型 I"), role: text("Dual-purpose prop: walkable chasm bridge or heavy vault counterweight", "双用途道具：横架断口充当桥梁，或收回充当重型配重") },
    { id: "FIG. 03", name: text("Tiger", "老虎"), tier: text("Heavy II", "重型 II"), role: text("Powers upper archive lift and jams the Room 3 central crusher gears", "驱动高层升降梯并卡死 3 号房中央齿轮") },
    { id: "FIG. 01", name: text("Horse", "马"), tier: text("Heavy III", "重型 III"), role: text("Corners fleeing Lamp in Room 1, opens heavy exit & locks upper flywheel", "1 号房升起拦下台灯、压开重型出口并锁死 3 号房顶层飞轮") },
    { id: "FIG. 04", name: text("Desk Lamp", "台灯伙伴"), tier: text("Outlier", "规格例外"), role: text("Dynamic light & escort companion; breaks uniform scale and registers as inanimate hardware", "动态光源与伙伴；打破统一配重刻度，被传感器归为无生命硬件") },
  ];

  return (
    <SpecDrawer
      summary={text("View complete specimen taxonomy & puzzle roles", "查看完整动物与器物分级名录")}
      meta={text("8 standardized animals · 1 hardware outlier", "8 项标准动物 · 1 项器物例外")}
    >
      <MobileScrollTable>
        <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px]">
          <thead>
            <tr className="border-b border-border bg-surface font-semibold text-foreground">
              <th className="p-3.5">{text("ID", "编号")}</th>
              <th className="border-l border-border p-3.5">{text("Subject", "名称")}</th>
              <th className="border-l border-border p-3.5">{text("Mass Tier", "配重分级")}</th>
              <th className="border-l border-border p-3.5">{text("Puzzle Role Across Rooms 1–5", "在 1 至 5 号房中的关卡用途")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {specimens.map((s) => (
              <tr key={s.id}>
                <td className="p-3.5 font-numeral tabular-nums text-warm whitespace-nowrap">{s.id}</td>
                <td className="border-l border-border p-3.5 font-medium text-foreground whitespace-nowrap">{s.name}</td>
                <td className="border-l border-border p-3.5 font-numeral tabular-nums text-foreground/90 whitespace-nowrap">{s.tier}</td>
                <td className="border-l border-border p-3.5 leading-relaxed text-muted-foreground">{s.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </MobileScrollTable>
    </SpecDrawer>
  );
}

function StillLifeLampOnboardingDiagram() {
  const { text } = useLanguage();
  const beat = [
    { n: "01", title: text("Desk Perch", "书桌栖息"), desc: text("Player approaches lit study desk.", "玩家走近书房桌面。") },
    { n: "02", title: text("Startle & Flee", "闪光逃跑"), desc: text("Brief flash; Lamp hops around dark perimeter.", "受惊闪光，跳下书桌沿暗处外圈逃跑。") },
    { n: "03", title: text("Hatch Lift", "大马升起封路"), desc: text("Horse rises mid-pursuit to block the escape loop.", "追逐途中地舱升起大马堵截回路。") },
    { n: "04", title: text("LMB Comfort", "左键抚摸回暖"), desc: text("Hold & drag across shade to restore warm glow.", "按住左键抚摸灯罩，恢复温暖光晕。") },
    { n: "05", title: text("Dual Exit", "双锁开门"), desc: text("Lamp mounts socket + Horse anchors heavy plate.", "台灯跳上光敏插座 + 大马压开重型踏板。") },
  ];

  return (
    <DiagramFrame
      title={text("Room 1 & Hallway 1: Zero-Text Companion Onboarding", "1 号房与 1 号走廊：无文字伙伴引导与软门锁")}
      subtitle={text("Procedural companion rig · Five-state behavior flow", "程序化骨骼绑定 · 五状态伙伴行为流")}
    >
      <div className="space-y-3">
        <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-5">
          {beat.map((b) => (
            <div key={b.n} className="bg-background/85 p-3.5">
              <span className="font-numeral tabular-nums text-[13.5px] text-warm">{b.n}</span>
              <h4 className="mt-1 font-display text-[15px] font-semibold text-foreground sm:text-[16px]">{b.title}</h4>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
          <div className="bg-background/85 p-3.5">
            <p className="font-display text-[15.5px] font-semibold text-foreground">
              {text("Soft Gate A: Chest Mimics (Hallway 1 & Room 2)", "路线软门锁 A：宝箱怪（1 号走廊与 2 号房）")}
            </p>
            <p className="mt-1 text-[14.5px] leading-relaxed text-muted-foreground">
              {text(
                "Lamp stops and shivers outside lunge range until weight on a Gold Plate powers a Focus Stand spotlight, levitating the Mimic.",
                "台灯停在扑咬半径外发抖，需将配重放上金色踏板激活聚光灯座，将宝箱怪悬浮定身。",
              )}
            </p>
          </div>
          <div className="bg-background/85 p-3.5">
            <p className="font-display text-[15.5px] font-semibold text-foreground">
              {text("Soft Gate B: Cold Air Jets (Hallway 2 & Room 3)", "路线软门锁 B：低温冷风（2 号走廊与 3 号房）")}
            </p>
            <p className="mt-1 text-[14.5px] leading-relaxed text-muted-foreground">
              {text(
                "Player walks freely through cold streams while the Lamp freezes at the edge until shutoff or vent-powering plates cut airflow.",
                "玩家可穿过寒流但台灯会在边缘结霜停步，需压住断电踏板或取走供能动物切断冷风。",
              )}
            </p>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}

function StillLifeRoom2AllocationDiagram() {
  const { text } = useLanguage();

  const phases = [
    {
      phase: text("Stage 1 · Pre-Giraffe", "阶段 1 · 解锁长颈鹿前"),
      sharePct: 24,
      tierLabel: text("Initial Pool · Zero Slack", "初始配重池 · 全额占用"),
      unlock: text("→ Unlocks Giraffe", "→ 解锁长颈鹿"),
      commitments: [
        { label: text("Gold Focus Plate", "金色聚光踏板"), tone: "border-warm/50 bg-warm/15 text-foreground" },
        { label: text("SE Lift", "东南升降梯"), tone: "border-border bg-secondary/70 text-foreground" },
        { label: text("Stall Gate", "展柜闸门"), tone: "border-border bg-background/90 text-foreground" },
      ],
    },
    {
      phase: text("Stage 2 · Pre-Tiger", "阶段 2 · 解锁老虎前"),
      sharePct: 49,
      tierLabel: text("Expanded Pool · Reclaimed", "扩展配重池 · 回收重排"),
      unlock: text("→ Unlocks Tiger", "→ 解锁老虎"),
      commitments: [
        { label: text("Gold Focus Plate", "金色聚光踏板"), tone: "border-warm/50 bg-warm/15 text-foreground" },
        { label: text("2F Outer Gate", "二层外门"), tone: "border-border bg-secondary/70 text-foreground" },
        { label: text("1F Inner Gate", "一层内门"), tone: "border-border bg-background/90 text-foreground" },
      ],
    },
    {
      phase: text("Stage 3 · Pre-Deer", "阶段 3 · 解锁鹿前"),
      sharePct: 83,
      tierLabel: text("Heavy Pool · Full Commit", "重型配重池 · 满额联动"),
      unlock: text("→ Unlocks Deer", "→ 解锁鹿"),
      commitments: [
        { label: text("West Lift", "西侧升降梯"), tone: "border-border bg-secondary/70 text-foreground" },
        { label: text("3F Outer Gate", "三层外门"), tone: "border-border bg-background/90 text-foreground" },
        { label: text("1F Inner Gate", "一层内门"), tone: "border-border bg-background/90 text-foreground" },
      ],
    },
    {
      phase: text("Stage 4 · 3F Exit", "阶段 4 · 顶层最终出口"),
      sharePct: 100,
      tierLabel: text("Complete Roster · All Active", "全员就位 · 零闲置"),
      unlock: text("→ Opens 3F Penthouse Exit", "→ 开启 3F 顶层出口大门"),
      commitments: [
        { label: text("West Lift", "西侧升降梯"), tone: "border-border bg-secondary/70 text-foreground" },
        { label: text("3F Giraffe Bridge", "三层长颈鹿桥"), tone: "border-warm/45 bg-warm/12 text-foreground" },
        { label: text("3F Focus Plate", "顶层聚光踏板"), tone: "border-warm/50 bg-warm/18 text-foreground" },
        { label: text("Penthouse Exit", "顶层出口大门"), tone: "border-border bg-background/90 text-foreground" },
      ],
    },
  ];

  const { ref: barsRef, inView: barsInView } = useInViewOnce<HTMLDivElement>();

  return (
    <DiagramFrame
      title={text("Room 2: Four-Stage Zero-Slack Allocation", "2 号房：四阶段无冗余全额配重推进")}
      subtitle={text("Seven specimens · Full pool committed at every tier · 1F / 2F / 3F", "七只动物 · 每阶段全额分配 · 三层立体联动")}
    >
      <div ref={barsRef} className="space-y-4">
        {phases.map((p, phaseIdx) => (
          <div key={p.phase} className="space-y-2 border border-border/80 bg-background/70 p-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-[14px]">
              <span className="font-display text-[16px] font-bold text-foreground">
                {p.phase}{" "}
                <span className="ml-1.5 font-numeral text-[12.5px] font-normal text-muted-foreground">
                  ({p.tierLabel})
                </span>
              </span>
              <span className="font-numeral tabular-nums text-[13.5px] text-warm">{p.unlock}</span>
            </div>

            <div className="h-2 w-full overflow-hidden border border-border bg-background/90">
              <div
                style={{
                  width: `${p.sharePct}%`,
                  transformOrigin: "left center",
                  transform: barsInView ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 620ms ${phaseIdx * 95}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                }}
                className="h-full bg-gradient-to-r from-[#8a181a] via-warm/85 to-[#f3dfb9]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {p.commitments.map((c) => (
                <span
                  key={c.label}
                  className={`border px-2.5 py-1 font-numeral text-[12.5px] font-medium ${c.tone}`}
                >
                  {c.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

function StillLifeRoom3FoundryDiagram() {
  const { text } = useLanguage();
  return (
    <DiagramFrame
      title={text("Room 3: Inverted Vent Tiles & Three-Intake Crusher", "3 号房：取走即断电踏板与三路冲压机卡塞门锁")}
      subtitle={text("Cryo-Foundry · Three green floor conduits", "低温车间 · 三条绿色地面导流线")}
    >
      <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
        <div className="bg-background/85 p-4">
          <span className="font-numeral tabular-nums text-[13.5px] text-warm">01</span>
          <h4 className="mt-1.5 font-display text-[16px] font-semibold text-foreground">
            {text("Inverted Vent-Powering Tiles", "逆向“取走即断电”冷风踏板")}
          </h4>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
            {text(
              "Pre-placed animals start on powered floor tiles that drive freezing air jets across the Lamp's path. Picking an animal up simultaneously cuts power to the cold jet and frees that heavy weight for the crusher.",
              "车间预置动物初始压在供能踏板上，持续驱动阻挡台灯的低温冷风。将动物抱起既能立即断电关闭冷风，又能腾出重型配重去卡死冲压机。",
            )}
          </p>
        </div>

        <div className="bg-background/85 p-4">
          <span className="font-numeral tabular-nums text-[13.5px] text-warm">02</span>
          <h4 className="mt-1.5 font-display text-[16px] font-semibold text-foreground">
            {text("Central Crusher: Three Mechanical Jammers", "中央冲压机：三处机械卡塞槽")}
          </h4>
          <ul className="mt-2 space-y-1.5 text-[14.5px] text-muted-foreground">
            <li>• {text("1F West Piston intake → extinguishes Green Conduit 1", "1F 西侧活塞槽 → 熄灭绿色导流线 1")}</li>
            <li>• {text("2F Central Gears (Tiger) → extinguishes Green Conduit 2", "2F 中央齿轮槽（老虎）→ 熄灭绿色导流线 2")}</li>
            <li>• {text("3F Upper Flywheel (Horse) → locks jaws open to Room 4", "3F 顶层飞轮槽（马）→ 锁死巨齿开启 4 号房通路")}</li>
          </ul>
        </div>
      </div>
    </DiagramFrame>
  );
}

function StillLifeSubversionDiagram() {
  const { text } = useLanguage();
  const beats = [
    {
      n: "01",
      title: text("Habit Built (Rooms 1–3)", "习惯养成（1–3 号房）"),
      desc: text(
        "Shredder gate reads 'INSERT 1 OBJECT TO PROCEED' beside the Dog. Trained by three rooms, players drop the Dog in first.",
        "4 号房粉碎机提示“投入 1 件物品以继续”，身旁只有小狗。受前序习惯驱使，玩家下意识将狗投入料斗。",
      ),
    },
    {
      n: "02",
      title: text("Safety Alarm Rejection", "活体警报弹出"),
      desc: text(
        "'LIVING ORGANISM DETECTED!': the hopper ejects the Dog unharmed. With zero loose props on the grating, the animals' silence recontextualizes.",
        "警报拉响“检测到活体生物！”并将小狗完好弹出。四周空无他物，玩家瞬间意识到静止动物从始至终都是活体。",
      ),
    },
    {
      n: "03",
      title: text("Hardware Classification", "投入台灯伙伴"),
      desc: text(
        "Matching Blueprint FIG. 04's sensor note, the shivering Desk Lamp registers as the room's sole inanimate object, opening the portal.",
        "呼应第 4 张蓝图批注，一路护送的发抖台灯成为传感器唯一认可的“无生命物品”，开启终局门廊。",
      ),
    },
    {
      n: "04",
      title: text("Room 5 Awakening", "纯白空间苏醒"),
      desc: text(
        "Ink cross-hatching dissolves into pure white; ahead, the Dog breathes, perks its ears, tilts its head, and wags its tail.",
        "单色版画排线消融为纯白空间；远处的小狗恢复呼吸、竖耳、歪头注视并摇起尾巴。",
      ),
    },
  ];

  return (
    <DiagramFrame
      title={text("Rooms 4 & 5: Unscripted Habit Reversal", "4 号房与 5 号房：无台词习惯反转流程")}
      subtitle={text("Zero dialogue · Enacted directly by player input", "零对白说教 · 由玩家亲手操作完成反转")}
    >
      <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {beats.map((b) => (
          <div key={b.n} className="bg-background/85 p-4">
            <span className="font-numeral tabular-nums text-[13.5px] text-warm">{b.n}</span>
            <h4 className="mt-1.5 font-display text-[16px] font-semibold text-foreground">{b.title}</h4>
            <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{b.desc}</p>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

function StillLifeShaderDrawer() {
  const { text } = useLanguage();
  const systems = [
    {
      sys: text("Animal Print Shader", "静态动物版画表现"),
      tech: text("Monochrome ink cross-hatching, matte tonal steps, brass base ring, and zero idle animation.", "单色版画交叉排线、哑光色阶、黄铜刻度底座与零待机动作。"),
    },
    {
      sys: text("Appliance Boiling Outline", "活态家电手绘轮廓"),
      tech: text("Low-frame hand-drawn boiling outlines, cold-air shivering, and warm point-light falloff on the Desk Lamp.", "低帧手绘抖动轮廓线、遇冷颤抖与台灯周围的温暖漫反射光晕。"),
    },
    {
      sys: text("Tri-Color Floor Conduits", "三色地面导流线"),
      tech: text("Right-angle floor/wall conduits trace every circuit without UI icons: Cyan (lifts/gates), Gold (Focus Stands), Green (Crusher).", "直角铺设的地面与墙面导流线交代跨楼层机关因果：青色（电梯/闸门）、金色（聚光灯座）、绿色（冲压机）。"),
    },
    {
      sys: text("Room 5 Dissolve", "终局纯白消融"),
      tech: text("Paper grain and cross-hatch post-process dissolve to pure white as the Dog wakes in Room 5.", "进入 5 号房时退去纸张纹理与单色排线滤镜，在小狗苏醒时过渡为纯白空间。"),
    },
  ];

  return (
    <SpecDrawer
      summary={text("View visual treatment & zero-HUD conduit notes", "查看视觉材质对比与三色导流线细目")}
      meta={text("Four presentation systems", "四项视觉与引导机制")}
    >
      <MobileScrollTable>
        <table className="w-full min-w-[560px] border-collapse text-left text-[14.5px]">
          <tbody className="divide-y divide-border">
            {systems.map((s) => (
              <tr key={s.sys}>
                <td className="p-3.5 font-medium text-foreground whitespace-nowrap">{s.sys}</td>
                <td className="border-l border-border p-3.5 leading-relaxed text-muted-foreground">{s.tech}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </MobileScrollTable>
    </SpecDrawer>
  );
}

/* ============================================================================
 * REMARQUE - NATIVE ARCHITECTURAL DIAGRAMS & SCRIPT DOSSIERS
 * ========================================================================== */

function RemarquePivotAndPillarsDiagram() {
  const { text } = useLanguage();

  const pillars = [
    {
      index: "01",
      title: text("Precision vs. Comfort", "精度与舒适度"),
      body: text(
        "Precision% is the sole numerical metric on screen, tempting players to optimize clean lines while neglecting the guest's discomfort.",
        "屏幕上只有精度% 显示为具体数字，玩家很容易埋头追求线条而忽略椅上客人的痛感。",
      ),
    },
    {
      index: "02",
      title: text("Working With What's There", "接纳而非抹除"),
      body: text(
        "Each request builds on a bet, an old scar, faded ink, or a crumpled fold: collaborating with existing marks rather than erasing them.",
        "每单委托都建立在赌约、旧疤、褪色旧纹身或压皱纸鹤之上：顺着原有痕迹再创作，而不是抹掉重来。",
      ),
    },
    {
      index: "03",
      title: text("Routine, Rupture, Release", "日常、断裂与释放"),
      body: text(
        "Days 1 to 3 establish tracing and conversation, Day 4 introduces fatigue and a forced slip, and Day 5 strips away stencils and scoring completely.",
        "前三天建立描线与闲聊循环，周四引入过劳与强制失手，周五彻底撤除模板与评分条。",
      ),
    },
  ];

  const professions = [
    {
      role: text("Piercer", "穿孔师"),
      action: text("Single sudden puncture", "瞬间单点穿刺"),
      permanence: text("Too fast for sustained small talk", "动作过快，难以承载长段闲聊"),
      verdict: text("Rejected", "淘汰"),
      selected: false,
    },
    {
      role: text("Medical Therapist", "临床治疗师"),
      action: text("Pure verbal counseling", "纯口头问诊对话"),
      permanence: text("Weak tactile dexterity verb", "缺乏具身手感与操作张力"),
      verdict: text("Rejected", "淘汰"),
      selected: false,
    },
    {
      role: text("Pharmacist", "药剂师"),
      action: text("Sorting & dispensing bottles", "分拣与配药"),
      permanence: text("Transactional; lacks intimate permanence", "偏交易流程，缺少私人留痕"),
      verdict: text("Rejected", "淘汰"),
      selected: false,
    },
    {
      role: text("Tattoo Artist", "纹身师"),
      action: text("Sustained tracing on skin + live conversation", "贴肤描线 + 实时对话"),
      permanence: text("Permanent mark; merges dexterity, pain & empathy", "永久留痕；融合精度、痛感与共情"),
      verdict: text("Selected", "最终选定"),
      selected: true,
    },
  ];

  return (
    <div className="my-8 space-y-4">
      <DiagramFrame
        title={text("Three Core Design Questions", "三大核心设计命题")}
        subtitle={text("Remarque = 'Marginal Sketch' · 'Notice' · 'Re-mark'", "Remarque 三重语义：版画余笔 · 留意倾听 · 重绘印记")}
      >
        <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.index} className="bg-background/85 p-4">
              <span className="font-numeral tabular-nums text-[13.5px] text-warm">{p.index}</span>
              <h4 className="mt-1.5 font-display text-[16px] font-semibold text-foreground">{p.title}</h4>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </DiagramFrame>

      <MobileScrollTable className="border border-border bg-surface">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px]">
          <thead>
            <tr className="border-b border-border bg-background/60 font-semibold text-foreground">
              <th className="p-3.5">{text("Candidate Profession", "转型备选职业")}</th>
              <th className="border-l border-border p-3.5">{text("Core Physical Verb", "核心操作动词")}</th>
              <th className="border-l border-border p-3.5">{text("Narrative & Permanence Fit", "叙事留痕适配度")}</th>
              <th className="border-l border-border p-3.5">{text("Verdict", "结论")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {professions.map((row) => (
              <tr key={row.role} className={row.selected ? "bg-warm/10" : undefined}>
                <td className="p-3.5 font-medium text-foreground whitespace-nowrap">{row.role}</td>
                <td className="border-l border-border p-3.5 text-muted-foreground">{row.action}</td>
                <td className="border-l border-border p-3.5 text-muted-foreground">{row.permanence}</td>
                <td
                  className={`border-l border-border p-3.5 font-numeral tabular-nums whitespace-nowrap ${
                    row.selected ? "font-semibold text-warm" : "text-muted-foreground"
                  }`}
                >
                  {row.verdict}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </MobileScrollTable>

      <div className="slate-folio border border-warm/35 p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-numeral text-[12.5px] uppercase tracking-[0.18em] text-warm">
              {text("ARCHIVED PRE-PIVOT MANUSCRIPT · CTIN 541 / 534", "归档转型前原稿 · CTIN 541 / 534")}
            </p>
            <h4 className="mt-1 font-display text-[18px] font-bold text-[#f2e8d5]">
              {text(
                "Day and Night, Wrong or Right: Encounter & Dialogue Script (v2)",
                "《Day and Night, Wrong or Right》完整对话与分支剧本（v2 英文原稿）",
              )}
            </h4>
            <p className="mt-1 text-[14.5px] leading-relaxed text-muted-foreground">
              {text(
                "Complete pre-pivot wartime siege manuscript written before transitioning to Remarque: Day 0 slice-of-life opening, branching townspeople encounters, timed telepathic leaks, nightly check-ins, and all true and dead-end endings.",
                "转型为《Remarque》前完成的战时围城原型完整剧本：收录开篇日常、常驻居民多线分支、限时读心泄露、夜间兄妹对话以及全部正结局与死局收束。",
              )}
            </p>
          </div>
          <a
            href="/projects/remarque/Day_and_Night_Wrong_or_Right_Script.pdf"
            download
            className="inline-flex shrink-0 items-center justify-center gap-2 border border-warm/65 bg-warm/15 px-4 py-2.5 font-display text-[14.5px] font-semibold text-[#f5ebd6] transition-colors hover:border-warm hover:bg-warm/28"
          >
            <span>{text("Download Manuscript (PDF)", "下载原型剧本 (PDF)")}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function RemarqueWeekProgressionDiagram() {
  const { text } = useLanguage();

  const days = [
    {
      day: text("MON · Day 1", "周一 · 第 1 天"),
      guest: text("Mise (@Mise_LineCook)", "Mise（餐厅厨师）"),
      design: text("Kids'-menu cheeseburger mascot", "儿童菜单芝士汉堡吉祥物"),
      twist: text("Interactive onboarding; forgiving pace", "交互式教学引导；宽松节奏与基础描线"),
      payoff: text("Challenges Caliper's studio pretension around casual ink", "打破 Caliper 的学院派架子：图个开心也值得认真对待"),
    },
    {
      day: text("TUE · Day 2", "周二 · 第 2 天"),
      guest: text("Lumi (@totally_not_lumi99)", "Lumi（虚拟主播）"),
      design: text("Pisces-Koi over hidden forearm scar", "双鱼锦鲤（覆盖前臂敏感旧疤）"),
      twist: text("Unmarked tender zone + live persona font switch", "无标记痛区反馈 + 实时双人格字体切换"),
      payoff: text("Forces players to read pain cues rather than rushing lines", "引导玩家留意痛感反馈，而不是一味求快"),
    },
    {
      day: text("WED · Day 3", "周三 · 第 3 天"),
      guest: text("Coda (@RedEye_Coda)", "Coda（前乐队贝斯手）"),
      design: text("Swallow layered over faded band staff", "雨夜飞燕（叠印在褪色旧五线谱上）"),
      twist: text("Manual stencil alignment over crooked old ink", "手动对位模板，衔接歪斜的旧线条"),
      payoff: text("Shows Caliper that an uneven tattoo does not need erasure", "让 Caliper 看到歪斜的旧纹身本身也有意义"),
    },
    {
      day: text("THU · Day 4", "周四 · 第 4 天"),
      guest: text("Vector (@V.Arch)", "Vector（建筑师 · Epi 同学）"),
      design: text("Late brother Ori's redrawn origami crane", "亡弟 Ori 的直线重绘折纸鹤"),
      twist: text("Fatigue double-vision, cursor drift & scripted slip", "过劳重影、手腕漂移与强制失手"),
      payoff: text("Caliper's stray stroke restores Ori's authentic fold", "意外滑出的一笔反而还原了弟弟原本折出的纸鹤"),
    },
    {
      day: text("FRI · Day 5", "周五 · 第 5 天"),
      guest: text("Caliper (After Hours)", "Caliper（深夜打烊）"),
      design: text("Silent freehand self-tattoo on left arm", "左臂无模板自由手绘自纹"),
      twist: text("Complete UI subtraction (no stencil, score, or BGM)", "全界面剥离：无模板、无精度条、无配乐"),
      payoff: text("Reply letter to Epi + Polaroid wall & Open Margin Credits", "给 Epi 写回信、拍立得墙与可涂鸦片尾留白"),
    },
  ];

  return (
    <DiagramFrame
      title={text("Mon - Fri String-of-Pearls Macro Architecture", "周一至周五“串珠式”五日宏架构")}
      subtitle={text("Five-day arc · Single-sitting scope · Fifth guest cut to lock weekday cadence", "五日完整流程 · 单次通关体量 · 裁剪第五位客源以锁定工作日节奏")}
    >
      <MobileScrollTable>
        <table className="w-full min-w-[700px] border-collapse text-left text-[14.5px]">
          <thead>
            <tr className="border-b border-border bg-background/60 font-semibold text-foreground">
              <th className="p-3">{text("Day", "日程")}</th>
              <th className="border-l border-border p-3">{text("Guest & Commission", "访客与委托")}</th>
              <th className="border-l border-border p-3">{text("Mechanical Twist", "机制递进")}</th>
              <th className="border-l border-border p-3">{text("Emotional Shift", "情绪转折")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {days.map((d) => (
              <tr key={d.day}>
                <td className="p-3 font-numeral tabular-nums text-[13.5px] font-semibold text-warm whitespace-nowrap">
                  {d.day}
                </td>
                <td className="border-l border-border p-3">
                  <div className="font-medium text-foreground">{d.guest}</div>
                  <div className="text-[13.5px] text-muted-foreground">{d.design}</div>
                </td>
                <td className="border-l border-border p-3 leading-relaxed text-muted-foreground">{d.twist}</td>
                <td className="border-l border-border p-3 leading-relaxed text-muted-foreground">{d.payoff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </MobileScrollTable>
    </DiagramFrame>
  );
}

function RemarqueCompetingValuesDiagram() {
  const { text } = useLanguage();

  const samples = [
    {
      quadrant: text("High Precision · Low Comfort", "高精度 · 低舒适度"),
      stars: text("Low-Mid Stars (Clinical)", "偏低星级（冷酷机器）"),
      quote: text(
        "\"Lines came out clean as hell, can't complain about the art. Dude just dug into my arm like he was pissed at me and barely said two words.\"",
        "“线条干净得没话说，画工确实服气。但这哥们扎我胳膊像跟我有仇一样，全程几乎没说两句话。”",
      ),
      guest: "Mise · @Mise_LineCook",
    },
    {
      quadrant: text("Low Precision · High Comfort", "低精度 · 高舒适度"),
      stars: text("Low-Mid Stars (Warm Mess)", "偏低星级（暖心翻车）"),
      quote: text(
        "\"Dude was super nice and made the whole session pretty enjoyable, barely hurt at all... no idea what happened to the tattoo itself though. The bun looks like a malformed potato.\"",
        "“人超级好聊，整个过程很放松也没怎么疼……就是不知道纹身本身怎么搞的，汉堡面包看起来像颗畸形土豆。”",
      ),
      guest: "Mise · @Mise_LineCook",
    },
    {
      quadrant: text("High Precision · High Comfort", "高精度 · 高舒适度"),
      stars: text("Top Rating (Warm Craft)", "满分评价（匠心与温度兼具）"),
      quote: text(
        "\"Wanted to build off an old faded tat without blacking it out and he actually listened. Very chill vibe and the artist is easy to talk to. He really needs a nap though.\"",
        "“想在褪色旧纹身上接着画而不直接涂黑，他真的听进去了。氛围很松弛人也好聊，不过他确实该去睡一觉了。”",
      ),
      guest: "Coda · @RedEye_Coda",
    },
  ];

  return (
    <DiagramFrame
      title={text("Competing Values & Decoupled 3×3 Review Architecture", "双轴张力机制与解耦 3×3 线上评价矩阵")}
      subtitle={text("Post-lab evaluation model: score = Comfort × Precision", "实测迭代后实装模型：星级 = 舒适度 × 精度")}
    >
      <div className="space-y-4">
        <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
          <div className="bg-background/85 p-4">
            <span className="font-numeral tabular-nums text-[13px] text-warm">
              {text("EXPLICIT METRIC · HUD BAR", "显性数值 · HUD 进度条")}
            </span>
            <h4 className="mt-1 font-display text-[16.5px] font-semibold text-foreground">
              {text("Precision% (Quantified Meter)", "描线精度 Precision%（显性读数）")}
            </h4>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">
              {text(
                "Displayed as a persistent numeric bar beside the ink meter. Evaluates stencil coverage, outline bleed, and RMB wipe recovery.",
                "以数字条固定显示在墨量旁，实时统计贴合度、晕墨与右键擦除修正。",
              )}
            </p>
          </div>
          <div className="bg-background/85 p-4">
            <span className="font-numeral tabular-nums text-[13px] text-warm">
              {text("DIEGETIC SIGNAL · NO NUMBER", "非数值反馈 · 角色表现")}
            </span>
            <h4 className="mt-1 font-display text-[16.5px] font-semibold text-foreground">
              {text("Guest Comfort (Unquantified)", "客人舒适度 Comfort（无数字显示）")}
            </h4>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">
              {text(
                "Conveyed through portrait shifts, the liquid mood indicator, vocal pain cues when rushing or crossing Lumi's scar, and release-gated choices.",
                "通过立绘表情、液态情绪脸谱、拖针过快或触碰 Lumi 旧疤时的痛呼，以及松手触发的对话抉择传达。",
              )}
            </p>
          </div>
        </div>

        <div className="border border-border bg-background/70 px-4 py-3 text-[13.5px] leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">
            {text("Multiplicative Penalty & Decoupled 3×3 Diagnosis: ", "乘积惩罚与 3×3 诊断解耦：")}
          </span>
          {text(
            "Weak performance on either Precision or Comfort alone pulls the star rating sharply down, while decoupling Goggle Maps reviews into an independent 3×3 grid (Low / Mid / High on both axes) ensures the written text tells you which half failed.",
            "描线精度与客人舒适度任一维度失衡都会拉低星级，而把 Goggle Maps 评语独立拆进 3×3 网格（双轴各分低、中、高三档）能让评语准确指出问题出在手感还是态度。",
          )}
        </div>

        <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {samples.map((s) => (
            <div key={s.quadrant} className="flex flex-col justify-between bg-background/85 p-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[15px] font-semibold text-foreground">{s.quadrant}</span>
                </div>
                <span className="mt-0.5 block font-numeral tabular-nums text-[12.5px] text-warm">{s.stars}</span>
                <p className="mt-2.5 text-[14px] italic leading-relaxed text-muted-foreground">{s.quote}</p>
              </div>
              <p className="mt-3 border-t border-border/60 pt-2 font-numeral text-[12.5px] text-muted-foreground/85">
                {s.guest}
              </p>
            </div>
          ))}
        </div>
      </div>
    </DiagramFrame>
  );
}

function RemarqueScriptAndAudioDrawer() {
  const { text } = useLanguage();

  const deliverables = [
    { title: text("Complete Script", "完整主线剧本"), note: text("Act 0 to Day 5 dialogue, letters & captions", "序幕至终章对白、书信与题字") },
    { title: text("Full Cast VO", "全员配音录制"), note: text("Casting, pickups & loudness mastering", "试音、补录与统一响度规范") },
    { title: text("Untimed Choices", "无限时抉择"), note: text("Release-gated three-tier branches", "松手弹出的三阶对话分支") },
    { title: text("3×3 Review Grid", "3×3 评价矩阵"), note: text("Decoupled Goggle Maps reviews + finale", "双轴解耦评论与终章固定评价") },
    { title: text("Cast Typography", "角色专属字体"), note: text("Per-speaker fonts + live persona shift", "按声线配字与实时人格切字") },
    { title: text("Audio Direction", "音乐与拟音混音"), note: text("Licensed BGM & bespoke parlor foley", "授权配乐与工作室拟音整合") },
  ];

  const castFonts = [
    {
      char: text("Caliper (Protagonist)", "Caliper（主角）"),
      font: "Lora + Architects Daughter",
      voice: text("Guarded prodigy; clipped studio jargon softening by Friday.", "高傲克制的学院派天才；周五深夜逐渐卸下防备。"),
    },
    {
      char: text("Epicurious (Mentor Letter)", "Epicurious（导师信件）"),
      font: "Caveat (Handwritten)",
      voice: text("Warm, teasing, deliberately vague about what he is 'missing'.", "温和狡黠，故意不点破他究竟“缺了什么”。"),
    },
    {
      char: text("Mise (Day 1 · Line Cook)", "Mise（周一 · 餐厅厨师）"),
      font: "Shantell Sans",
      voice: text("Loose, playful kitchen banter; unbothered by fine-art pretension.", "松弛风趣的后厨口吻，毫不把学院派规矩放在眼里。"),
    },
    {
      char: text("Lumi (Day 2 · Streamer)", "Lumi（周二 · 虚拟主播）"),
      font: "Space Mono / DynaPuff",
      voice: text("Switches typeface mid-sentence between deadpan off-clock Lumi and bubbly SugarLumi Persona.", "随状态实时切换字体：私下冷淡倦怠（Space Mono）vs 镜头甜美（DynaPuff）。"),
    },
    {
      char: text("Coda (Day 3 · Ex-Bassist)", "Coda（周三 · 前贝斯手）"),
      font: "Alegreya Italic",
      voice: text("Reflective, wry, unhurried against rainy parlor ambience.", "雨声中的沉静自嘲，对旧日遗憾坦然释怀。"),
    },
    {
      char: text("Vector (Day 4 · Architect)", "Vector（周四 · 建筑师）"),
      font: "Jost (Geometric Sans)",
      voice: text("Measured, polite precision that mirrors Caliper's own rigidity.", "冷静克制的几何理性，如同 Caliper 执念的一面镜子。"),
    },
  ];

  return (
    <div className="my-8 space-y-4">
      <div className="slate-folio border border-warm/40 p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-numeral text-[12.5px] uppercase tracking-[0.18em] text-warm">
              {text("PRIMARY WRITING DELIVERABLE · SOLE AUTHOR", "核心编剧交付 · 独立执笔")}
            </p>
            <h4 className="mt-1 font-display text-[19px] font-bold text-[#f2e8d5]">
              {text("Remarque Master Dialogue Script (Complete English Manuscript)", "《Remarque》完整主线对话与评价剧本（英文原稿）")}
            </h4>
            <p className="mt-1 text-[14.5px] leading-relaxed text-muted-foreground">
              {text(
                "Includes Act 0 through Day 5, all release-gated [+] / [0] / [-] choice branches, pain cues, bookend letters, and the complete Goggle Maps review matrix.",
                "完整收录序幕至周五终章、全部松手触发的 [+]/[0]/[-] 抉择分支、痛呼台词、往来书信及 Goggle Maps 完整评价矩阵。",
              )}
            </p>
          </div>
          <a
            href="/projects/remarque/Remarque_Master_Dialogue_Script.pdf"
            download
            className="inline-flex shrink-0 items-center justify-center gap-2 border border-warm/65 bg-warm/15 px-4 py-2.5 font-display text-[14.5px] font-semibold text-[#f5ebd6] transition-colors hover:border-warm hover:bg-warm/28"
          >
            <span>{text("Download Full Script (PDF)", "下载完整英文剧本 (PDF)")}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
          {deliverables.map((d) => (
            <div key={d.title} className="bg-background/85 px-3 py-2.5">
              <div className="font-display text-[14.5px] font-bold text-warm">{d.title}</div>
              <div className="mt-0.5 text-[12.5px] leading-snug text-muted-foreground">{d.note}</div>
            </div>
          ))}
        </div>
      </div>

      <SpecDrawer
        summary={text("Inspect character typography roster & annotated script excerpt (Coda)", "展开查看角色字体声线表与剧本节选（Coda）")}
        meta={text("Six speakers · verbatim excerpt", "六位角色 · 实装原稿节选")}
      >
        <div className="space-y-5 p-4 sm:p-5">
          <MobileScrollTable className="border border-border">
            <table className="w-full min-w-[580px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-border bg-background/70 font-semibold text-foreground">
                  <th className="p-3">{text("Speaker", "角色")}</th>
                  <th className="border-l border-border p-3">{text("Assigned Typeface", "专属字体")}</th>
                  <th className="border-l border-border p-3">{text("Voice & Characterization Rule", "声线与台词法则")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {castFonts.map((c) => (
                  <tr key={c.char}>
                    <td className="p-3 font-medium text-foreground whitespace-nowrap">{c.char}</td>
                    <td className="border-l border-border p-3 font-numeral text-[13px] text-warm whitespace-nowrap">
                      {c.font}
                    </td>
                    <td className="border-l border-border p-3 leading-relaxed text-muted-foreground">{c.voice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </MobileScrollTable>

          <div className="border border-warm/30 bg-background/80 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/80 pb-2">
              <span className="font-display text-[15px] font-semibold text-foreground">
                {text("Verbatim Excerpt · Day 3 (Wed) Coda · Late-Session Prompt (Release-Gated)", "剧本节选 · 周三 Coda · 后段抉择（松手触发）")}
              </span>
              <span className="font-numeral tabular-nums text-[12.5px] text-warm">Alegreya Italic / Lora</span>
            </div>
            <div className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-muted-foreground">
              <p>
                <strong className="text-foreground">CODA [Talk]:</strong>{" "}
                &ldquo;You&apos;re gonna throw your back out leaning in that close. Reminds me of our old drummer. She used to lose her mind even if we were a little off tempo.&rdquo;
              </p>
              <div className="grid gap-2 pt-1 md:grid-cols-3">
                <div className="border border-border/80 bg-surface/60 p-2.5">
                  <span className="font-numeral text-[12px] font-semibold text-emerald-400">[+] EMPATHETIC</span>
                  <p className="mt-1 font-medium text-foreground">&ldquo;Is that why it ended?&rdquo;</p>
                  <p className="mt-1 text-[13px]">
                    Coda laughs softly: &ldquo;Looking back, it&apos;s honestly kinda funny how seriously we took ourselves.&rdquo; Caliper: &ldquo;...Doesn&apos;t feel that small when you&apos;re the one making the mistake.&rdquo;
                  </p>
                </div>
                <div className="border border-border/80 bg-surface/60 p-2.5">
                  <span className="font-numeral text-[12px] font-semibold text-warm">[0] NEUTRAL</span>
                  <p className="mt-1 font-medium text-foreground">&ldquo;Bad tattoos last longer.&rdquo;</p>
                  <p className="mt-1 text-[13px]">
                    Coda: &ldquo;Mine stuck around ten years. Faded lines and all, it didn&apos;t ruin my life. It just turned into a funny story.&rdquo;
                  </p>
                </div>
                <div className="border border-border/80 bg-surface/60 p-2.5">
                  <span className="font-numeral text-[12px] font-semibold text-rose-400">[-] DEFENSIVE</span>
                  <p className="mt-1 font-medium text-foreground">&ldquo;Clean lines are the job.&rdquo;</p>
                  <p className="mt-1 text-[13px]">
                    Coda: &ldquo;Fair enough. Just remember to breathe while you&apos;re down there.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpecDrawer>
    </div>
  );
}

function RemarqueRuptureReleaseDiagram() {
  const { text } = useLanguage();

  const fatiguePhases = [
    {
      stage: text("STAGE I", "阶段 I"),
      title: text("Clean Opening", "常规开场"),
      detail: text(
        "Vector's rigidly drafted crane stencil looks clean; sleep-deprived Caliper expects a straightforward morning.",
        "建筑师自绘的直线模板很清晰；严重缺觉的 Caliper 以为能顺利画完这单。",
      ),
    },
    {
      stage: text("STAGE II", "阶段 II"),
      title: text("Drowsy Ghosting", "疲倦重影"),
      detail: text(
        "Slow blinks darken the screen edges while double-vision starts splitting the crisp crane lines.",
        "慢眨眼与暗角浮现，细微重影开始把笔直的折纸鹤线条拉出双影。",
      ),
    },
    {
      stage: text("STAGE III", "阶段 III"),
      title: text("Drift & Pitch Sag", "手腕漂移与音高微降"),
      detail: text(
        "Organic cursor drift pulls against player aim while the music pitch subtly sags, making straight edges harder to hold.",
        "手腕漂移持续拉偏鼠标瞄准，配乐音高微微下沉，保持直线越来越费力。",
      ),
    },
    {
      stage: text("CLIMAX", "断裂高潮"),
      title: text("Scripted Cramp & Hold", "强制抽筋与定格"),
      detail: text(
        "Near completion, an unavoidable hand cramp slashes off the stencil: white lamp flash, dead audio cut to ringing, and a held widescreen beat.",
        "临近收笔时抽筋令针尖滑出纸鹤翅尖：台灯白闪、配乐骤断为耳鸣并转入宽画幅定格。",
      ),
    },
  ];

  const subtractions = [
    text("No stencil: blank left forearm, freehand ink only", "无模板：空白左臂，自由手绘"),
    text("No Precision% bar: accuracy scoring removed", "无精度条：移除数值评分"),
    text("No portrait or Mood HUD: solo after-hours session", "无立绘与情绪槽：打烊后独自落针"),
    text("No BGM: soft rotary hum → Polaroid wall & Open Margin Credits", "无配乐：仅留针鸣 → 拍立得墙与可涂鸦片尾"),
  ];

  return (
    <DiagramFrame
      title={text("Act II Mechanical Rupture vs. Act III UI Subtraction", "第二幕机制断裂对比第三幕界面减法")}
      subtitle={text("Day 4 exhaustion escalation → Day 5 silent release", "周四过劳崩断 → 周五无界释放")}
    >
      <div className="space-y-4">
        <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {fatiguePhases.map((p) => (
            <div key={p.stage} className="bg-background/85 p-4">
              <span className="font-numeral tabular-nums text-[13px] font-semibold text-warm">{p.stage}</span>
              <h4 className="mt-1.5 font-display text-[15.5px] font-semibold text-foreground">{p.title}</h4>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{p.detail}</p>
            </div>
          ))}
        </div>

        <div className="border border-warm/35 bg-background/75 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-[16px] font-semibold text-foreground">
              {text("Day 5 (After Hours) · Complete System Subtraction", "周五深夜 · 全系统剥离与留白释放")}
            </h4>
            <span className="font-numeral text-[12.5px] text-warm">
              {text("Keepsake PNG export on completion", "通关支持导出专属纪念 PNG")}
            </span>
          </div>
          <ul className="mt-2.5 grid gap-2 text-[14px] text-muted-foreground sm:grid-cols-2">
            {subtractions.map((item) => (
              <li key={item} className="border-l-2 border-warm/50 pl-3 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DiagramFrame>
  );
}

function RemarqueIterationLogDiagram() {
  const { text } = useLanguage();

  const rows = [
    {
      phase: text("Phase I", "阶段 I"),
      stage: text("Concept Pivot", "概念转型"),
      friction: text(
        "Earlier wartime telepathy prototype ('Day and Night, Wrong or Right') felt too bleak in classroom playtests; testers stopped caring about the cast.",
        "早期战时读心原型（《Day and Night, Wrong or Right》）课堂试玩反响过于压抑，玩家很快对角色失去共情。",
      ),
      fix: text(
        "Evaluated four tactile service professions and pivoted to a cozy side-street tattoo atelier built around reworking existing marks.",
        "横向评估四种近距离服务职业，转型为温暖街角纹身工作室与“重绘旧印记”主题。",
      ),
      result: text("Immediate warmth & clear physical verb", "迅速确立情感温度与具身操作动词"),
    },
    {
      phase: text("Phase II", "阶段 II"),
      stage: text("First Playable Build", "首个数字原型"),
      friction: text(
        "Multi-panel split layout divided visual attention; testers ignored corner dialogue while tracing.",
        "多格分屏布局割裂视线，测试玩家埋头描线时几乎完全忽略角落对话。",
      ),
      fix: text(
        "Rebuilt into a full-screen arm overlay HUD with near-needle dialogue bubbles and full-cast voice recording.",
        "重构为全屏手臂叠加界面、贴近针尖的对话气泡与全员配音管线。",
      ),
      result: text("Players tracked conversation while inking", "玩家在描线时可自然同步感知对话"),
    },
    {
      phase: text("Phase III", "阶段 III"),
      stage: text("Scope Lock & Pacing", "范围锁定与去计时"),
      friction: text(
        "Planned fifth guest stretched runtime; session timers and countdown prompts rushed reading.",
        "原定第五位客人拉长流程；全局与选项倒计时迫使玩家跳过阅读。",
      ),
      fix: text(
        "Cut Lethe to lock a clean weekday arc, removed all timers, added interactive onboarding, and dropped hard-fail precision gating.",
        "裁剪 Lethe 锁定规整工作日节奏，移除全部倒计时，补齐交互式引导并取消硬性精度失败门槛。",
      ),
      result: text("Top clarity & learnability marks in lab", "实验室测试中易懂度与上手度跃升至高分"),
    },
    {
      phase: text("Phase IV", "阶段 IV"),
      stage: text("USC Usability Lab → Ship", "USC 可用性实验室 → 终版"),
      friction: text(
        "Mid-stroke pop-ups jarred tracers; additive scoring masked neglectful play; letter skimming hurt backstory retention.",
        "划动中途弹出选项打断手感；加权评分掩盖冷漠互动；快扫开场信削弱背景理解。",
      ),
      fix: text(
        "Shipped release-gated prompts, multiplicative stars + decoupled 3×3 review matrix, peripheral comfort cues, and tighter early pacing.",
        "终版实装松手弹出抉择、乘积星级 + 独立 3×3 评价矩阵、边缘舒适度提示并收紧开场节奏。",
      ),
      result: text("Higher overall ratings & balanced difficulty", "整体评分上升，难度体感趋于适中"),
    },
  ];

  return (
    <DiagramFrame
      title={text("Iterative Playtesting & Usability Lab Log", "多轮试玩与可用性实验室迭代记录")}
      subtitle={text("Informal Playtests → Formal USC SCI 301 Usability Lab → Shipped Build", "非正式试玩 → USC 正式可用性实验室 → 终版实装")}
    >
      <MobileScrollTable>
        <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-border bg-background/60 font-semibold text-foreground">
              <th className="p-3">{text("Milestone", "节点")}</th>
              <th className="border-l border-border p-3">{text("Observed Friction", "实测痛点")}</th>
              <th className="border-l border-border p-3">{text("Shipped Change", "迭代方案")}</th>
              <th className="border-l border-border p-3">{text("Impact", "验证结果")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r.phase}>
                <td className="p-3 whitespace-nowrap">
                  <div className="font-numeral tabular-nums text-[13px] font-semibold text-warm">{r.phase}</div>
                  <div className="text-[13px] text-foreground">{r.stage}</div>
                </td>
                <td className="border-l border-border p-3 leading-relaxed text-muted-foreground">{r.friction}</td>
                <td className="border-l border-border p-3 leading-relaxed text-muted-foreground">{r.fix}</td>
                <td className="border-l border-border p-3 font-medium text-foreground/90">{r.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </MobileScrollTable>
    </DiagramFrame>
  );
}
