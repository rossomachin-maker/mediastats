import type { ReactNode } from "react";
import { CampaignsHeader } from "./CampaignList";

const editAsset = (name: string) =>
  `${import.meta.env.BASE_URL}assets/${name}.svg`;

type CampaignEditProps = {
  campaignName: string;
  onBack: () => void;
  onCampaignsClick: () => void;
  onStatisticsClick: () => void;
};

function EditIcon({
  name,
  size = 20,
}: {
  name: string;
  size?: number;
}) {
  return (
    <img
      src={editAsset(name)}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
  );
}

function Field({
  label,
  children,
  caption,
  disabled = false,
}: {
  label: string;
  children: ReactNode;
  caption?: string;
  disabled?: boolean;
}) {
  return (
    <label className="campaign-edit-field">
      <span className="campaign-edit-label">
        {label} <b>*</b>
      </span>
      <span className={`campaign-edit-input ${disabled ? "disabled" : ""}`}>
        {children}
      </span>
      {caption && <small>{caption}</small>}
    </label>
  );
}

function HelpIcon() {
  return <EditIcon name="d61ac" size={16} />;
}

export default function CampaignEdit({
  campaignName,
  onBack,
  onCampaignsClick,
  onStatisticsClick,
}: CampaignEditProps) {
  return (
    <div className="campaign-edit-screen">
      <CampaignsHeader onCampaignsClick={onCampaignsClick} />

      <main className="campaign-edit-main">
        <header className="campaign-edit-heading">
          <div className="campaign-edit-heading-copy">
            <button
              className="campaign-edit-back"
              type="button"
              aria-label="Вернуться назад"
              onClick={onBack}
            >
              <EditIcon name="2ed85" size={24} />
            </button>
            <div>
              <h1>{campaignName}</h1>
              <p>Изменение кампании</p>
            </div>
          </div>
          <div className="campaign-edit-heading-actions">
            <button
              className="campaign-edit-secondary"
              type="button"
              onClick={onStatisticsClick}
            >
              <EditIcon name="f8ea1" /> Статистика
            </button>
            <button className="campaign-edit-dark" type="button">
              Пополнить бюджет
            </button>
            <button
              className="campaign-edit-secondary campaign-edit-more"
              type="button"
              aria-label="Другие действия"
            >
              <EditIcon name="fa55f" />
            </button>
          </div>
        </header>

        <div className="campaign-edit-layout">
          <aside className="campaign-edit-sidebar">
            <div className="campaign-edit-sidebar-card active">
              <small>Баннер</small>
              <strong>{campaignName}</strong>
              <span>с 15.10.2026 по 15.11.2026</span>
            </div>
            <button type="button">Добавить группу</button>
            <div className="campaign-edit-sidebar-divider" />
            <div className="campaign-edit-sidebar-card">
              <strong>Группа 1</strong>
              <span>1 таргет</span>
            </div>
            <div className="campaign-edit-creative">
              <span aria-hidden="true">—</span> Креатив 1.1
            </div>
          </aside>

          <div className="campaign-edit-form-stack">
            <section className="campaign-edit-card campaign-edit-name-card">
              <Field label="Название кампании">
                <input value={campaignName} readOnly />
              </Field>
            </section>

            <section className="campaign-edit-card">
              <h2>
                Бюджет кампании <HelpIcon />
              </h2>
              <div className="campaign-edit-field-grid">
                <Field label="Бюджет (₽)" caption="От 10 000 ₽">
                  <input defaultValue="100 000" inputMode="numeric" />
                </Field>
                <Field label="Распределение бюджета">
                  <span>Без распределения</span>
                  <EditIcon name="4f477" />
                </Field>
              </div>
              <div className="campaign-edit-limit">
                <div className="campaign-edit-toggle-row">
                  <span className="campaign-edit-toggle active" aria-hidden="true">
                    <i />
                  </span>
                  <span>Дневной лимит</span>
                  <HelpIcon />
                </div>
                <Field label="" caption="От 5 000 ₽">
                  <input defaultValue="5 000" inputMode="numeric" />
                </Field>
              </div>
            </section>

            <section className="campaign-edit-card">
              <h2>
                Период размещения <HelpIcon />
              </h2>
              <div className="campaign-edit-field-grid">
                <Field label="Начало" disabled>
                  <span>15.10.2026</span>
                  <EditIcon name="4a4cc" />
                </Field>
                <Field label="Окончание">
                  <span>15.11.2026</span>
                  <EditIcon name="4a4cc" />
                </Field>
              </div>
            </section>
          </div>

          <aside className="campaign-edit-note">
            <div className="campaign-edit-illustration" aria-hidden="true">
              <EditIcon name="e45da" size={60} />
              <img src={editAsset("aa2db")} alt="" />
            </div>
            <p>
              Изменение возрастной маркировки и креативов потребует повторной
              модерации кампании
            </p>
          </aside>
        </div>
      </main>

      <div className="campaign-edit-savebar">
        <button type="button" disabled>
          Сохранить изменения
        </button>
      </div>
    </div>
  );
}
