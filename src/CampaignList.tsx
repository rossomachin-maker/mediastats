import { useState } from "react";

const campaignAsset = (name: string) =>
  `${import.meta.env.BASE_URL}assets/${name}.svg`;

type CampaignStatus =
  | "На модерации"
  | "Запланирована"
  | "На паузе"
  | "Активна"
  | "Отклонена"
  | "Остановлена"
  | "Завершена"
  | "Черновик";

type Campaign = {
  id: number;
  name: string;
  status: CampaignStatus;
  enabled: boolean;
  budget: string;
  balance: string;
  spend: string;
  impressions: string;
  invalidImpressions: string;
  reach: string;
  clicks: string;
  invalidClicks: string;
  ctr: string;
  cpc: string;
  baskets: string;
  orders: string;
  erid: string;
};

type CampaignListTab = "Кампании" | "Группы" | "Креативы";

export type CampaignStatisticsTarget =
  | { type: "campaign" }
  | { type: "group"; name: string }
  | { type: "creative"; name: string };

const campaigns: Campaign[] = [
  {
    id: 324893,
    name: "Кампания от 15.10.2026",
    status: "На модерации",
    enabled: false,
    budget: "500 000 ₽",
    balance: "500 000 ₽",
    spend: "0 ₽",
    impressions: "0",
    invalidImpressions: "0",
    reach: "0",
    clicks: "0",
    invalidClicks: "0",
    ctr: "0 %",
    cpc: "0 ₽",
    baskets: "0",
    orders: "0",
    erid: "Формируется",
  },
  {
    id: 324893,
    name: "Кампания от 15.10.2026",
    status: "Запланирована",
    enabled: true,
    budget: "500 000 ₽",
    balance: "500 000 ₽",
    spend: "0 ₽",
    impressions: "0",
    invalidImpressions: "0",
    reach: "0",
    clicks: "0",
    invalidClicks: "0",
    ctr: "0 %",
    cpc: "0 ₽",
    baskets: "0",
    orders: "0",
    erid: "Формируется",
  },
  {
    id: 324893,
    name: "Кампания от 15.10.2026",
    status: "На паузе",
    enabled: false,
    budget: "500 000 ₽",
    balance: "150 000 ₽",
    spend: "350 000 ₽",
    impressions: "1 400 000",
    invalidImpressions: "18 420",
    reach: "512 480",
    clicks: "7 000",
    invalidClicks: "94",
    ctr: "0,50 %",
    cpc: "50 ₽",
    baskets: "310",
    orders: "96",
    erid: "ERID · 6",
  },
  {
    id: 324893,
    name: "Кампания от 15.10.2026",
    status: "Активна",
    enabled: true,
    budget: "500 000 ₽",
    balance: "150 000 ₽",
    spend: "350 000 ₽",
    impressions: "1 400 000",
    invalidImpressions: "18 420",
    reach: "512 480",
    clicks: "7 000",
    invalidClicks: "94",
    ctr: "0,50 %",
    cpc: "50 ₽",
    baskets: "310",
    orders: "96",
    erid: "ERID · 6",
  },
  {
    id: 324893,
    name: "Кампания от 15.10.2026",
    status: "Отклонена",
    enabled: false,
    budget: "500 000 ₽",
    balance: "500 000 ₽",
    spend: "0 ₽",
    impressions: "0",
    invalidImpressions: "0",
    reach: "0",
    clicks: "0",
    invalidClicks: "0",
    ctr: "0 %",
    cpc: "0 ₽",
    baskets: "0",
    orders: "0",
    erid: "Формируется",
  },
  {
    id: 324893,
    name: "Новогодняя распродажа — контекст, AB",
    status: "Остановлена",
    enabled: false,
    budget: "500 000 ₽",
    balance: "150 000 ₽",
    spend: "350 000 ₽",
    impressions: "1 400 000",
    invalidImpressions: "18 420",
    reach: "512 480",
    clicks: "7 000",
    invalidClicks: "94",
    ctr: "0,50 %",
    cpc: "50 ₽",
    baskets: "310",
    orders: "96",
    erid: "ERID · 6",
  },
  {
    id: 324893,
    name: "Кампания от 15.10.2026",
    status: "Завершена",
    enabled: false,
    budget: "500 000 ₽",
    balance: "150 000 ₽",
    spend: "350 000 ₽",
    impressions: "1 400 000",
    invalidImpressions: "18 420",
    reach: "512 480",
    clicks: "7 000",
    invalidClicks: "94",
    ctr: "0,50 %",
    cpc: "50 ₽",
    baskets: "310",
    orders: "96",
    erid: "ERID · 6",
  },
  {
    id: 324893,
    name: "Кампания от 15.10.2026",
    status: "Черновик",
    enabled: false,
    budget: "500 000 ₽",
    balance: "500 000 ₽",
    spend: "0 ₽",
    impressions: "0",
    invalidImpressions: "0",
    reach: "0",
    clicks: "0",
    invalidClicks: "0",
    ctr: "0 %",
    cpc: "0 ₽",
    baskets: "0",
    orders: "0",
    erid: "—",
  },
];

