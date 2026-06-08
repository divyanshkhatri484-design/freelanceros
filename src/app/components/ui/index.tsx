"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

// ─── cn utility (inlined to avoid circular deps) ─────────────────
function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ─── Button ──────────────────────────────────────────────────────
type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  loading?: boolean;
  children?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "gradient-brand text-white shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/35",
  secondary: "bg-surface-100 text-surface-700 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-300 dark:hover:bg-surface-700 border border-surface-200 dark:border-surface-700",
  danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20",
  ghost: "bg-transparent text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3 text-base rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  loading,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "btn-base",
        variantClasses[variant],
        sizeClasses[size],
        loading && "opacity-70 pointer-events-none",
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      {children}
    </button>
  );
}

// ─── Input ───────────────────────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">{label}</label>}
      <input
        className={cn(
          "input-base",
          error && "border-red-400 focus-visible:ring-red-500/50",
          className,
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ─── TextArea ────────────────────────────────────────────────────
interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function TextArea({ label, className, ...props }: TextAreaProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">{label}</label>}
      <textarea
        className={cn("input-base resize-y min-h-[80px]", className)}
        {...props}
      />
    </div>
  );
}

// ─── Select ──────────────────────────────────────────────────────
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function Select({ label, options, placeholder, className, ...props }: SelectProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">{label}</label>}
      <select
        className={cn("input-base appearance-none cursor-pointer", className)}
        {...props}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

// ─── Modal ───────────────────────────────────────────────────────
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

const modalSizeClasses: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-2xl",
};

export function Modal({ open, onClose, title, children, size = "md" }: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      {/* Modal panel */}
      <div
        className={cn(
          "relative w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-surface-200 dark:border-surface-700 animate-fade-in",
          modalSizeClasses[size],
        )}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100 dark:border-surface-800">
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">{title}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 text-surface-400 hover:text-surface-600 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>
        <div className="px-6 py-4 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── Badge ───────────────────────────────────────────────────────
interface BadgeProps {
  variant?: "default" | "success" | "danger" | "warning" | "info";
  size?: "sm" | "md";
  pulse?: boolean;
  children: React.ReactNode;
}

const badgeVariants: Record<string, string> = {
  default: "bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-400",
  success: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  danger: "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  warning: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  info: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
};

const badgeSizes: Record<string, string> = {
  sm: "px-2 py-0.5 text-[10px]",
  md: "px-2.5 py-1 text-xs",
};

export function Badge({ variant = "default", size = "md", pulse, children }: BadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 font-medium rounded-full",
      badgeVariants[variant],
      badgeSizes[size],
    )}>
      {pulse && (
        <span className="relative inline-flex">
          <span className={cn(
            "w-1.5 h-1.5 rounded-full relative",
            variant === "success" ? "bg-emerald-500" : variant === "danger" ? "bg-red-500" : variant === "warning" ? "bg-amber-500" : "bg-blue-500",
          )}>
            <span className={cn(
              "absolute inset-0 rounded-full animate-ping opacity-75",
              variant === "success" ? "bg-emerald-500" : variant === "danger" ? "bg-red-500" : variant === "warning" ? "bg-amber-500" : "bg-blue-500",
            )} />
          </span>
        </span>
      )}
      {children}
    </span>
  );
}

// ─── Card ────────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
  onClick?: () => void;
}

const cardPadding: Record<string, string> = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function Card({ children, className, hover, padding = "md", onClick }: CardProps) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      onClick={onClick}
      className={cn(
        "bg-white dark:bg-gray-900 rounded-2xl border border-surface-200/60 dark:border-surface-700/60 card-border",
        cardPadding[padding],
        hover && "hover-lift cursor-pointer",
        onClick && "text-left w-full",
        className,
      )}
    >
      {children}
    </Comp>
  );
}

// ─── CardHeader ──────────────────────────────────────────────────
export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between mb-4", className)}>
      {children}
    </div>
  );
}

