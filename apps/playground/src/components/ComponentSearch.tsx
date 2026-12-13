import { FiSearch, FiX } from "react-icons/fi";
import { useSiteText } from "../i18n/siteText";

export function ComponentSearch({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  /** Class tambahan untuk mengatur lebar/posisi. */
  className?: string;
}) {
  const t = useSiteText();
  return (
    <div className={className ? `site-search ${className}` : "site-search"}>
      <FiSearch className="site-search__icon" size={14} aria-hidden="true" />
      <input
        type="search"
        className="site-search__input"
        placeholder={t.search.placeholder}
        aria-label={t.search.label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value ? (
        <button
          type="button"
          className="site-search__clear"
          onClick={() => onChange("")}
          aria-label={t.search.clear}
          title={t.search.clear}
        >
          <FiX size={14} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