function makeDetailRows(names: string[], idOffset: number): Campaign[] {
  return names.map((name, index) => ({
    ...campaigns[(index + 2) % campaigns.length],
    id: idOffset + index,
    name,
    status: index % 3 === 0 ? "Активна" : index % 3 === 1 ? "На паузе" : "Остановлена",
    enabled: index % 3 === 0,
  }));
}

const groupRows = makeDetailRows(["Группа 1", "Группа 2"], 425100);
const creativeRows = makeDetailRows([
  "Креатив 1.1",
  "Креатив 1.2",
  "Креатив 1.3",
  "Креатив 1.4",
  "Креатив 1.5",
  "Креатив 2.1",
  "Креатив 2.2",
  "Креатив 2.3",
], 526200);

const rowsByTab: Record<CampaignListTab, Campaign[]> = {
  Кампании: campaigns,
  Группы: groupRows,
  Креативы: creativeRows,
};

function CampaignCheckbox({
  selected = false,
  intermediate = false,
  label,
  onClick,
}: {
  selected?: boolean;
  intermediate?: boolean;
  label: string;
  onClick?: () => void;
}) {
  const active = selected || intermediate;

  return (
    <button
      type="button"
      className={`campaign-checkbox ${active ? "selected" : ""}`}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      disabled={!onClick}
    >
      <img
        src={campaignAsset(active ? "99f12" : "47d13")}
        width="20"
        height="20"
        alt=""
        aria-hidden="true"
      />
      {selected && (
        <img
          className="campaign-checkbox-check"
          src={campaignAsset("f8737")}
          width="20"
          height="20"
          alt=""
          aria-hidden="true"
        />
      )}
      {intermediate && <span className="campaign-checkbox-intermediate" />}
    </button>
  );
}

const headers = [
  "Бюджет",
  "Остаток",
  "Расход",
  "Компенсация",
  "Показы",
  "Недействительные показы",
  "Охват",
  "Клики",
  "Недействительные клики",
  "CTR",
  "CPC",
  "Корзины Post-click",
  "Заказы Post-click",
  "ERID",
];

function HeaderIcon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <img
      src={campaignAsset(name)}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
  );
}

export function CampaignsHeader({
  onCampaignsClick,
}: {
  onCampaignsClick?: () => void;
}) {
  return (
    <header className="campaigns-topbar">
      <div className="campaigns-brand">
        <img
          src={campaignAsset("859fd")}
          width="42"
          height="25"
          alt="WB"
        />
        <span>медиа</span>
        <HeaderIcon name="d9cab" size={16} />
      </div>
      <nav className="campaigns-main-nav" aria-label="Основная навигация">
        <button className="active" onClick={onCampaignsClick}>Кампании</button>
        <button className="has-label">
          Статистика <span className="campaigns-label">Label</span>
        </button>
        <button>Мои задания</button>
        <button className="has-label">
          Помощь <span className="campaigns-count">22</span>
        </button>
        <button className="has-label">
          Новости <span className="campaigns-count">3</span>
        </button>
      </nav>
      <div className="campaigns-account">
        <div className="campaigns-balance">
          <strong>99 999 999 ₽</strong>
          <span>999 999 B</span>
        </div>
        <button className="campaigns-balance-plus" aria-label="Пополнить баланс">
          <HeaderIcon name="f54d1" size={16} />
        </button>
        <img
          className="campaigns-divider"
          src={campaignAsset("8ae7a")}
          width="1"
          height="28"
          alt=""
        />
        <button className="campaigns-company">
          Company name <HeaderIcon name="d9cab" size={16} />
        </button>
      </div>
    </header>
  );
}