// ─── CardTitle ───────────────────────────────────────────────────
export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={cn("text-base font-semibold text-surface-900 dark:text-surface-100", className)}>
      {children}
    </h3>
  );
}

// ─── Avatar ──────────────────────────────────────────────────────
interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const avatarSizes: Record<string, string> = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
};

const avatarColors = [
  "bg-brand-100 text-brand-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-blue-100 text-blue-700",
  "bg-purple-100 text-purple-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
  "bg-orange-100 text-orange-700",
];

export function Avatar({ name, size = "md", className }: AvatarProps) {
  const initials = useMemo(() => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }, [name]);

  const colorIndex = useMemo(() => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % avatarColors.length;
  }, [name]);

  return (
    <div
      className={cn(
        "shrink-0 rounded-full flex items-center justify-center font-semibold",
        avatarSizes[size],
        avatarColors[colorIndex],
        className,
      )}
    >
      {initials}
    </div>
  );
}

// ─── SearchInput ─────────────────────────────────────────────────
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({ value, onChange, placeholder = "Search...", className }: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-base pl-10 w-56"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </div>
  );
}

// ─── EmptyState ──────────────────────────────────────────────────
interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
      {icon && (
        <div className="w-14 h-14 rounded-2xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center text-surface-400 mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-surface-900 dark:text-surface-100 mb-1">{title}</h3>
      <p className="text-sm text-surface-400 max-w-sm mb-4">{description}</p>
      {action}
    </div>
  );
}

// ─── StatsCard ───────────────────────────────────────────────────
interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  icon?: React.ReactNode;
  subtitle?: string;
  className?: string;
}

