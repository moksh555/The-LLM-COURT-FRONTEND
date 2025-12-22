import React, { useMemo, useState } from "react";
import { cn } from "../../utils/cn";

const MONTHS = [
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

function daysInMonth(year, month) {
  if (!year || !month) return 31;
  const y = Number(year);
  const m = Number(month);
  return new Date(y, m, 0).getDate();
}

function isValidYMD(yyyy, mm, dd) {
  if (!yyyy || !mm || !dd) return false;
  const y = Number(yyyy);
  const m = Number(mm);
  const d = Number(dd);
  const dt = new Date(y, m - 1, d);
  return (
    dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d
  );
}

export default function AuthDOBField({
  label = "Date of birth",
  onChange,
  disabled,
  tone = "dark",
  error,
}) {
  const isDark = tone === "dark";

  const [yyyy, setYyyy] = useState("");
  const [mm, setMm] = useState("");
  const [dd, setDd] = useState("");

  const currentYear = new Date().getFullYear();
  const years = useMemo(() => {
    const arr = [];
    for (let y = currentYear; y >= currentYear - 120; y--) arr.push(String(y));
    return arr;
  }, [currentYear]);

  const maxDays = useMemo(() => daysInMonth(yyyy, mm), [yyyy, mm]);

  const dayOptions = useMemo(() => {
    const arr = [];
    if (!yyyy || !mm) return arr;
    for (let d = 1; d <= maxDays; d++) arr.push(String(d).padStart(2, "0"));
    return arr;
  }, [yyyy, mm, maxDays]);

  function emit(nextY, nextM, nextD) {
    if (isValidYMD(nextY, nextM, nextD))
      onChange?.(`${nextY}-${nextM}-${nextD}`);
    else onChange?.("");
  }

  const selectBase = cn(
    "w-full rounded-xl border px-4 py-3 text-sm outline-none transition",
    isDark
      ? "bg-white/[0.05] border-white/10 text-white focus:border-white/20 focus:ring-2 focus:ring-white/10"
      : "bg-white border-black/15 text-black focus:border-black/30 focus:ring-2 focus:ring-black/5",
    disabled && "opacity-60 cursor-not-allowed",
    error &&
      (isDark
        ? "border-rose-400/35 focus:border-rose-400/45 focus:ring-rose-400/10"
        : "border-red-500/40 focus:border-red-500/50 focus:ring-red-500/10")
  );

  const lockMsg = !yyyy
    ? "Select a year to unlock month."
    : !mm
    ? "Select a month to unlock day."
    : "";

  const lockColor = isDark ? "text-rose-200/80" : "text-red-600";

  return (
    <div className="space-y-1.5">
      <label
        className={cn("text-sm", isDark ? "text-white/70" : "text-black/70")}
      >
        {label}
      </label>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Year */}
        <select
          className={selectBase}
          value={yyyy}
          onChange={(e) => {
            const nextY = e.target.value;
            setYyyy(nextY);
            setMm("");
            setDd("");
            emit(nextY, "", "");
          }}
          disabled={disabled}
        >
          <option value="">Year</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        {/* Month */}
        <select
          className={selectBase}
          value={mm}
          onChange={(e) => {
            const nextM = e.target.value;
            setMm(nextM);
            setDd("");
            emit(yyyy, nextM, "");
          }}
          disabled={disabled || !yyyy}
        >
          <option value="">Month</option>
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>

        {/* Day */}
        <select
          className={selectBase}
          value={dd}
          onChange={(e) => {
            const nextD = e.target.value;
            setDd(nextD);
            emit(yyyy, mm, nextD);
          }}
          disabled={disabled || !yyyy || !mm}
        >
          <option value="">Day</option>
          {dayOptions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Small red “unlock” message (only when needed) */}
      {lockMsg ? (
        <p className={cn("text-xs -mt-1", lockColor)}>{lockMsg}</p>
      ) : null}

      {/* Your normal field-level error (e.g., from form validation) */}
      {error ? (
        <p className={cn("text-xs", isDark ? "text-rose-200" : "text-red-600")}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
