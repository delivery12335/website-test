"use client";

import { useState } from "react";

const scenarios = {
  sales: {
    label: "Увеличить продажи",
    client: "Оставил заявку на сайте. Интересует внедрение для отдела продаж.",
    answer:
      "Понял задачу. Уточню объём входящих обращений, цикл сделки и текущую CRM — затем предложу формат пилота и доступное время для встречи.",
    result: "Лид квалифицирован · задача создана · встреча предложена",
  },
  care: {
    label: "Разгрузить поддержку",
    client: "Клиенты повторяют одни и те же вопросы, команда не успевает.",
    answer:
      "Сначала соберу частые темы из обращений и базы знаний. Простые запросы возьму на себя, а спорные передам специалисту вместе с контекстом.",
    result: "Запрос классифицирован · контекст сохранён · эскалация настроена",
  },
  talent: {
    label: "Ускорить найм",
    client: "Нужно быстрее отбирать кандидатов на массовые позиции.",
    answer:
      "Настрою единые критерии скрининга, проведу первичные интервью и соберу шорт-лист. Финальное решение всегда останется за вашей командой.",
    result: "Критерии определены · скрининг автоматизирован · решение у человека",
  },
} as const;

type Scenario = keyof typeof scenarios;

export function AiDemo() {
  const [selected, setSelected] = useState<Scenario>("sales");
  const [active, setActive] = useState(true);
  const scenario = scenarios[selected];

  const run = (next: Scenario) => {
    setSelected(next);
    setActive(false);
    window.dispatchEvent(
      new CustomEvent("syntra:analytics", {
        detail: { event: "demo_start", label: next },
      }),
    );
    window.setTimeout(() => {
      setActive(true);
      window.dispatchEvent(
        new CustomEvent("syntra:analytics", {
          detail: { event: "demo_complete", label: next },
        }),
      );
    }, 420);
  };

  return (
    <div className="demo-shell" data-reveal>
      <div className="demo-nav" role="tablist" aria-label="Выберите сценарий">
        {(Object.entries(scenarios) as [Scenario, (typeof scenarios)[Scenario]][]).map(
          ([key, item]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected === key}
              className={selected === key ? "active" : ""}
              onClick={() => run(key)}
            >
              {item.label}
            </button>
          ),
        )}
      </div>
      <div className="demo-window">
        <div className="demo-window-head">
          <span><i /> SYNTRA EMPLOYEE / LIVE DEMO</span>
          <small>ДЕМОНСТРАЦИОННЫЙ СЦЕНАРИЙ</small>
        </div>
        <div className="demo-dialogue" aria-live="polite">
          <div className="demo-message customer">
            <small>КЛИЕНТ · ТОЛЬКО ЧТО</small>
            <p>{scenario.client}</p>
          </div>
          {!active ? (
            <div className="demo-thinking">
              <span /><span /><span />
              AI анализирует контекст
            </div>
          ) : (
            <>
              <div className="demo-message ai">
                <small>SYNTRA AI · 0.8 СЕК</small>
                <p>{scenario.answer}</p>
              </div>
              <div className="demo-result">
                <span>✓</span>
                <div>
                  <small>РЕЗУЛЬТАТ ДЕЙСТВИЯ</small>
                  <strong>{scenario.result}</strong>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <p className="demo-note">
        Это пример логики. Реальный сотрудник обучается на ваших регламентах,
        знаниях и критериях качества.
      </p>
    </div>
  );
}
