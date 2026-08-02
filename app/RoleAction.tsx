"use client";

import { ArrowIcon } from "./ArrowIcon";

export function RoleAction({
  label,
  role,
}: {
  label: string;
  role: string;
}) {
  const selectRole = () => {
    const select = document.querySelector<HTMLSelectElement>(
      'select[name="role"]',
    );
    if (select) {
      select.value = role;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  return (
    <a
      className="role-arrow"
      href="#contact"
      aria-label={`Обсудить роль «${label}»`}
      data-track="cta_click"
      data-track-label={`role_${role}`}
      onClick={selectRole}
    >
      <span>Обсудить</span>
      <ArrowIcon />
    </a>
  );
}