export function StatsCard({ title, value, change, trend, icon, subtitle, className }: StatsCardProps) {
  return (
    <div className={cn("bg-white dark:bg-gray-900 rounded-2xl border border-surface-200/60 dark:border-surface-700/60 p-5 hover-lift", className)}>
      <div className="flex items-center justify-between mb-3">
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center text-brand-600 dark:text-brand-400">
            {icon}
          </div>
        )}
        {change && (
          <span className={cn(
            "text-xs font-medium px-2 py-0.5 rounded-full",
            trend === "up" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400"
          )}>
            {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-surface-900 dark:text-surface-100">{value}</p>
      <p className="text-xs text-surface-400 dark:text-surface-500 mt-0.5">{subtitle || title}</p>
    </div>
  );
}

// ─── ProgressBar ─────────────────────────────────────────────────
interface ProgressBarProps {
  value: number;
  size?: "sm" | "md";
  color?: "brand" | "success" | "warning" | "danger";
  className?: string;
}

const progressColors: Record<string, string> = {
  brand: "gradient-brand",
  success: "gradient-success",
  warning: "gradient-warm",
  danger: "bg-red-500",
};

const progressSizes: Record<string, string> = {
  sm: "h-1.5",
  md: "h-2.5",
};

export function ProgressBar({ value, size = "md", color = "brand", className }: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), 100);
  return (
    <div className={cn("w-full bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden", progressSizes[size], className)}>
      <div
        className={cn("h-full rounded-full transition-all duration-500 ease-out", progressColors[color])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

// ─── Tabs ────────────────────────────────────────────────────────
interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div className="flex items-center gap-1 p-1 bg-surface-100 dark:bg-surface-800 rounded-xl w-fit">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
            active === tab.id
              ? "bg-white dark:bg-gray-900 text-surface-900 dark:text-surface-100 shadow-sm"
              : "text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-300",
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={cn(
              "ml-1.5 text-xs",
              active === tab.id ? "text-surface-400 dark:text-surface-500" : "text-surface-400",
            )}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ─── Table ───────────────────────────────────────────────────────
interface TableColumn<T> {
  key: string;
  header: string;
  className?: string;
  render: (item: T) => React.ReactNode;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (item: T) => string;
  emptyMessage?: string;
}

export function Table<T>({ columns, data, keyExtractor, emptyMessage }: TableProps<T>) {
  if (data.length === 0) {
    return <EmptyState title="No data" description={emptyMessage || "No items to display."} />;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-surface-100 dark:border-surface-800">
            {columns.map(col => (
              <th
                key={col.key}
                className={cn(
                  "px-4 py-3 text-xs font-semibold text-surface-400 dark:text-surface-500 uppercase tracking-wider text-left",
                  col.className,
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
          {data.map(item => (
            <tr
              key={keyExtractor(item)}
              className="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors"
            >
              {columns.map(col => (
                <td
                  key={col.key}
                  className={cn("px-4 py-3 text-sm", col.className)}
                >
                  {col.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Tooltip ─────────────────────────────────────────────────────
interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  delay?: number;
}

export function Tooltip({ content, children, position = "top", delay = 300 }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const positionClasses: Record<string, string> = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  const arrowClasses: Record<string, string> = {
    top: "top-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-t-4 border-transparent border-t-surface-800 dark:border-t-gray-200",
    bottom: "bottom-full left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-transparent border-b-surface-800 dark:border-b-gray-200",
    left: "left-full top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-l-4 border-transparent border-l-surface-800 dark:border-l-gray-200",
    right: "right-full top-1/2 -translate-y-1/2 border-t-4 border-b-4 border-r-4 border-transparent border-r-surface-800 dark:border-r-gray-200",
  };

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => setVisible(true), delay);
  };

  const handleMouseLeave = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(false);
  };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {children}
      {visible && (
        <div
          className={cn(
            "absolute z-50 pointer-events-none",
            positionClasses[position],
          )}
          role="tooltip"
        >
          <div className="px-2.5 py-1.5 text-xs font-medium text-white dark:text-gray-900 bg-surface-800 dark:bg-gray-200 rounded-lg shadow-lg whitespace-nowrap">
            {content}
          </div>
          <div className={cn("absolute w-0 h-0", arrowClasses[position])} />
        </div>
      )}
    </div>
  );
}

// ─── DropdownMenu ────────────────────────────────────────────────
interface DropdownItem {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "danger";
  disabled?: boolean;
  divider?: boolean;
}

interface DropdownMenuProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: "start" | "end";
}

export function DropdownMenu({ trigger, items, align = "end" }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open]);

  return (
    <div ref={ref} className="relative inline-flex">
      <div onClick={() => setOpen(!open)}>{trigger}</div>
      {open && items.length > 0 && (
        <div
          className={cn(
            "absolute top-full z-50 mt-1 min-w-[140px] bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-surface-200 dark:border-surface-700 py-1 animate-fade-in",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          {items.map((item, i) => (
            <React.Fragment key={i}>
              {item.divider && i > 0 && (
                <div className="my-1 border-t border-surface-100 dark:border-surface-800" />
              )}
              <button
                onClick={() => {
                  if (!item.disabled) {
                    item.onClick();
                    setOpen(false);
                  }
                }}
                disabled={item.disabled}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium transition-colors text-left",
                  item.variant === "danger"
                    ? "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                    : "text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800",
                  item.disabled && "opacity-40 cursor-not-allowed",
                )}
              >
                {item.icon && <span className="shrink-0">{item.icon}</span>}
                {item.label}
              </button>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Alert ───────────────────────────────────────────────────────
type AlertVariant = "success" | "error" | "warning" | "info";

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

const alertVariants: Record<AlertVariant, string> = {
  success: "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-300",
  error: "bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300",
  warning: "bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-300",
  info: "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300",
};

const alertIcons: Record<AlertVariant, string> = {
  success: "✓",
  error: "✕",
  warning: "⚠",
  info: "ℹ",
};

export function Alert({ variant = "info", title, children, dismissible, onDismiss, className }: AlertProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className={cn("flex items-start gap-3 p-4 rounded-xl border", alertVariants[variant], className)}>
      <span className="mt-0.5 text-sm font-bold shrink-0">{alertIcons[variant]}</span>
      <div className="flex-1 min-w-0">
        {title && <p className="text-sm font-semibold">{title}</p>}
        <div className="text-sm opacity-90">{children}</div>
      </div>
      {dismissible && (
        <button
          onClick={() => {
            setDismissed(true);
            onDismiss?.();
          }}
          className="p-0.5 rounded hover:bg-black/10 transition-colors shrink-0"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      )}
    </div>
  );
}

// ─── Switch ──────────────────────────────────────────────────────
interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export function Switch({ checked, onChange, label, description, disabled }: SwitchProps) {
  return (
    <label className={cn(
      "flex items-center gap-3 cursor-pointer",
      disabled && "opacity-50 cursor-not-allowed",
    )}>
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
          disabled={disabled}
          className="sr-only peer"
        />
        <div className={cn(
          "w-11 h-6 rounded-full transition-colors",
          checked ? "bg-brand-600" : "bg-surface-300 dark:bg-surface-600",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/50 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white dark:peer-focus-visible:ring-offset-gray-900",
        )}>
          <div className={cn(
            "w-5 h-5 bg-white rounded-full shadow-sm transition-transform",
            checked ? "translate-x-[22px]" : "translate-x-0.5",
            "mt-0.5",
          )} />
        </div>
      </div>
      {(label || description) && (
        <div>
          {label && <p className="text-sm font-medium text-surface-700 dark:text-surface-300">{label}</p>}
          {description && <p className="text-xs text-surface-400 dark:text-surface-500">{description}</p>}
        </div>
      )}
    </label>
  );
}

// ─── Skeleton ────────────────────────────────────────────────────
interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
  count?: number;
}

export function Skeleton({ className, variant = "text", width, height, count = 1 }: SkeletonProps) {
  const baseClass = "bg-gradient-to-r from-surface-200 via-surface-300/60 to-surface-200 dark:from-gray-800 dark:via-gray-700/60 dark:to-gray-800 bg-[length:200%_100%] animate-shimmer rounded";

  const variantClass = variant === "circular" ? "rounded-full" : variant === "text" ? "rounded-md h-4" : "rounded-lg";

  const style: React.CSSProperties = {
    width: width ?? (variant === "circular" ? 40 : "100%"),
    height: height ?? (variant === "text" ? 16 : variant === "circular" ? 40 : 100),
  };

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(baseClass, variantClass, className)}
          style={style}
          aria-hidden="true"
        />
      ))}
    </>
  );
}

// ─── Spinner ─────────────────────────────────────────────────────
interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const spinnerSizes: Record<string, string> = {
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-8 h-8",
};

export function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <svg
      className={cn("animate-spin text-brand-600 dark:text-brand-400", spinnerSizes[size], className)}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

// ─── Separator ───────────────────────────────────────────────────
interface SeparatorProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
}

export function Separator({ className, orientation = "horizontal" }: SeparatorProps) {
  return (
    <div
      className={cn(
        orientation === "horizontal"
          ? "w-full border-t border-surface-200 dark:border-surface-700"
          : "h-full border-l border-surface-200 dark:border-surface-700",
        className,
      )}
      role="separator"
    />
  );
}

// ─── Checkbox ────────────────────────────────────────────────────
interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({ checked, onChange, label, disabled, className }: CheckboxProps) {
  return (
    <label className={cn(
      "flex items-center gap-2.5 cursor-pointer",
      disabled && "opacity-50 cursor-not-allowed",
      className,
    )}>
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
          disabled={disabled}
          className="sr-only peer"
        />
        <div className={cn(
          "w-[18px] h-[18px] rounded-md border-2 transition-all",
          checked
            ? "bg-brand-600 border-brand-600"
            : "bg-white dark:bg-gray-900 border-surface-300 dark:border-surface-600",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500/50 peer-focus-visible:ring-offset-2",
          !disabled && "hover:border-brand-400",
        )}>
          {checked && (
            <svg className="w-full h-full text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
      </div>
      {label && <span className="text-sm text-surface-700 dark:text-surface-300 select-none">{label}</span>}
    </label>
  );
}
