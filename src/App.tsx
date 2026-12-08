import { useState } from "react";
import CampaignList, { type CampaignStatisticsTarget } from "./CampaignList";
import CampaignEdit from "./CampaignEdit";

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}.svg`;

const icons = {
  logo: asset("03c58"),
  chevron: asset("d2e46"),
  check: asset("b474a"),
  calendar: asset("e6a7e"),
  expand: asset("7ac5b"),
  compare: asset("500cb"),
  edit: asset("4e645"),
  plus: asset("ade38"),
  groupChevron: asset("289f4"),
  export: asset("8e9eb"),
  sort: asset("0db9e"),
  chart: asset("e6368"),
};

const periods = ["По дням", "По неделям", "По месяцам"] as const;
const zoneTabs = ["Все зоны показа", "Wildberries", "Рекламная сеть"] as const;
type Period = (typeof periods)[number];
type Zone = (typeof zoneTabs)[number];

type DataItem = {
  color: string;
  metrics: readonly number[];
  chart: readonly number[];
  table: readonly (number | null)[];
  chartAsset?: string;
  chartTop?: number;
  path?: string;
  label?: string;
  stroke?: string;
};

const campaignData: Record<string, DataItem> = {
  "Вся кампания": {
    color: "purple",
    metrics: [13970, 304187, 90640, 4690, 1.54],
    chart: [9020, 11160, 10520, 7480, 11950, 13240, 11300],
    table: [1600, 28000, 9000, 588, 2.1, 31, 8],
    chartAsset: icons.chart,
    chartTop: 7,
  },
  "Группа 1": {
    color: "pink",
    metrics: [6200, 129400, 40100, 2010, 1.55],
    chart: [3800, 4900, 4500, 3200, 5100, 5800, 4700],
    table: [1600, 28000, 9000, 588, 2.1, 31, 8],
    chartAsset: asset("8af6f"),
    chartTop: 55,
  },
  "Группа 2": {
    color: "blue",
    metrics: [7770, 174787, 50540, 2680, 1.53],
    chart: [5220, 6260, 6020, 4280, 6850, 7440, 6600],
    table: [930, 16160, 5180, 339, 2.1, 18, 5],
    path: "M0 84 C76 55 150 60 225 72 S360 112 440 105 S560 82 650 44 S820 28 963 62",
  },
  "Креатив 1.1": {
    color: "lime",
    metrics: [800, 14000, 4500, 294, 2.1],
    chart: [4200, 5800, 5200, 2100, 6200, 7600, 5500],
    table: [800, 14000, 4500, 294, 2.1, 16, 4],
    chartAsset: asset("deb0d"),
    chartTop: 91,
  },
  "Креатив 1.2": {
    color: "cyan",
    metrics: [800, 14000, 4500, 294, 2.1],
    chart: [3200, 5100, 4400, 1400, 5400, 6900, 4800],
    table: [800, 14000, 4500, 294, 2.1, 16, 4],
    chartAsset: asset("b1e75"),
    chartTop: 104,
  },
  "Креатив 1.3": {
    color: "gray",
    metrics: [800, 14000, 4500, 294, 2.1],
    chart: [2600, 4500, 3900, 900, 4800, 6200, 4300],
    table: [800, 14000, 4500, 294, 2.1, 16, 4],
    chartAsset: asset("9810e"),
    chartTop: 117,
  },
  "Креатив 1.4": {
    color: "coral",
    metrics: [800, 14000, 4500, 294, 2.1],
    chart: [1900, 3900, 3400, 300, 4200, 5600, 3700],
    table: [800, 14000, 4500, 294, 2.1, 16, 4],
    chartAsset: asset("f3cf6"),
    chartTop: 128,
  },
  "Креатив 1.5": {
    color: "forest",
    metrics: [800, 14000, 4500, 294, 2.1],
    chart: [1400, 3400, 2900, 100, 3700, 5100, 3200],
    table: [800, 14000, 4500, 294, 2.1, 16, 4],
    chartAsset: asset("f4dc2"),
    chartTop: 138,
  },
  "Креатив 2.1": {
    color: "amber",
    metrics: [340, 5900, 1900, 124, 2.1],
    chart: [1100, 2200, 1800, 600, 2400, 3000, 2100],
    table: [340, 5900, 1900, 124, 2.1, 7, 2],
    path: "M0 118 C82 94 155 98 230 108 S365 138 450 130 S590 102 680 87 S830 72 963 98",
  },
  "Креатив 2.2": {
    color: "indigo",
    metrics: [310, 5400, 1750, 113, 2.09],
    chart: [900, 1900, 1600, 400, 2100, 2700, 1800],
    table: [310, 5400, 1750, 113, 2.09, 6, 2],
    path: "M0 126 C82 105 155 109 230 117 S365 143 450 137 S590 112 680 98 S830 84 963 108",
  },
  "Креатив 2.3": {
    color: "rose",
    metrics: [280, 4860, 1530, 102, 2.1],
    chart: [700, 1600, 1400, 200, 1800, 2300, 1500],
    table: [280, 4860, 1530, 102, 2.1, 5, 1],
    path: "M0 134 C82 116 155 119 230 127 S365 148 450 144 S590 122 680 110 S830 98 963 118",
  },
};

type CampaignName = keyof typeof campaignData;
type GroupName = "Группа 1" | "Группа 2";

const groupCreatives: Record<GroupName, CampaignName[]> = {
  "Группа 1": [
    "Креатив 1.1",
    "Креатив 1.2",
    "Креатив 1.3",
    "Креатив 1.4",
    "Креатив 1.5",
  ],
  "Группа 2": ["Креатив 2.1", "Креатив 2.2", "Креатив 2.3"],
};

const topLevelItems: CampaignName[] = ["Вся кампания", "Группа 1", "Группа 2"];
const creativeNames = new Set(Object.values(groupCreatives).flat());

const fixedColors: Record<string, string> = {
  purple: "#9c45fd",
  pink: "#ec4899",
  lime: "#84cc16",
  cyan: "#06b6d4",
  gray: "#4e4e53",
  coral: "#ff8058",
  forest: "#065f42",
  blue: "#3b82f6",
  amber: "#f59e0b",
  indigo: "#6366f1",
  rose: "#f43f5e",
};

function seriesColor(name: CampaignName) {
  const item = campaignData[name];
  return item.stroke ?? fixedColors[item.color] ?? "#757382";
}

const number = new Intl.NumberFormat("ru-RU");

function selectionTotals(
  selected: CampaignName[],
  openGroups: GroupName[] = [],
) {
  const expanded = new Set<CampaignName>(openGroups);
  const aggregate = (name: CampaignName): number[] => {
    if (expanded.has(name)) {
      const children = groupCreatives[name as GroupName] ?? [];
      return children.reduce((sum, child) => {
        const values = aggregate(child);
        return sum.map((value, index) => value + values[index]);
      }, [0, 0, 0, 0]);
    }
    return selected.includes(name) ? [...campaignData[name].metrics.slice(0, 4)] : [0, 0, 0, 0];
  };
  const hasBranches = openGroups.length > 0 || selected.some((name) => name !== "Вся кампания");
  if (!hasBranches) return aggregate("Вся кампания");
  return (["Группа 1", "Группа 2"] as GroupName[]).reduce((sum, group) => {
    const values = aggregate(group);
    return sum.map((value, index) => value + values[index]);
  }, [0, 0, 0, 0]);
}

function splitCounts(total: number, weights: number[]) {
  const roundedTotal = Math.round(total);
  const result = weights.map((weight) => Math.floor(roundedTotal * weight));
  const remainder = roundedTotal - result.reduce((sum, value) => sum + value, 0);
  const order = weights.map((weight, index) => ({
    index, fraction: roundedTotal * weight - result[index],
  })).sort((a, b) => b.fraction - a.fraction);
  for (let index = 0; index < remainder; index += 1) result[order[index % order.length].index] += 1;
  return result;
}

function zoneMetrics(impressions: number, spend: number, clicks: number) {
  return [impressions, spend, clicks, impressions ? clicks / impressions * 100 : 0, clicks ? spend / clicks : 0];
}

function hasKnownSpend(selected: CampaignName[]) {
  return selected.length === 1 && selected[0] === "Вся кампания";
}

function selectedMetrics(selected: CampaignName[], period: Period, openGroups: GroupName[]) {
  const totals = selectionTotals(selected, openGroups);
  const multiplier = period === "По дням" ? 1 : period === "По неделям" ? 7 : 30.56;
  const ctr = totals[1] ? totals[3] / totals[1] * 100 : 0;
  return [
    ["Затраты", hasKnownSpend(selected) ? `${number.format(Math.round(totals[0] * multiplier))} ₽` : "—"],
    ["Показы", number.format(Math.round(totals[1] * multiplier))],
    ["Охват", number.format(Math.round(totals[2] * multiplier))],
    ["Клики", number.format(Math.round(totals[3] * multiplier))],
    ["CTR (среднее)", `${ctr.toFixed(2)} %`],
  ];
}

function tableRow(name: CampaignName, zone: Zone) {
  const item = campaignData[name];
  const [spend, impressions, reach, clicks] = item.metrics;
  const [, , , , , baskets, orders] = item.table;
  const allocate = (value: number) => zone === "Все зоны показа" ? value
    : splitCounts(value, [0.7, 0.3])[zone === "Wildberries" ? 0 : 1];
  const value = (entry: number | null | undefined) =>
    entry == null ? "—" : number.format(allocate(entry));
  const zoneImpressions = allocate(impressions);
  const zoneClicks = allocate(clicks);
  const ctr = zoneImpressions ? zoneClicks / zoneImpressions * 100 : 0;
  return {
    id: name,
    cells: [
      item.label ?? name,
      spend == null ? "—" : `${value(spend)} ₽`,
      value(impressions),
      value(reach),
      value(clicks),
      ctr == null ? "—" : `${ctr.toFixed(2).replace(".", ",")} %`,
      value(baskets),
      value(orders),
    ],
  };
}

function hierarchyOrder(selected: CampaignName[], includeParentGroups = false) {
  const selectedSet = new Set(selected);
  const ordered: CampaignName[] = [];
  const add = (name: CampaignName) => {
    if (selectedSet.has(name)) ordered.push(name);
  };

  add("Вся кампания");
  for (const group of ["Группа 1", "Группа 2"] as GroupName[]) {
    if (includeParentGroups && groupCreatives[group].some((name) => selectedSet.has(name))) {
      ordered.push(group);
    } else {
      add(group);
    }
    for (const creative of groupCreatives[group]) {
      add(creative);
    }
  }

  // Preserve any future entities that are not yet represented in the hierarchy map.
  for (const name of selected) {
    if (!ordered.includes(name)) ordered.push(name);
  }
  return ordered;
}

type MenuProps = {
  items: string[];
  onSelect: (item: string) => void;
};

function Menu({ items, onSelect }: MenuProps) {
  return (
    <div className="menu" role="menu">
      {items.map((item) => (
        <button key={item} role="menuitem" onClick={() => onSelect(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}

function Icon({ src, className = "" }: { src: string; className?: string }) {
  return <img className={`icon ${className}`} src={src} alt="" />;
}

function AppHeader({ onCampaignsClick }: { onCampaignsClick?: () => void }) {
  const [companyOpen, setCompanyOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Кампании");
  return (
    <header className="topbar">
      <div className="brand">
        <Icon src={icons.logo} className="brand-sign" />
        <span className="brand-word">медиа</span>
        <Icon src={icons.chevron} />
      </div>
      <nav className="main-nav" aria-label="Основная навигация">
        {["Кампании", "Статистика", "Мои задания", "Помощь", "Новости"].map((item) => (
          <button
            key={item}
            className={activeNav === item ? "active" : ""}
            onClick={() => {
              setActiveNav(item);
              if (item === "Кампании") onCampaignsClick?.();
            }}
          >
            {item}
            {item === "Статистика" && <span className="badge green">Label</span>}
            {item === "Помощь" && <span className="badge red">22</span>}
            {item === "Новости" && <span className="badge red">3</span>}
          </button>
        ))}
      </nav>
      <div className="account">
        <div className="balance">
          <strong>99 999 999 ₽</strong>
          <span>999 999 B</span>
        </div>
        <button className="round-button" aria-label="Пополнить баланс">
          <Icon src={icons.plus} />
        </button>
        <span className="divider" />
        <div className="company-wrap">
          <button className="company" onClick={() => setCompanyOpen(!companyOpen)}>
            Company name <Icon src={icons.chevron} />
          </button>
          {companyOpen && (
            <Menu
              items={["Company name", "WB Partners", "Личный кабинет"]}
              onSelect={() => setCompanyOpen(false)}
            />
          )}
        </div>
      </div>
    </header>
  );
}

function Sidebar({
  campaignOpen,
  onCampaignExpand,
  open,
  setOpen,
  selected,
  onItemChange,
  onGroupChange,
  onGroupOpen,
  onGroupClose,
}: {
  campaignOpen: boolean;
  onCampaignExpand: () => void;
  open: GroupName[];
  setOpen: React.Dispatch<React.SetStateAction<GroupName[]>>;
  selected: CampaignName[];
  onItemChange: (value: CampaignName) => void;
  onGroupChange: (value: GroupName, visibleChildren: CampaignName[]) => void;
  onGroupOpen: (value: GroupName) => void;
  onGroupClose: (value: GroupName) => void;
}) {
  const visibleItems = [
    "Вся кампания",
    ...(campaignOpen ? (["Группа 1", "Группа 2"] as GroupName[]).flatMap((group) => [
      group,
      ...(open.includes(group) ? groupCreatives[group] : []),
    ]) : []),
  ];
  const rootChecked = visibleItems.every((name) => selected.includes(name));
  const rootPartial = !rootChecked && selected.length > 0;
  return (
    <aside className="sidebar" aria-label="Группы кампании">
      <div className="tree-row">
        <button
          className={`checkbox ${rootChecked ? "checked" : ""} ${rootPartial ? "partial" : ""}`}
          onClick={() => onItemChange("Вся кампания")}
          role="checkbox"
          aria-checked={rootPartial ? "mixed" : rootChecked}
          aria-label="Выбрать Вся кампания"
        >
          {rootChecked && <Icon src={icons.check} />}
          {rootPartial && <span className="partial-mark" />}
        </button>
        <button className="tree-label" onClick={() => onItemChange("Вся кампания")}>Вся кампания</button>
        <button
          className={`tree-chevron ${campaignOpen ? "expanded" : ""}`}
          onClick={onCampaignExpand}
          aria-expanded={campaignOpen}
          aria-controls="campaign-tree-children"
          aria-label="Развернуть Вся кампания"
        >
          <Icon src={icons.groupChevron} />
        </button>
      </div>
      {campaignOpen && <div id="campaign-tree-children" className="pl-[26px]">
      {topLevelItems.filter((name) => name !== "Вся кампания").map((label) => {
        const checked = selected.includes(label);
        const expanded = open.some((group) => group === label);
        const isGroup = label === "Группа 1" || label === "Группа 2";
        const children = isGroup ? groupCreatives[label] : [];
        const visibleChildren = expanded ? children : [];
        const selectedChildren = children.filter((child) => selected.includes(child));
        const partial =
          isGroup && expanded && selectedChildren.length < children.length &&
          (checked || selectedChildren.length > 0);
        return (
          <div key={label} className="tree-group">
            <div className="tree-row">
              <button
                className={`checkbox ${checked ? "checked" : ""} ${partial ? "partial" : ""}`}
                onClick={() => (isGroup ? onGroupChange(label, visibleChildren) : onItemChange(label))}
                aria-pressed={checked}
                aria-label={`Выбрать ${label}`}
              >
                {checked && !partial && <Icon src={icons.check} />}
                {partial && <span className="partial-mark" />}
              </button>
              <button
                className="tree-label"
                onClick={() => (isGroup ? onGroupChange(label, visibleChildren) : onItemChange(label))}
              >
                {label}
              </button>
              {isGroup && (
                <button
                  type="button"
                  className={`tree-chevron ${expanded ? "expanded" : ""}`}
                  onClick={() => {
                    setOpen((current) =>
                      expanded ? current.filter((item) => item !== label) : [...current, label],
                    );
                    if (expanded) {
                      onGroupClose(label);
                    } else {
                      onGroupOpen(label);
                    }
                  }}
                  aria-label={`Развернуть ${label}`}
                >
                  <Icon src={icons.groupChevron} />
                </button>
              )}
            </div>
            {expanded && isGroup && (
              <div className="tree-children">
                {children.map((child) => {
                  const childChecked = selected.includes(child);
                  return (
                    <div className="creative-branch" key={child}>
                      <div className="tree-row child-row">
                        <button
                          className={`checkbox ${childChecked ? "checked" : ""}`}
                          onClick={() => onItemChange(child)}
                          aria-pressed={childChecked}
                          aria-label={`Выбрать ${child}`}
                        >
                          {childChecked && <Icon src={icons.check} />}
                        </button>
                        <button
                          className="tree-label"
                          onClick={() => onItemChange(child)}
                        >
                          {child}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
      </div>}
    </aside>
  );
}

function toggleConceptObject(current: CampaignName[], name: CampaignName): CampaignName[] {
  if (name === "Вся кампания") return ["Вся кампания"];
  if (current.includes(name)) return current.filter((item) => item !== name);
  const children = groupCreatives[name as GroupName] ?? [];
  const parent = (Object.keys(groupCreatives) as GroupName[]).find((group) =>
    groupCreatives[group].includes(name));
  return [...current.filter((item) =>
    item !== "Вся кампания" && item !== parent && !children.includes(item)), name];
}

function ConceptSidebar({ selected, onSelect, grouped = false }: {
  selected: CampaignName[];
  onSelect: (names: CampaignName[]) => void;
  grouped?: boolean;
}) {
  const [expanded, setExpanded] = useState<GroupName[]>([]);
  const selectObject = (name: CampaignName) => onSelect(toggleConceptObject(selected, name));
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c45fd]";
  const choice = (name: CampaignName) => (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected.includes(name)}
      aria-label={`Выбрать ${name}`}
      onClick={() => selectObject(name)}
      className={`relative flex min-h-9 min-w-0 flex-1 items-center gap-[6px] rounded-[6px] px-2 py-2 text-left before:absolute before:-inset-y-1 before:inset-x-0 ${focus}`}
    >
      <span
        aria-hidden="true"
        className={`grid size-5 shrink-0 place-items-center rounded-[6px] border-[2.5px] ${selected.includes(name) ? "border-[#9c45fd] bg-[#9c45fd]" : "border-[#f0f0f2] bg-transparent"}`}
      >
        {selected.includes(name) && <img src={asset("757fc")} alt="" width={10} height={10} />}
      </span>
      <span className="min-w-0 truncate">{name}</span>
    </button>
  );
  return (
    <aside
      className="flex min-w-0 flex-col gap-3 pt-1 pb-6 text-[14px] font-medium leading-4 tracking-[0.3px] text-black"
      style={{ fontFamily: '"Google Sans Variable:Regular", sans-serif', fontVariationSettings: '"GRAD" 0, "opsz" 18' }}
      aria-label={`Объекты кампании — Концепт ${grouped ? "3" : "2"}`}
    >
      <div className="flex rounded-[10px] border border-[#f0f0f2] bg-white">
        {choice("Вся кампания")}
      </div>
      <div
        className={grouped ? "rounded-[10px] border border-[#f0f0f2] bg-white" : "flex flex-col gap-3"}
        data-concept-group-container={grouped ? "shared" : "separate"}
      >
        {(Object.keys(groupCreatives) as GroupName[]).map((group, groupIndex) => {
          const children = groupCreatives[group];
          const isOpen = expanded.includes(group);
          return (
            <div key={group} className={grouped ? "first:rounded-t-[10px] last:rounded-b-[10px]" : "rounded-[10px] border border-[#f0f0f2] bg-white"}>
              <div className={`flex items-center ${grouped ? `${groupIndex === 0 ? "rounded-t-[10px]" : ""} ${groupIndex === Object.keys(groupCreatives).length - 1 && !isOpen ? "rounded-b-[10px]" : ""}` : `rounded-t-[10px] ${!isOpen ? "rounded-b-[10px]" : ""}`} ${selected.includes(group) ? "bg-[#f6f6f8]" : "bg-white"}`}>
                {choice(group)}
                <button
                  aria-label={`${isOpen ? "Скрыть" : "Показать"} креативы: ${group}`}
                  aria-expanded={isOpen}
                  aria-controls={`concept-${group.replace(" ", "-")}`}
                  onClick={() => setExpanded((current) => current.includes(group) ? current.filter((name) => name !== group) : [...current, group])}
                  className={`relative z-10 grid h-9 w-11 min-w-11 shrink-0 basis-11 place-items-center rounded-lg before:absolute before:-inset-y-1 before:inset-x-0 hover:bg-[#f0f0f2] ${focus}`}
                >
                  <img
                    src={asset(isOpen ? "870db" : grouped ? groupIndex === 0 ? "fa894" : "257a7" : "94370")}
                    width={16}
                    height={16}
                    alt=""
                    aria-hidden="true"
                    className="block shrink-0"
                  />
                </button>
              </div>
              {isOpen && (
                <div id={`concept-${group.replace(" ", "-")}`} className="rounded-b-[10px] bg-white">
                  {children.map((name) => (
                    <div key={name} className={`flex rounded-[6px] ${selected.includes(name) ? "bg-[#f6f6f8]" : "hover:bg-[#f6f6f8]"}`}>
                      {choice(name)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}

type DetailLevel = "campaign" | "groups" | "creatives";

const detailSelections: Record<DetailLevel, CampaignName[]> = {
  campaign: ["Вся кампания"],
  groups: Object.keys(groupCreatives) as GroupName[],
  creatives: Object.values(groupCreatives).flat(),
};

function DetailSidebar({
  value,
  onChange,
  selectedGroups,
  onSelectedGroupsChange,
  selectedCreatives,
  onSelectedCreativesChange,
}: {
  value: DetailLevel;
  onChange: (value: DetailLevel) => void;
  selectedGroups: GroupName[];
  onSelectedGroupsChange: (groups: GroupName[]) => void;
  selectedCreatives: CampaignName[];
  onSelectedCreativesChange: (creatives: CampaignName[]) => void;
}) {
  const groups = Object.keys(groupCreatives) as GroupName[];
  const allCreatives = Object.values(groupCreatives).flat();
  const [expandedCreativeGroups, setExpandedCreativeGroups] = useState<GroupName[]>(groups);
  const options: { value: DetailLevel; label: string }[] = [
    { value: "campaign", label: "Вся кампания" },
    { value: "groups", label: "По группам" },
    { value: "creatives", label: "По креативам" },
  ];
  return (
    <aside
      className="flex min-w-0 flex-col bg-white text-black"
      style={{ fontFamily: '"Google Sans Variable:Regular", sans-serif', fontVariationSettings: '"GRAD" 0, "opsz" 18' }}
      aria-label="Объекты кампании — Концепт 4"
    >
      <div className={value !== "campaign" ? "border-b border-[#f0f0f2] pb-2" : "pb-2"}>
        <div role="radiogroup" aria-label="Детализация данных" className="flex flex-col gap-0.5">
          {options.map((option) => {
            const checked = value === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() => onChange(option.value)}
                className="flex min-h-9 items-center gap-1.5 rounded-[10px] p-2 text-left text-[14px] leading-4 tracking-[0.3px] hover:bg-[#f6f6f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c45fd]"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-5 shrink-0 place-items-center overflow-hidden rounded-full border-2 ${checked ? "border-[#9c45fd] bg-[#9c45fd]" : "border-[#f0f0f2] bg-transparent"}`}
                >
                  {checked && <img src={asset("6a0a8")} alt="" width={10} height={10} />}
                </span>
                <span className={checked ? "font-medium" : "font-normal"}>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      {value === "groups" && (
        <div className="flex flex-col gap-0.5 pt-1">
          <div className="flex min-h-6 items-center gap-0.5">
            {selectedGroups.length < groups.length && (
              <button
                type="button"
                onClick={() => onSelectedGroupsChange(groups)}
                className="min-h-6 rounded px-2 text-[11.2px] font-medium leading-[14px] tracking-[0.2px] hover:bg-[#f6f6f8] focus-visible:outline-2 focus-visible:outline-[#9c45fd]"
              >
                Выбрать все
              </button>
            )}
            {selectedGroups.length > 0 && (
              <button
                type="button"
                onClick={() => onSelectedGroupsChange([])}
                className="min-h-6 rounded px-2 text-[11.2px] font-medium leading-[14px] tracking-[0.2px] text-[#ef4444] hover:bg-[#fff1f1] focus-visible:outline-2 focus-visible:outline-[#9c45fd]"
              >
                Сбросить
              </button>
            )}
          </div>
          {groups.map((group) => {
            const checked = selectedGroups.includes(group);
            return (
              <button
                key={group}
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onSelectedGroupsChange(checked
                  ? selectedGroups.filter((name) => name !== group)
                  : [...selectedGroups, group])}
                className="flex min-h-9 items-center gap-1.5 rounded-[10px] p-2 text-left text-[14px] font-medium leading-4 tracking-[0.3px] hover:bg-[#f6f6f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c45fd]"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-5 shrink-0 place-items-center rounded-[6px] border-[2.5px] ${checked ? "border-[#9c45fd] bg-[#9c45fd]" : "border-[#f0f0f2] bg-transparent"}`}
                >
                  {checked && <img src={asset("acc9c")} alt="" width={10} height={10} />}
                </span>
                {group}
              </button>
            );
          })}
        </div>
      )}
      {value === "creatives" && (
        <div className="flex flex-col gap-0.5 pt-1">
          <div className="flex min-h-6 items-center gap-0.5">
            {selectedCreatives.length < allCreatives.length && (
              <button
                type="button"
                onClick={() => onSelectedCreativesChange(allCreatives)}
                className="min-h-6 rounded px-2 text-[11.2px] font-medium leading-[14px] tracking-[0.2px] hover:bg-[#f6f6f8] focus-visible:outline-2 focus-visible:outline-[#9c45fd]"
              >
                Выбрать все
              </button>
            )}
            {selectedCreatives.length > 0 && (
              <button
                type="button"
                onClick={() => onSelectedCreativesChange([])}
                className="min-h-6 rounded px-2 text-[11.2px] font-medium leading-[14px] tracking-[0.2px] text-[#ef4444] hover:bg-[#fff1f1] focus-visible:outline-2 focus-visible:outline-[#9c45fd]"
              >
                Сбросить
              </button>
            )}
          </div>
          {groups.map((group, groupIndex) => {
            const children = groupCreatives[group];
            const checkedChildren = children.filter((name) => selectedCreatives.includes(name));
            const groupChecked = checkedChildren.length === children.length;
            const groupIntermediate = checkedChildren.length > 0 && !groupChecked;
            const isOpen = expandedCreativeGroups.includes(group);
            return (
              <div key={group}>
                <div className="flex min-h-9 items-center">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={groupChecked ? "true" : checkedChildren.length ? "mixed" : "false"}
                    onClick={() => onSelectedCreativesChange(groupChecked
                      ? selectedCreatives.filter((name) => !children.includes(name))
                      : [...new Set([...selectedCreatives, ...children])])}
                    className="flex min-h-9 min-w-0 flex-1 items-center gap-1.5 rounded-[10px] p-2 text-left text-[14px] font-medium leading-4 tracking-[0.3px] hover:bg-[#f6f6f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c45fd]"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid size-5 shrink-0 place-items-center rounded-[6px] border-[2.5px] ${checkedChildren.length ? "border-[#9c45fd] bg-[#9c45fd]" : "border-[#f0f0f2] bg-transparent"}`}
                    >
                      {groupChecked && <img src={asset("acc9c")} alt="" width={10} height={10} />}
                      {groupIntermediate && <span className="partial-mark" />}
                    </span>
                    <span className="truncate">{group}</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`${isOpen ? "Скрыть" : "Показать"} креативы: ${group}`}
                    aria-expanded={isOpen}
                    onClick={() => setExpandedCreativeGroups((current) => current.includes(group)
                      ? current.filter((name) => name !== group)
                      : [...current, group])}
                    className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-[#f6f6f8] focus-visible:outline-2 focus-visible:outline-[#9c45fd]"
                  >
                    <img
                      src={asset(groupIndex === 0 ? "a5adb" : "bc9e1")}
                      alt=""
                      width={16}
                      height={16}
                      className={`block transition-transform ${isOpen ? "" : "-rotate-90"}`}
                    />
                  </button>
                </div>
                {isOpen && (
                  <div>
                    {children.map((creative) => {
                      const checked = selectedCreatives.includes(creative);
                      return (
                        <button
                          key={creative}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => onSelectedCreativesChange(checked
                            ? selectedCreatives.filter((name) => name !== creative)
                            : [...selectedCreatives, creative])}
                          className="flex min-h-9 w-full items-center gap-1.5 rounded-[10px] py-2 pr-2 pl-[34px] text-left text-[14px] font-medium leading-4 tracking-[0.3px] hover:bg-[#f6f6f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c45fd]"
                        >
                          <span
                            aria-hidden="true"
                            className={`grid size-5 shrink-0 place-items-center rounded-[6px] border-[2.5px] ${checked ? "border-[#9c45fd] bg-[#9c45fd]" : "border-[#f0f0f2] bg-transparent"}`}
                          >
                            {checked && <img src={asset("acc9c")} alt="" width={10} height={10} />}
                          </span>
                          <span className="truncate">{creative}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}

function MetricCard({ name, value, selected, disabled = false, onSelect }: {
  name: string;
  value: string;
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      className={`metric ${selected ? "selected" : ""} focus-visible:outline-2 focus-visible:outline-[#9c45fd]`}
      onClick={onSelect}
      aria-pressed={selected}
      disabled={disabled}
    >
      <span>{name}</span>
      <strong>{value}</strong>
      <small>▲ 0.6%</small>
    </button>
  );
}

function smoothPath(values: readonly number[], maximum = 14000) {
  const points = values.map((value, index) => ({
    x: (963 / (values.length - 1)) * index,
    y: 144 - Math.min(140, (value / maximum) * 140),
  }));
  return points.reduce((path, point, index) => {
    if (index === 0) return `M${point.x} ${point.y}`;
    const previous = points[index - 1];
    const control = (previous.x + point.x) / 2;
    return `${path} C${control} ${previous.y}, ${control} ${point.y}, ${point.x} ${point.y}`;
  }, "");
}

function metricChartSeries(selected: CampaignName[], metric: string) {
  const metricIndex = metric === "Показы" ? 1 : metric === "Охват" ? 2 : metric === "Клики" ? 3 : metric === "CTR (среднее)" ? 4 : 0;
  const current = selected.map((name) => {
    const data = campaignData[name];
    const shapeTotal = data.chart.reduce((sum, value) => sum + value, 0);
    const values = data.chart.map((value) => {
      const amount = data.metrics[metricIndex] * value / shapeTotal * (metricIndex === 4 ? data.chart.length : 1);
      return metricIndex === 4 ? Number(amount.toFixed(2)) : Math.round(amount);
    });
    return { name, label: data.label ?? name, color: seriesColor(name), values, previous: false };
  });
  if (current.length !== 1) return current;
  const previous = {
    ...current[0],
    name: `${current[0].name}-previous`,
    label: `${current[0].label} — прошлый период`,
    color: "#757382",
    previous: true,
    // Local demo history; both the line and tooltip consume these same values.
    values: current[0].values.map((value, index) => {
      const amount = value * [0.91, 1.04, 0.96, 1.12, 0.87, 0.94, 1.06][index];
      return metricIndex === 4 ? Number(amount.toFixed(2)) : Math.round(amount);
    }),
  };
  return [...current, previous];
}

function groupedChartSeries(series: ReturnType<typeof metricChartSeries>) {
  const sections: { heading: string | null; items: typeof series }[] = [];
  const campaign = series.filter((item) =>
    (item.previous ? item.name.slice(0, -"-previous".length) : item.name) === "Вся кампания");
  if (campaign.length) sections.push({ heading: null, items: campaign });
  for (const group of Object.keys(groupCreatives) as GroupName[]) {
    const items = series.filter((item) => {
      const name = item.previous ? item.name.slice(0, -"-previous".length) : item.name;
      return name === group || groupCreatives[group].includes(name);
    });
    if (items.length) sections.push({ heading: group, items });
  }
  return sections;
}

function Chart({ period, selected, metric }: { period: Period; selected: CampaignName[]; metric: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const series = metricChartSeries(selected, metric);
  const tooltipGroups = groupedChartSeries(series);
  const largest = Math.max(1, ...series.flatMap((item) => item.values));
  const step = 10 ** Math.floor(Math.log10(largest));
  const maximum = Math.ceil(largest / step) * step;
  const formatValue = (value: number) =>
    `${number.format(value)}${metric === "CTR (среднее)" ? " %" : metric === "Затраты" ? " ₽" : ""}`;
  const labels =
    period === "По дням"
      ? ["16 февр.", "17 февр.", "18 февр.", "19 февр.", "20 февр.", "21 февр.", "22 февр."]
      : period === "По неделям"
        ? ["1 нед.", "2 нед.", "3 нед.", "4 нед.", "5 нед.", "6 нед.", "7 нед."]
        : ["авг.", "сент.", "окт.", "нояб.", "дек.", "янв.", "февр."];
  return (
    <div className="chart">
      <div className="y-labels">
        {[1, 0.75, 0.5, 0.25, 0].map((fraction) => formatValue(Number((maximum * fraction).toFixed(2)))).map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <div className="chart-plot">
        <div className="grid-lines" />
        <div className="chart-series">
        {series.map((item) => (
            <svg
              key={item.name}
              className="chart-line chart-line-dynamic"
              style={{ stroke: item.color }}
              viewBox="0 0 963 150"
              preserveAspectRatio="none"
              aria-label={`График ${metric}: ${item.label}`}
            >
              <path d={smoothPath(item.values, maximum)} strokeDasharray={item.previous ? "7 5" : undefined} vectorEffect="non-scaling-stroke" />
            </svg>
        ))}
        </div>
        {selected.length === 0 && <div className="chart-empty">Выберите данные в меню слева</div>}
        <div className="chart-points">
          {labels.map((label, index) => (
            <button
              key={label}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(index)}
              onBlur={() => setHovered(null)}
              aria-label={`${label}: ${tooltipGroups
                .map((group) => `${group.heading ? `${group.heading}: ` : ""}${group.items.map((item) => `${item.label} — ${formatValue(item.values[index])}`).join(", ")}`)
                .join(", ")}`}
            >
              {hovered === index && selected.length > 0 && (
                <span className="chart-tooltip" role="tooltip" style={{ whiteSpace: "normal", width: "max-content", maxWidth: "min(360px, 80vw)", textAlign: "left" }}>
                  {tooltipGroups.map((group, groupIndex) => (
                    <span key={group.heading ?? "campaign"} style={{
                      display: "block",
                      marginTop: groupIndex ? 10 : 0,
                      paddingTop: groupIndex ? 8 : 0,
                      borderTop: groupIndex ? "1px solid #514a59" : undefined,
                    }}>
                      {group.heading && (
                        <strong style={{ display: "block", marginBottom: 6, fontSize: 14, fontWeight: 600 }}>
                          {group.heading}
                        </strong>
                      )}
                      {group.items.map((item) => (
                        <span key={item.name} style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16, marginTop: 4 }}>
                          <span style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                            <i style={{ backgroundColor: item.color, flexShrink: 0 }} />
                            {item.label}
                          </span>
                          <span style={{ display: "block", flexShrink: 0, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>
                            {formatValue(item.values[index])}
                          </span>
                        </span>
                      ))}
                    </span>
                  ))}
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="x-labels">
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function legendObjectLabel(name: CampaignName) {
  const label = campaignData[name].label ?? name;
  const parent = (Object.keys(groupCreatives) as GroupName[]).find((group) =>
    groupCreatives[group].includes(name));
  return parent ? `${parent} · ${label}` : label;
}

function MetricsPanel({ selected, openGroups }: {
  selected: CampaignName[];
  openGroups: GroupName[];
}) {
  const period: Period = "По дням";
  const [activeMetric, setActiveMetric] = useState("Затраты");
  const spendKnown = hasKnownSpend(selected);
  const displayedMetric = !spendKnown && activeMetric === "Затраты" ? "Показы" : activeMetric;
  return (
    <section className="metrics-panel">
      <div className="section-heading">
        <h2>Динамика</h2>
      </div>
      <div className="graph-card">
        <div className="metrics-grid">
          {selectedMetrics(selected, period, openGroups).map(([name, value]) => (
            <div key={name}>
              <MetricCard
                name={name}
                value={value}
                selected={displayedMetric === name}
                disabled={!spendKnown && name === "Затраты"}
                onSelect={() => setActiveMetric(name)}
              />
            </div>
          ))}
        </div>
        <Chart period={period} selected={selected} metric={displayedMetric} />
        <div className="legend" style={{ flexWrap: "wrap" }}>
          {selected.map((name) => (
            <span key={name}>
              <i style={{ backgroundColor: seriesColor(name) }} />
              {legendObjectLabel(name)}
            </span>
          ))}
          {selected.length === 1 && (
            <span>
              <i style={{ backgroundColor: "#757382" }} />
              {legendObjectLabel(selected[0])} — прошлый период (пунктир)
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

const funnelStages = [
  { label: "Показы", current: 29231, previous: 29003, width: 100, previousWidth: 98, trend: "0.6%" },
  { label: "Клики", current: 83, previous: 78, width: 38.5, previousWidth: 50, trend: "12.1%" },
  { label: "Корзины", current: 33, previous: 33, width: 25, previousWidth: 12, trend: "0.0%" },
  { label: "Заказы", current: 19, previous: 14, width: 9.25, previousWidth: 12.5, trend: "18.8%" },
];

const funnelConversions = [
  { label: "Конверсия в клики:", value: "7.0%", change: "7.3 п. п.", positive: false },
  { label: "Конверсия в корзину:", value: "11.1%", change: "2.1 п. п.", positive: true },
  { label: "Конверсия в заказ:", value: "9.1%", change: "3.9 п. п.", positive: false },
];

function FunnelTrend({ positive = true }: { positive?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-[14px] shrink-0"
      style={{
        backgroundColor: positive ? "#22c55e" : "#ef4444",
        mask: `url("${asset(positive ? "50272" : "1ba8a")}") center / contain no-repeat`,
      }}
    />
  );
}

function FunnelPanel({ selected, date, compare, openGroups }: {
  selected: CampaignName[];
  date: string;
  compare: boolean;
  openGroups: GroupName[];
}) {
  const [activeStage, setActiveStage] = useState<string | null>(null);
  // Expanded branches are filters: only their selected leaves contribute.
  // Normalize sibling weights because the imported demo aggregates differ from their children.
  const stageWeight = (name: CampaignName, stage: number) => {
    const data = campaignData[name];
    return Math.max(0, stage === 0 ? data.metrics[1]
      : stage === 1 ? data.metrics[3]
      : data.table[stage === 2 ? 5 : 6] ?? data.metrics[3]);
  };
  const childrenOf = (name: CampaignName): CampaignName[] =>
    name === "Вся кампания" ? ["Группа 1", "Группа 2"]
      : groupCreatives[name as GroupName] ?? [];
  const isExpanded = (name: CampaignName) =>
    openGroups.some((group) => group === name);
  const coverage = (name: CampaignName, stage: number): number => {
    if (!isExpanded(name)) return selected.includes(name) ? 1 : 0;
    const children = childrenOf(name);
    const total = children.reduce((sum, child) => sum + stageWeight(child, stage), 0);
    return children.reduce(
      (sum, child) => sum + coverage(child, stage) *
        (total ? stageWeight(child, stage) / total : 1 / children.length),
      0,
    );
  };
  const hasBranchFilter = openGroups.length > 0 || selected.some((name) => name !== "Вся кампания");
  const stageCoverage = (stage: number) => {
    if (!hasBranchFilter) return selected.includes("Вся кампания") ? 1 : 0;
    const groups: GroupName[] = ["Группа 1", "Группа 2"];
    const total = groups.reduce((sum, group) => sum + stageWeight(group, stage), 0);
    return groups.reduce(
      (sum, group) => sum + coverage(group, stage) * stageWeight(group, stage) / total,
      0,
    );
  };
  const dateWeight = date === "09.02.2026 – 15.02.2026" ? 0.88 : date === "Этот месяц" ? 3.6 : 1;
  const rows = funnelStages.map((stage, index) => ({
    ...stage,
    current: Math.round(stage.current * stageCoverage(index) * dateWeight),
    previous: Math.round(stage.previous * stageCoverage(index) * dateWeight),
  }));
  const factor = rows.some((row) => row.current > 0) ? 1 : 0;
  const rate = (numerator: number, denominator: number) =>
    denominator > 0 ? numerator / denominator * 100 : 0;
  const conversions = funnelConversions.map((conversion, index) => {
    const current = rate(rows[index + 1].current, rows[index].current);
    const previous = rate(rows[index + 1].previous, rows[index].previous);
    return {
      ...conversion,
      value: `${current.toFixed(1)}%`,
      change: `${Math.abs(current - previous).toFixed(1)} п. п.`,
      positive: current >= previous,
    };
  });
  const currentMax = Math.max(1, rows[0].current);
  const previousMax = Math.max(1, rows[0].previous);

  const exportFunnel = () => {
    const csv = "\uFEFF" + [
      ["Этап", date, "Прошлый период"].join(";"),
      ...rows.map((stage) => [stage.label, stage.current, stage.previous].join(";")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "funnel-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-labelledby="funnel-title" className="rounded-[14px] bg-[#f6f6f8] p-1">
      <div className="flex min-h-[68px] items-center justify-between gap-4 p-4">
        <h2 id="funnel-title" style={{ fontSize: 22.4, lineHeight: "28px", fontWeight: 554, fontVariationSettings: '"GRAD" 0' }}>
          Воронка
        </h2>
        <button
          className="control-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c45fd]"
          onClick={exportFunnel}
        >
          <Icon src={asset("47169")} /> Экспорт
        </button>
      </div>
      <div className="rounded-t-[20px] rounded-b-[12px] bg-white px-4 py-3">
        {rows.map((stage, index) => {
          const conversion = conversions[index];
          const trend = rate(stage.current - stage.previous, stage.previous);
          return (
            <div key={stage.label} className="relative">
              <button
                className={`grid min-h-[124px] w-full grid-cols-[90px_minmax(0,400px)_minmax(100px,1fr)] items-center gap-3 border-0 bg-transparent py-8 text-left focus-visible:outline-2 focus-visible:outline-[#9c45fd] sm:grid-cols-[140px_minmax(0,400px)_minmax(140px,1fr)] sm:gap-6 ${index === 0 ? "pt-0" : ""} ${index === 3 ? "pb-2" : "border-b border-solid border-[#f0f0f2]"} ${activeStage === stage.label ? "rounded-lg bg-[#faf6ff]" : ""}`}
                onClick={() => setActiveStage((current) => current === stage.label ? null : stage.label)}
                aria-pressed={activeStage === stage.label}
                aria-label={`${stage.label}: ${number.format(stage.current)}, прошлый период: ${number.format(stage.previous)}`}
                style={{ fontVariationSettings: '"GRAD" 0' }}
              >
                <span className="text-[16.8px] leading-6" style={{ fontWeight: 436 }}>{stage.label}</span>
                <span className="flex min-w-0 flex-col gap-1" aria-hidden="true">
                  <span className="block h-[21px] rounded-[4px] bg-[#9c45fd]" style={{ width: stage.current ? `${Math.min(100, Math.sqrt(stage.current / currentMax) * 100)}%` : 0 }} />
                  <span className="block h-[21px] rounded-[4px] bg-[#ead1ff]" style={{ width: stage.previous ? `${Math.min(100, Math.sqrt(stage.previous / previousMax) * 98)}%` : 0 }} />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span style={{ fontSize: index < 2 ? 22.4 : 16.8, lineHeight: "28px", fontWeight: 554 }}>
                      {number.format(stage.current)}
                    </span>
                    <span className={`flex items-center gap-1 text-[11.2px] ${index === 2 ? "text-[#767386]" : "text-[#22c55e]"}`}>
                      {index !== 2 && (index === 3
                        ? <img src={asset("f67fa")} alt="" className="size-3" />
                        : <FunnelTrend />)}
                      {Math.abs(trend).toFixed(1)}%
                    </span>
                  </span>
                  <span className="text-[#757382]" style={{ fontSize: index < 2 ? 22.4 : 16.8, lineHeight: "28px", fontWeight: index < 2 ? 554 : 436 }}>
                    {number.format(stage.previous)}
                  </span>
                </span>
              </button>
              {conversion && (
                <div className="relative z-[1] -my-[14px] ml-[102px] flex min-h-7 w-fit max-w-[calc(100%-102px)] flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-[#f0f0f2] px-2.5 py-1 text-[14px] leading-5 sm:ml-[164px] sm:max-w-[calc(100%-164px)]">
                  <span>{conversion.label}</span>
                  <span>{factor ? conversion.value : "0.0%"}</span>
                  <span className={`flex items-center text-[11.2px] ${conversion.positive ? "text-[#22c55e]" : "text-[#ef4444]"}`}>
                    <FunnelTrend positive={conversion.positive} /> {factor ? conversion.change : "0.0 п. п."}
                  </span>
                </div>
              )}
            </div>
          );
        })}
        {selected.length === 0 && (
          <p role="status" className="py-3 text-center text-[14px] text-[#63616c]">Выберите данные в меню слева</p>
        )}
        <div className="flex flex-wrap gap-x-6 gap-y-2 py-3 text-[14px] leading-5 text-[#757382]">
          <span className="flex items-center gap-2"><i className="size-2 rounded-full bg-[#9c45fd]" />{date}</span>
          <span className="flex items-center gap-2"><i className="size-2 rounded-full bg-[#ec4899]" />Прошлый период (08.04.25–15.04.25)</span>
        </div>
        {compare && <p className="text-[14px] text-[#63616c]">Сравнение периодов включено</p>}
      </div>
    </section>
  );
}

type ZoneBreakdownRow = {
  name: string;
  values: number[];
  children?: ZoneBreakdownRow[];
};

function buildZoneBreakdown(
  selected: CampaignName[],
  openGroups: GroupName[],
) : ZoneBreakdownRow[] {
  const [spend, impressions, , clicks] = selectionTotals(selected, openGroups);
  const zoneTotals = [impressions, spend, clicks].map((total) => splitCounts(total, [0.7, 0.3]));
  const definitions = [
    { name: "Wildberries", children: ["Поиск", "Рекомендации", "Корзина"], weights: [0.5, 0.3, 0.2] },
    { name: "Рекламная сеть", children: ["РивГош", "ЕАптека", "FUN&SUN"], weights: [0.4, 0.35, 0.25] },
  ];
  return definitions.map((zone, index) => {
    const values = zoneTotals.map((totals) => totals[index]);
    const childValues = values.map((total) => splitCounts(total, zone.weights));
    return {
      name: zone.name,
      values: zoneMetrics(values[0], values[1], values[2]),
      children: zone.children.map((name, childIndex) => ({
        name,
        values: zoneMetrics(childValues[0][childIndex], childValues[1][childIndex], childValues[2][childIndex]),
      })),
    };
  });
}

function ZoneBreakdownPanel({ selected, date, openGroups }: {
  selected: CampaignName[];
  date: string;
  openGroups: GroupName[];
}) {
  const [expanded, setExpanded] = useState(["Wildberries", "Рекламная сеть"]);
  const [sorting, setSorting] = useState<{ column: number; direction: 1 | -1 } | null>(null);
  const headers = ["Название", "Показы", "Расход", "Клики", "CTR", "CPC"];
  const breakdown = buildZoneBreakdown(selected, openGroups);
  const totalCounts = breakdown.reduce(
    (sum, row) => sum.map((value, index) => value + row.values[index]),
    [0, 0, 0],
  );
  const totalRow: ZoneBreakdownRow = {
    name: "Итого",
    values: zoneMetrics(totalCounts[0], totalCounts[1], totalCounts[2]),
  };
  const sortRows = (rows: ZoneBreakdownRow[]) => !sorting ? rows : [...rows].sort((a, b) =>
    sorting.direction * (sorting.column === 0
      ? a.name.localeCompare(b.name, "ru")
      : a.values[sorting.column - 1] - b.values[sorting.column - 1]));
  const rows = sortRows(breakdown).flatMap((row) => [
    { ...row, nested: false },
    ...(expanded.includes(row.name)
      ? sortRows(row.children ?? []).map((child) => ({ ...child, nested: true })) : []),
  ]);
  const decimal = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const spendKnown = hasKnownSpend(selected);
  const cells = (row: ZoneBreakdownRow) => [
    row.name,
    number.format(row.values[0]),
    spendKnown ? `${number.format(row.values[1])} ₽` : "—",
    number.format(row.values[2]),
    `${decimal.format(row.values[3])} %`,
    `${decimal.format(row.values[4])} ₽`,
  ];
  const exportRows = () => {
    const csv = "\uFEFF" + [headers.join(";"), cells(totalRow).join(";"), ...rows.map((row) => cells(row).join(";"))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `display-zones-${date.replace(/[^0-9а-яА-Яa-zA-Z]+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <section className="rounded-[14px] bg-[#f6f6f8] p-1" aria-labelledby="zone-breakdown-heading">
      <div className="flex min-h-[68px] items-center justify-between gap-4 p-4">
        <h2 id="zone-breakdown-heading" style={{ fontSize: 22.4, fontWeight: 554, lineHeight: "28px", fontVariationSettings: '"GRAD" 0' }}>Зоны показов</h2>
        <button onClick={exportRows} className="control-button focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c45fd]">
          <Icon src={asset("cffe4")} />Экспорт
        </button>
      </div>
      <div className="overflow-x-auto rounded-[12px] bg-white">
        <table className="w-full" style={{ minWidth: 760, fontSize: 14, fontWeight: 436, fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
          <colgroup><col style={{ width: "24%" }} /><col /><col /><col /><col style={{ width: "10%" }} /><col style={{ width: "10%" }} /></colgroup>
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={header} style={{ width: index === 0 ? "24%" : undefined, height: 36, padding: "0 12px", fontWeight: 500 }}
                  aria-sort={sorting?.column === index ? sorting.direction === 1 ? "ascending" : "descending" : "none"}>
                  <button
                    className={`inline-flex min-h-11 items-center gap-1 rounded focus-visible:outline-2 focus-visible:outline-[#9c45fd] ${index === 0 ? "" : "justify-end"}`}
                    aria-label={`Сортировать: ${header}`}
                    onClick={() => setSorting((current) => ({ column: index, direction: current?.column === index && current.direction === 1 ? -1 : 1 }))}
                  >
                    {header}<Icon src={asset("f1933")} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-[#f6f6f8]" style={{ border: 0, fontWeight: 554 }}>
              {cells(totalRow).map((cell, index) => (
                <td key={index} style={{ height: 36, padding: "6px 12px", width: index === 0 ? "24%" : undefined, lineHeight: "24px" }}>
                  {cell}
                </td>
              ))}
            </tr>
            {rows.map((row) => (
              <tr key={row.name} style={{ border: 0 }}>
                {cells(row).map((cell, index) => (
                  <td key={index} style={{ height: 36, padding: index === 0 && row.nested ? "6px 12px 6px 52px" : "6px 12px", width: index === 0 ? "24%" : undefined, lineHeight: "24px" }}>
                    {index === 0 && row.children ? (
                      <button
                        className="relative flex w-full items-center gap-1 rounded text-left before:absolute before:-inset-y-1 before:inset-x-0 focus-visible:outline-2 focus-visible:outline-[#9c45fd]"
                        aria-label={`${expanded.includes(row.name) ? "Свернуть" : "Развернуть"} ${row.name}`}
                        aria-expanded={expanded.includes(row.name)}
                        onClick={() => setExpanded((current) => current.includes(row.name) ? current.filter((name) => name !== row.name) : [...current, row.name])}
                      >
                        <span aria-hidden="true" className="block size-4 shrink-0 bg-black"
                          style={{ mask: `url("${asset("eeaa3")}") center / contain no-repeat`, transform: expanded.includes(row.name) ? undefined : "rotate(-90deg)" }} />
                        {cell}
                      </button>
                    ) : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!breakdown.some((row) => row.values[0] > 0) && <p role="status" className="p-4 text-center text-[14px] text-[#63616c]">Выберите данные в меню слева</p>}
      </div>
    </section>
  );
}

const fullMetricsColumns = [
  { label: "Название", width: 380 },
  { label: "Расход", width: 120 },
  { label: "Показы", width: 120 },
  { label: "Охват", width: 120 },
  { label: "Клики", width: 110 },
  { label: "CTR", width: 110 },
  { label: "CPC", width: 110 },
  { label: "Корзины Post-click", width: 180 },
  { label: "Заказы Post-click", width: 180 },
  { label: "Корзины Post-view", width: 180 },
  { label: "Заказы Post-view", width: 180 },
  { label: "ДРР", width: 110 },
  { label: "Video started", width: 160 },
  { label: "Проигрывание 25% ролика", width: 230 },
  { label: "Проигрывание 50% ролика", width: 230 },
  { label: "Проигрывание 75% ролика", width: 230 },
  { label: "Video completed", width: 170 },
  { label: "Video paused", width: 150 },
  { label: "Video resumed", width: 160 },
  { label: "ERID", width: 160 },
];

function fullMetricsCells(
  label: string,
  metrics: readonly number[],
  baskets: number,
  orders: number,
  spendKnown: boolean,
) {
  const [spend, impressions, reach, clicks] = metrics;
  const share = impressions / campaignData["Вся кампания"].metrics[1];
  const decimal = new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const count = (value: number) => number.format(Math.round(value * share));
  // Additional attribution and video fields are local demo data, scaled to this object.
  const postViewBaskets = Math.round(18 * share);
  const postViewOrders = Math.round(4 * share);
  const attributedRevenue = 174625 * share;
  return [
    label,
    spendKnown ? `${number.format(spend)} ₽` : "—",
    number.format(impressions),
    number.format(reach),
    number.format(clicks),
    impressions ? `${decimal.format(clicks / impressions * 100)} %` : "—",
    clicks ? `${decimal.format(spend / clicks)} ₽` : "—",
    number.format(baskets),
    number.format(orders),
    number.format(postViewBaskets),
    number.format(postViewOrders),
    attributedRevenue ? `${decimal.format(spend / attributedRevenue * 100)} %` : "—",
    ...[21600, 16200, 12400, 9800, 8200, 1440, 1020].map(count),
    "—",
  ];
}

function fullMetricsRow(name: CampaignName) {
  const item = campaignData[name];
  return {
    id: name,
    cells: fullMetricsCells(
      item.label ?? name,
      item.metrics,
      Number(item.table[5] ?? 0),
      Number(item.table[6] ?? 0),
      name === "Вся кампания",
    ),
  };
}

function fullMetricsSummaryRow(
  names: CampaignName[],
  id = "Итого",
  label = "Итого",
) {
  const metrics = names.reduce(
    (sum, name) => sum.map((value, index) => value + (campaignData[name].metrics[index] ?? 0)),
    [0, 0, 0, 0],
  );
  const allGroups = Object.keys(groupCreatives) as GroupName[];
  const allGroupsSelected = names.length === allGroups.length &&
    allGroups.every((group) => names.includes(group));
  if (allGroupsSelected) metrics[0] = campaignData["Вся кампания"].metrics[0];
  const baskets = names.reduce((sum, name) => sum + Number(campaignData[name].table[5] ?? 0), 0);
  const orders = names.reduce((sum, name) => sum + Number(campaignData[name].table[6] ?? 0), 0);
  return { id, cells: fullMetricsCells(label, metrics, baskets, orders, hasKnownSpend(names) || allGroupsSelected) };
}

function ZonesPanel({ selected, detailMode = null }: {
  selected: CampaignName[];
  detailMode?: DetailLevel | null;
}) {
  const [campaignExpanded, setCampaignExpanded] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<GroupName[]>([]);
  const groupDetailMode = detailMode !== null;
  const selectedGroups = (Object.keys(groupCreatives) as GroupName[]).filter((group) =>
    detailMode === "campaign"
      ? true
      : detailMode === "creatives"
      ? groupCreatives[group].some((creative) => selected.includes(creative))
      : selected.includes(group));
  const rows = detailMode === "campaign"
    ? [
        fullMetricsRow("Вся кампания"),
        ...(campaignExpanded
          ? selectedGroups.flatMap((group) => [
              fullMetricsRow(group),
              ...(expandedGroups.includes(group) ? groupCreatives[group].map(fullMetricsRow) : []),
            ])
          : []),
      ]
    : detailMode === "groups"
    ? [
        fullMetricsSummaryRow(selectedGroups),
        ...selectedGroups.flatMap((group) => [
          fullMetricsRow(group),
          ...(expandedGroups.includes(group) ? groupCreatives[group].map(fullMetricsRow) : []),
        ]),
      ]
    : detailMode === "creatives"
      ? [
          fullMetricsSummaryRow(selected),
          ...selectedGroups.flatMap((group) => {
            const selectedChildren = groupCreatives[group].filter((creative) => selected.includes(creative));
            return [
              fullMetricsSummaryRow(selectedChildren, group, group),
              ...(expandedGroups.includes(group) ? selectedChildren.map(fullMetricsRow) : []),
            ];
          }),
        ]
      : hierarchyOrder(selected, true).map(fullMetricsRow);
  const tableWidth = fullMetricsColumns.reduce((sum, column) => sum + column.width, 0);

  return (
    <section className="zones-panel">
      <div className="flex min-h-[68px] items-center px-4 py-2">
        <h2 style={{ fontSize: 22.4, lineHeight: "28px", fontWeight: 554, fontVariationSettings: '"GRAD" 0' }}>Основные метрики</h2>
      </div>
      <div
        className="table-wrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9c45fd]"
        style={{ position: "relative", maxWidth: "100%", isolation: "isolate", overscrollBehaviorX: "contain" }}
        role="region"
        aria-label="Основные метрики: прокрутите вправо для просмотра всех столбцов"
        tabIndex={0}
        data-metrics-scroll
      >
        <table
          style={{ width: tableWidth, minWidth: "100%", tableLayout: "fixed", borderCollapse: "separate", borderSpacing: 0, fontSize: 14, fontWeight: 436, fontVariationSettings: '"GRAD" 0, "opsz" 18' }}
          aria-label="Основные метрики выбранных объектов"
        >
          <colgroup>
            {fullMetricsColumns.map((column) => <col key={column.label} style={{ width: column.width }} />)}
          </colgroup>
          <thead>
            <tr>
              {fullMetricsColumns.map((column, index) => (
                <th key={column.label} scope="col" style={{
                  width: column.width,
                  minWidth: column.width,
                  height: 44,
                  padding: "8px 12px",
                  fontWeight: 500,
                  lineHeight: "16px",
                  background: "#fff",
                  ...(index === 0 ? { position: "sticky", left: 0, zIndex: 3, textAlign: "left", boxShadow: "1px 0 0 #f0f0f2" } : {}),
                }}>
                  {column.label}
                  {index === 1 && <img src={asset("6db65")} alt="" width={16} height={16} className="ml-1 inline-block align-middle" />}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isCampaignDisclosure = detailMode === "campaign" && row.id === "Вся кампания";
              const isGroupDisclosure = groupDetailMode && selectedGroups.includes(row.id as GroupName);
              const isExpanded = isCampaignDisclosure
                ? campaignExpanded
                : expandedGroups.includes(row.id as GroupName);
              return (
                <tr
                  key={row.id}
                  className={
                    creativeNames.has(row.id)
                      ? "creative-table-row"
                      : isGroupDisclosure && isExpanded
                        ? "group-table-row"
                        : ""
                  }
                >
                  {row.cells.map((cell, index) => (
                    <td key={`${row.id}-${index}`} style={{
                      height: 44,
                      lineHeight: "16px",
                      width: fullMetricsColumns[index].width,
                      minWidth: fullMetricsColumns[index].width,
                      ...(index === 0 ? {
                        position: "sticky", left: 0, zIndex: 2,
                        background: isGroupDisclosure && isExpanded ? "#f6f6f8" : "#fff",
                        boxShadow: "1px 0 0 #f0f0f2",
                      } : {}),
                    }}>
                      {index === 0 && (isCampaignDisclosure || isGroupDisclosure) ? (
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={`${isExpanded ? "Свернуть" : "Развернуть"} ${row.id}`}
                          onClick={() => {
                            if (isCampaignDisclosure) {
                              setCampaignExpanded((current) => !current);
                            } else {
                              setExpandedGroups((current) => current.includes(row.id as GroupName)
                                ? current.filter((group) => group !== row.id)
                                : [...current, row.id as GroupName]);
                            }
                          }}
                          className="flex min-h-9 w-full items-center gap-1 rounded text-left focus-visible:outline-2 focus-visible:outline-[#9c45fd]"
                        >
                          <img
                            src={asset("eeaa3")}
                            alt=""
                            width={16}
                            height={16}
                            className={`block shrink-0 transition-transform ${isExpanded ? "" : "-rotate-90"}`}
                          />
                          {cell}
                        </button>
                      ) : cell}
                    </td>
                  ))}
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td className="empty-table" colSpan={fullMetricsColumns.length}>
                  Выберите данные в меню слева
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function StatisticsDashboard({
  onCampaignsClick,
  onEditCampaign,
  initialTarget,
  campaignName,
}: {
  onCampaignsClick: () => void;
  onEditCampaign: () => void;
  initialTarget: CampaignStatisticsTarget;
  campaignName: string;
}) {
  const initialDetailLevel: DetailLevel =
    initialTarget.type === "group"
      ? "groups"
      : initialTarget.type === "creative"
        ? "creatives"
        : "campaign";
  const [navigationMode] = useState<"current" | "concept" | "grouped" | "detail">("detail");
  const [conceptSelected, setConceptSelected] = useState<CampaignName[]>(["Вся кампания"]);
  const [groupedSelected, setGroupedSelected] = useState<CampaignName[]>(["Вся кампания"]);
  const [detailLevel, setDetailLevel] = useState<DetailLevel>(initialDetailLevel);
  const [detailGroups, setDetailGroups] = useState<GroupName[]>(
    initialTarget.type === "group"
      ? [initialTarget.name as GroupName]
      : Object.keys(groupCreatives) as GroupName[],
  );
  const [detailCreatives, setDetailCreatives] = useState<CampaignName[]>(
    initialTarget.type === "creative"
      ? [initialTarget.name as CampaignName]
      : Object.values(groupCreatives).flat(),
  );
  const [campaignOpen, setCampaignOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<GroupName[]>([]);
  const [selected, setSelected] = useState<CampaignName[]>(["Вся кампания"]);
  const [view, setView] = useState("Сводка");
  const [dateOpen, setDateOpen] = useState(false);
  const [date, setDate] = useState("16.02.2026 – 22.02.2026");
  const [navigationCollapsed, setNavigationCollapsed] = useState(false);

  const title = campaignName;
  const displaySelected = navigationMode === "current"
    ? selected
    : navigationMode === "grouped"
      ? groupedSelected
      : navigationMode === "detail"
        ? detailLevel === "groups"
          ? detailGroups
          : detailLevel === "creatives"
            ? detailCreatives
            : detailSelections[detailLevel]
        : conceptSelected;
  const displayGroups = navigationMode !== "current"
    ? (Object.keys(groupCreatives) as GroupName[]).filter((group) =>
        groupCreatives[group].some((name) => displaySelected.includes(name)))
    : openGroups;

  const toggleSelected = (label: CampaignName) =>
    setSelected((current) => {
      if (label === "Вся кампания") {
        const visible = ["Вся кампания", ...(campaignOpen
          ? (["Группа 1", "Группа 2"] as GroupName[]).flatMap((group) => [
              group,
              ...(openGroups.includes(group) ? groupCreatives[group] : []),
            ])
          : [])];
        return visible.every((name) => current.includes(name)) ? [] : visible;
      }
      return current.includes(label) ? current.filter((item) => item !== label) : [...current, label];
    });

  const toggleCampaignExpanded = () => {
    setCampaignOpen((current) => !current);
    setOpenGroups([]);
    setSelected((current) => campaignOpen
      ? current.filter((name) => name === "Вся кампания")
      : [...new Set([...current, "Вся кампания", "Группа 1", "Группа 2"])]);
  };

  const toggleGroup = (group: GroupName, visibleChildren: CampaignName[]) =>
    setSelected((current) => {
      const children = groupCreatives[group];
      const fullySelected =
        current.includes(group) && visibleChildren.every((item) => current.includes(item));
      if (fullySelected) return current.filter((item) => item !== group && !children.includes(item));
      return [...new Set([...current, group, ...visibleChildren])];
    });

  const openGroup = (group: GroupName) =>
    setSelected((current) => [...new Set([...current, group, ...groupCreatives[group]])]);

  const closeGroup = (group: GroupName) =>
    setSelected((current) => {
      const descendants = groupCreatives[group];
      return current.filter((item) => !descendants.includes(item));
    });

  return (
    <div className="app-shell">
      <AppHeader onCampaignsClick={onCampaignsClick} />
      <main>
        <div className="campaign-header">
          <div>
            <h1>{title}</h1>
            <div className="metadata">
              <span className="status">Активна</span>
              <span>ID 319105</span>
              <span>Обновлено 24.11.2026 17:02</span>
            </div>
          </div>
          <button className="primary-button" onClick={onEditCampaign}>
            <Icon src={icons.edit} /> Редактировать кампанию
          </button>
        </div>

        <div className={`dashboard ${navigationCollapsed ? "navigation-collapsed" : ""}`}>
          <div className={`navigation-column ${navigationCollapsed ? "collapsed" : ""}`}>
            <div className="navigation-menu-header">
              <div className="navigation-menu-title">Детализация</div>
              <button
                type="button"
                aria-label={navigationCollapsed ? "Развернуть меню навигации" : "Свернуть меню навигации"}
                aria-expanded={!navigationCollapsed}
                onClick={() => setNavigationCollapsed((current) => !current)}
                className="navigation-collapse-button"
              >
                <img
                  src={asset("8ec2a")}
                  alt=""
                  className={navigationCollapsed ? "rotate-180" : ""}
                />
              </button>
            </div>
            <div className="navigation-menu-body" aria-hidden={navigationCollapsed}>
              {navigationMode === "detail" ? (
                <DetailSidebar
                  value={detailLevel}
                  onChange={setDetailLevel}
                  selectedGroups={detailGroups}
                  onSelectedGroupsChange={setDetailGroups}
                  selectedCreatives={detailCreatives}
                  onSelectedCreativesChange={setDetailCreatives}
                />
              ) : navigationMode !== "current" ? (
                <ConceptSidebar
                  key={navigationMode}
                  grouped={navigationMode === "grouped"}
                  selected={navigationMode === "grouped" ? groupedSelected : conceptSelected}
                  onSelect={navigationMode === "grouped" ? setGroupedSelected : setConceptSelected}
                />
              ) : <Sidebar
                campaignOpen={campaignOpen}
                onCampaignExpand={toggleCampaignExpanded}
                open={openGroups}
                setOpen={setOpenGroups}
                selected={selected}
                onItemChange={toggleSelected}
                onGroupChange={toggleGroup}
                onGroupOpen={openGroup}
                onGroupClose={closeGroup}
              />}
            </div>
          </div>
          <div className="content">
            <div className="content-controls">
              <div className="segment-control" style={{ gridTemplateColumns: "repeat(2, 1fr)", width: "min(280px, 100%)" }}>
                {["Сводка", "Зоны показа"].map((tab) => (
                  <button
                    key={tab}
                    className={view === tab ? "active" : ""}
                    onClick={() => setView(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="controls-right">
                <div className="dropdown-wrap">
                  <button className="control-button" onClick={() => setDateOpen(!dateOpen)}>
                    <Icon src={icons.calendar} /> {date} <Icon src={icons.expand} />
                  </button>
                  {dateOpen && (
                    <Menu
                      items={["16.02.2026 – 22.02.2026", "09.02.2026 – 15.02.2026", "Этот месяц"]}
                      onSelect={(item) => {
                        setDate(item);
                        setDateOpen(false);
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
            {view === "Зоны показа" ? (
              <ZoneBreakdownPanel selected={displaySelected} date={date} openGroups={displayGroups} />
            ) : (
              <>
                <MetricsPanel selected={displaySelected} openGroups={displayGroups} />
                <ZonesPanel
                  selected={displaySelected}
                  detailMode={navigationMode === "detail" ? detailLevel : null}
                />
              </>
            )}
          </div>
        </div>
      </main>

    </div>
  );
}

export default function App() {
  type Screen = "campaigns" | "statistics" | "edit";
  const [screen, setScreen] = useState<Screen>("campaigns");
  const [previousScreen, setPreviousScreen] = useState<Exclude<Screen, "edit">>("campaigns");
  const [campaignName, setCampaignName] = useState("Новогодняя распродажа — контекст, AB");
  const [statisticsTarget, setStatisticsTarget] = useState<CampaignStatisticsTarget>({
    type: "campaign",
  });

  const openEdit = (name: string, from: Exclude<Screen, "edit">) => {
    setCampaignName(name);
    setPreviousScreen(from);
    setScreen("edit");
  };

  if (screen === "campaigns") {
    return (
      <CampaignList
        onOpenStatistics={(target, name) => {
          setStatisticsTarget(target);
          setCampaignName(name);
          setScreen("statistics");
        }}
        onEditCampaign={(name) => openEdit(name, "campaigns")}
      />
    );
  }

  if (screen === "edit") {
    return (
      <CampaignEdit
        campaignName={campaignName}
        onBack={() => setScreen(previousScreen)}
        onCampaignsClick={() => setScreen("campaigns")}
        onStatisticsClick={() => {
          setStatisticsTarget({ type: "campaign" });
          setScreen("statistics");
        }}
      />
    );
  }

  return (
    <StatisticsDashboard
      campaignName={campaignName}
      initialTarget={statisticsTarget}
      onCampaignsClick={() => setScreen("campaigns")}
      onEditCampaign={() => openEdit(campaignName, "statistics")}
    />
  );
}