function DiscountCard() {
  const bars = [10, 14, 18, 22, 26, 30, 34, 38, 42, 46];
  return (
    <div className="campaigns-discount">
      <div>
        <strong>До 6% к скидке WB</strong>
        <span>
          Увеличить до <b>10%</b> <HeaderIcon name="438a9" size={12} />
        </span>
      </div>
      <div className="campaigns-discount-bars" aria-hidden="true">
        {bars.map((height, index) => (
          <i
            key={height}
            style={{
              height,
              background:
                index < 2
                  ? "#38bdf6"
                  : index < 4
                    ? "#3bc3e0"
                    : index < 6
                      ? "#3fcac7"
                      : "#f0f0f3",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function CampaignToggle({ enabled }: { enabled: boolean }) {
  return (
    <span className={`campaign-switch ${enabled ? "enabled" : ""}`} aria-hidden="true">
      <i />
    </span>
  );
}

function StatusBadge({ status }: { status: CampaignStatus }) {
  return <span className={`campaign-status status-${status.replace(/\s+/g, "-").toLowerCase()}`}>{status}</span>;
}

function CampaignActions({
  campaignName,
  onOpenStatistics,
  onEdit,
}: {
  campaignName: string;
  onOpenStatistics: () => void;
  onEdit: () => void;
}) {
  return (
    <div className="campaign-actions">
      <button
        className="primary-action"
        aria-label={`Открыть статистику: ${campaignName}`}
        onClick={onOpenStatistics}
      >
        <span
          className="campaign-statistics-icon"
          aria-hidden="true"
          style={{ maskImage: `url("${campaignAsset("e2604")}")` }}
        />
      </button>
      <button
        aria-label={`Редактировать кампанию: ${campaignName}`}
        onClick={onEdit}
      >
        <HeaderIcon name="e0c20" />
      </button>
      <button aria-label={`Другие действия: ${campaignName}`}>
        <HeaderIcon name="d9796" />
      </button>
    </div>
  );
}

export default function CampaignList({
  onOpenStatistics,
  onEditCampaign,
}: {
  onOpenStatistics: (target: CampaignStatisticsTarget, campaignName: string) => void;
  onEditCampaign: (campaignName: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<CampaignListTab>("Кампании");
  const [selectedCampaignIndexes, setSelectedCampaignIndexes] = useState<number[]>([]);
  const selectedCount = selectedCampaignIndexes.length;
  const rowsForTab = (tab: CampaignListTab) => {
    const rows = rowsByTab[tab];
    if (tab === "Кампании") return rows;

    const campaignIndexes =
      selectedCount > 0
        ? selectedCampaignIndexes
        : campaigns.map((_, campaignIndex) => campaignIndex);

    return campaignIndexes.flatMap((campaignIndex) =>
      rows.map((row, rowIndex) => ({
        ...row,
        id: row.id + campaignIndex * 100 + rowIndex,
      })),
    );
  };
  const activeRows = rowsForTab(activeTab);
  const visibleRows = activeRows
    .map((campaign, index) => ({ campaign, index }))
    .filter(({ campaign }) =>
      `${campaign.name} ${campaign.id}`.toLowerCase().includes(query.toLowerCase()),
    );
  const toggleCampaign = (index: number) =>
    setSelectedCampaignIndexes((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  const allCampaignsSelected = selectedCount === campaigns.length;
  const statisticsTarget = (name: string): CampaignStatisticsTarget =>
    activeTab === "Группы"
      ? { type: "group", name }
      : activeTab === "Креативы"
        ? { type: "creative", name }
        : { type: "campaign" };

  return (
    <div className="campaigns-screen">
      <CampaignsHeader />
      <main className="campaigns-main">
        <section className="campaigns-heading">
          <div className="campaigns-title-row">
            <h1>Кампании</h1>
            <button className="campaigns-create">
              <HeaderIcon name="4228e" /> Создать новую
            </button>
          </div>
          <DiscountCard />
        </section>

        <section className="campaigns-toolbar">
          <div className="campaigns-tabs" role="tablist" aria-label="Раздел кампаний">
            {(["Кампании", "Группы", "Креативы"] as CampaignListTab[]).map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
              >
                <span>{tab}</span>
                {tab === "Кампании" && selectedCount > 0 ? (
                  <span className="campaigns-selection-chip">
                    Выбрано {selectedCount}
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label="Сбросить выбор кампаний"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedCampaignIndexes([]);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          event.stopPropagation();
                          setSelectedCampaignIndexes([]);
                        }
                      }}
                    >
                      <HeaderIcon name="ebb79" size={16} />
                    </span>
                  </span>
                ) : tab !== "Кампании" && selectedCount > 0 ? (
                  <span className="campaigns-tab-count">{rowsForTab(tab).length}</span>
                ) : null}
              </button>
            ))}
          </div>
          <div className="campaigns-filters">
            <span>Статистика за:</span>
            <button className="campaigns-outline-button">
              <HeaderIcon name="88ab9" /> 30.11.2026–06.12.2026
            </button>
            <button className="campaigns-outline-button">
              <HeaderIcon name="362ae" /> Фильтр
            </button>
            <button className="campaigns-muted-button">
              <HeaderIcon name="3389c" /> Скачать в Excel
            </button>
            <button className="campaigns-muted-button icon-only" aria-label="Настройки">
              <HeaderIcon name="62c3e" />
            </button>
          </div>
        </section>

        <section className="campaigns-table-card" aria-label={`Список: ${activeTab}`}>
          <div className="campaigns-table-scroll">
            <table className="campaigns-table">
              <colgroup>
                <col className="col-check" />
                <col className="col-toggle" />
                <col className="col-campaign" />
                <col className="col-type" />
                {headers.map((header) => (
                  <col
                    key={header}
                    className={header.includes("Недействительные") ? "col-wide" : "col-number"}
                  />
                ))}
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <CampaignCheckbox
                      selected={allCampaignsSelected}
                      intermediate={selectedCount > 0 && !allCampaignsSelected}
                      label={allCampaignsSelected ? "Снять выбор со всех кампаний" : "Выбрать все кампании"}
                      onClick={() =>
                        setSelectedCampaignIndexes(
                          allCampaignsSelected ? [] : campaigns.map((_, index) => index),
                        )
                      }
                    />
                  </th>
                  <th />
                  <th>
                    <label className="campaign-search">
                      <input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="ID или название"
                        aria-label="Поиск по ID или названию"
                      />
                      <HeaderIcon name="1fe08" />
                    </label>
                  </th>
                  <th />
                  {headers.map((header) => (
                    <th key={header}>
                      <span>{header}</span>
                      <HeaderIcon name="1c41f" size={16} />
                      <HeaderIcon name="572d8" size={16} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.map(({ campaign, index }) => (
                  <tr key={`${campaign.name}-${campaign.status}-${campaign.id}-${index}`} className="campaign-row">
                    <td>
                      <CampaignCheckbox
                        selected={activeTab === "Кампании" && selectedCampaignIndexes.includes(index)}
                        label={`${activeTab === "Кампании" && selectedCampaignIndexes.includes(index) ? "Снять выбор" : "Выбрать"}: ${campaign.name}`}
                        onClick={
                          activeTab === "Кампании"
                            ? () => toggleCampaign(index)
                            : undefined
                        }
                      />
                    </td>
                    <td><CampaignToggle enabled={campaign.enabled} /></td>
                    <td className="campaign-name-cell">
                      <div className="campaign-info">
                        <span className="campaign-name">{campaign.name}</span>
                        <span className="campaign-meta">
                          <StatusBadge status={campaign.status} />
                          {campaign.status === "Активна" && (
                            <img src={campaignAsset("4c608")} width="12" height="12" alt="" />
                          )}
                          <span>ID {campaign.id}</span>
                        </span>
                      </div>
                      <CampaignActions
                        campaignName={campaign.name}
                        onOpenStatistics={() =>
                          onOpenStatistics(
                            statisticsTarget(campaign.name),
                            activeTab === "Кампании"
                              ? campaign.name
                              : "Новогодняя распродажа — контекст, AB",
                          )
                        }
                        onEdit={() => onEditCampaign(campaign.name)}
                      />
                    </td>
                    <td className="campaign-type-cell">
                      <span>{activeTab === "Группы" ? "Группа" : "Баннер"}</span>
                      <small>CPM</small>
                    </td>
                    <td>{campaign.budget}</td>
                    <td>{campaign.balance}</td>
                    <td>{campaign.spend}</td>
                    <td>0 ₽</td>
                    <td>{campaign.impressions}</td>
                    <td>{campaign.invalidImpressions}</td>
                    <td>{campaign.reach}</td>
                    <td>{campaign.clicks}</td>
                    <td>{campaign.invalidClicks}</td>
                    <td>{campaign.ctr}</td>
                    <td>{campaign.cpc}</td>
                    <td>{campaign.baskets}</td>
                    <td>{campaign.orders}</td>
                    <td className="campaign-erid">{campaign.erid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <footer className="campaigns-pagination">
            <span>Всего {activeTab === "Кампании" ? 85 : activeRows.length}</span>
            <button aria-label="Предыдущая страница">‹</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>4</button>
            <button>5</button>
            <span>···</span>
            <button>50</button>
            <button aria-label="Следующая страница">›</button>
            <button className="page-size">
              10 / стр. <HeaderIcon name="d9cab" size={16} />
            </button>
          </footer>
        </section>
      </main>
    </div>
  );
}
