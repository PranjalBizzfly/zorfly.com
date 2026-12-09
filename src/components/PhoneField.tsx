"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import "flag-icons/css/flag-icons.min.css";
import { ChevronDown } from "lucide-react";
import { filterCountries, getCountry } from "@/lib/countries";

type Props = {
  id: string;
  country: string;
  onCountryChange: (iso: string) => void;
  value: string;
  onValueChange: (v: string) => void;
  onBlur: () => void;
  invalid: boolean;
  describedBy?: string;
  inputRef?: React.Ref<HTMLInputElement>;
};

const field =
  "w-full rounded-lg border border-black/15 bg-surface px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

export function PhoneField({ id, country, onCountryChange, value, onValueChange, onBlur, invalid, describedBy, inputRef }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const current = getCountry(country);
  const results = useMemo(() => filterCountries(query), [query]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const openList = () => {
    setQuery("");
    setActive(Math.max(0, filterCountries("").findIndex((c) => c.iso === country)));
    setOpen(true);
  };
  const pick = (iso: string) => {
    onCountryChange(iso);
    setOpen(false);
  };

  const onSearchKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(results.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) pick(results[active].iso);
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  const clean = (raw: string) => raw.replace(/[^\d\s]/g, "");

  return (
    <div ref={wrap} className="relative flex gap-2">
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openList())}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={`Country code, ${current.name} plus ${current.dial}`}
        className="flex shrink-0 items-center gap-1.5 rounded-lg border border-black/15 bg-surface px-2.5 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
      >
        <span aria-hidden="true" className={`fi fi-${current.iso.toLowerCase()} flag-ico`} />
        <span className="font-medium">+{current.dial}</span>
        <ChevronDown className="h-4 w-4 opacity-60" aria-hidden="true" />
      </button>
      <input
        id={id}
        ref={inputRef}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        value={value}
        onChange={(e) => onValueChange(clean(e.target.value))}
        onBeforeInput={(e) => {
          const d = (e as unknown as InputEvent).data;
          if (d && /[^\d\s]/.test(d)) e.preventDefault();
        }}
        onPaste={(e) => {
          e.preventDefault();
          const t = clean(e.clipboardData.getData("text"));
          const el = e.currentTarget;
          const s = el.selectionStart ?? value.length;
          const en = el.selectionEnd ?? value.length;
          onValueChange(value.slice(0, s) + t + value.slice(en));
        }}
        onBlur={onBlur}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        placeholder="Phone number"
        className={`${field} min-w-0 flex-1`}
      />
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1.5 w-[min(22rem,calc(100vw-3rem))] rounded-xl border border-black/10 bg-surface p-2 shadow-xl">
          <input
            ref={searchRef}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? `${listId}-${results[active].iso}` : undefined}
            aria-label="Search countries"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onSearchKey}
            placeholder="Search country or code"
            autoComplete="off"
            className={field}
          />
          <ul id={listId} ref={listRef} role="listbox" aria-label="Countries" className="mt-2 max-h-60 overflow-y-auto overscroll-contain">
            {results.length === 0 && <li className="px-3 py-2 text-sm text-fg/70">No country found.</li>}
            {results.map((c, i) => (
              <li
                key={c.iso}
                id={`${listId}-${c.iso}`}
                data-i={i}
                role="option"
                aria-selected={c.iso === country}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(c.iso)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${i === active ? "bg-tint2" : ""} ${c.iso === country ? "font-semibold" : ""}`}
              >
                <span aria-hidden="true" className={`fi fi-${c.iso.toLowerCase()} flag-ico`} />
                <span className="min-w-0 flex-1 truncate">{c.name}</span>
                <span className="shrink-0 text-fg/70">+{c.dial}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
