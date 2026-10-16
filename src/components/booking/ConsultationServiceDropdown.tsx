"use client";

import React, { useState, useRef, useEffect, useMemo, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { 
  TrendingUp, 
  Settings, 
  Cpu, 
  DollarSign, 
  Users, 
  Globe, 
  GitMerge, 
  Award, 
  HelpCircle, 
  Check, 
  ChevronDown, 
  Sparkles,
  X
} from "lucide-react";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  TrendingUp,
  Settings,
  Cpu,
  DollarSign,
  Users,
  Globe,
  GitMerge,
  Award,
  HelpCircle
};

interface ConsultationServiceDropdownProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  hasError?: boolean;
}

export function ConsultationServiceDropdown({
  value,
  onChange,
  hasError = false,
}: ConsultationServiceDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [popoverRect, setPopoverRect] = useState<DOMRect | null>(null);
  const [mounted, setMounted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Ensure we're client-side for portal
  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedService = useMemo(() => {
    if (!value) return null;
    if (value === "other") {
      return {
        slug: "other",
        title: "Other / Custom Consultation Inquiry",
        shortTitle: "Bespoke Scope",
        description: "Specialized, cross-practice advisory, or preliminary exploratory assessment.",
        icon: "HelpCircle",
        deliverables: [
          "Confidential partner scoping call",
          "Custom terms of reference & proposal",
          "Cross-disciplinary advisory team alignment"
        ]
      };
    }
    return services.find((s) => s.slug === value) || null;
  }, [value]);

  const items = useMemo(() => {
    const list = [...services.map(s => ({
      slug: s.slug,
      title: s.title,
      shortTitle: s.shortTitle,
      description: s.description,
      icon: s.icon,
      deliverables: s.deliverables,
    }))];

    list.push({
      slug: "other",
      title: "Other / Custom Advisory Need",
      shortTitle: "Bespoke Scoping",
      description: "Unsure or need a tailored combination of services? We will design a custom scope during discovery.",
      icon: "HelpCircle",
      deliverables: [
        "Confidential partner scoping call",
        "Custom terms of reference & proposal",
        "Cross-disciplinary advisory team alignment"
      ]
    });

    return list;
  }, []);

  // Update popover position after open or on scroll/resize
  useLayoutEffect(() => {
    if (!isOpen || !triggerRef.current) return;
    const update = () => {
      if (triggerRef.current) {
        setPopoverRect(triggerRef.current.getBoundingClientRect());
      }
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [isOpen]);

  // Handle outside click — must check both container and portal
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const inContainer = containerRef.current?.contains(target);
      const inPopover = popoverRef.current?.contains(target);
      if (!inContainer && !inPopover) {
        handleClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleOpenToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      setActiveIndex(-1);
    } else {
      setIsOpen(true);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === "Enter" || e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      handleClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < items.length) {
        handleSelect(items[activeIndex].slug);
      }
    }
  };

  const handleSelect = (slug: string) => {
    onChange(slug);
    handleClose();
  };

  const SelectedIcon = selectedService ? (iconMap[selectedService.icon] || Sparkles) : Sparkles;

  const popoverStyle: React.CSSProperties = popoverRect
    ? {
        position: "fixed",
        top: popoverRect.bottom + 8,
        left: popoverRect.left,
        width: popoverRect.width,
        zIndex: 9999,
        maxHeight: Math.max(200, window.innerHeight - popoverRect.bottom - 20),
      }
    : { display: "none" };

  const popoverContent = (
    <div
      ref={popoverRef}
      style={popoverStyle}
      className={cn(
        "rounded-2xl overflow-hidden flex flex-col",
        "bg-card border border-border shadow-2xl ring-1 ring-black/10 dark:ring-white/10",
        "animate-in fade-in-0 zoom-in-95 duration-150"
      )}
    >
      {/* Header label */}
      <div className="px-4 pt-3 pb-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Executive Advisory Disciplines
        </span>
      </div>

      {/* Items List */}
      <div
        ref={listRef}
        className="px-2 pb-2 overflow-y-auto flex-1 space-y-0.5"
      >
        {items.map((item, index) => {
          const ItemIcon = iconMap[item.icon] || TrendingUp;
          const isSelected = value === item.slug;
          const isHighlighted = activeIndex === index;
          const isOther = item.slug === "other";

          return (
            <div
              key={item.slug}
              role="option"
              aria-selected={isSelected}
              onClick={() => handleSelect(item.slug)}
              onMouseEnter={() => setActiveIndex(index)}
              className={cn(
                "group px-2.5 py-2 rounded-lg cursor-pointer transition-all duration-150 flex items-center gap-3 relative",
                isSelected
                  ? "bg-emerald/10 border border-emerald/25"
                  : isHighlighted
                    ? "bg-secondary"
                    : "hover:bg-secondary/60",
                isOther && "mt-1 border-t border-border/60 pt-2 rounded-none rounded-b-lg"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                isSelected
                  ? "bg-emerald text-white"
                  : isOther
                    ? "bg-secondary text-gold group-hover:bg-gold/10"
                    : "bg-secondary text-primary group-hover:bg-emerald/15 group-hover:text-emerald"
              )}>
                <ItemIcon className="w-4 h-4" />
              </div>

              <div className="min-w-0 flex-1 flex items-center gap-2">
                <span className={cn(
                  "font-medium text-sm leading-tight shrink-0",
                  isSelected ? "text-emerald font-semibold" : "text-foreground group-hover:text-emerald transition-colors"
                )}>
                  {item.title}
                </span>
                <span className="text-xs text-muted-foreground truncate hidden sm:block">
                  — {item.description}
                </span>
              </div>

              <div className="shrink-0">
                {isSelected ? (
                  <div className="w-5 h-5 rounded-full bg-emerald text-white flex items-center justify-center shadow-sm">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full border border-border opacity-0 group-hover:opacity-60 flex items-center justify-center transition-opacity text-muted-foreground">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-4 py-2 bg-secondary/40 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
        <span>Use ↑↓ keys to navigate, Enter to select</span>
        <span className="font-serif italic text-gold">Ox Consults Advisory</span>
      </div>
    </div>
  );

  return (
    <div className="relative w-full space-y-3" ref={containerRef} onKeyDown={handleKeyDown}>
      {/* Hidden input for validation */}
      <input
        type="text"
        value={value}
        readOnly
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        required
      />

      {/* Trigger Button */}
      <button
        type="button"
        id="service"
        ref={triggerRef}
        onClick={handleOpenToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={cn(
          "w-full text-left rounded-xl transition-all duration-200 outline-none flex items-center justify-between p-3.5 md:p-4 group",
          "border bg-card hover:border-emerald/50 shadow-sm",
          isOpen ? "ring-2 ring-emerald/30 border-emerald shadow-md" : "border-border",
          hasError && !value && "border-destructive ring-2 ring-destructive/20"
        )}
      >
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          {selectedService ? (
            <div className="w-11 h-11 rounded-xl bg-emerald/10 text-emerald border border-emerald/20 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
              <SelectedIcon className="w-5 h-5" />
            </div>
          ) : (
            <div className="w-11 h-11 rounded-xl bg-secondary/80 text-muted-foreground border border-border/50 flex items-center justify-center shrink-0 transition-colors group-hover:text-foreground">
              <Sparkles className="w-5 h-5 text-gold" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            {selectedService ? (
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-serif font-semibold text-base text-foreground truncate">
                    {selectedService.title}
                  </span>
                  <span className="text-[11px] font-medium tracking-wide bg-emerald/10 text-emerald px-2 py-0.5 rounded-full uppercase shrink-0">
                    {selectedService.shortTitle}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground truncate hidden sm:block">
                  {selectedService.description}
                </p>
              </div>
            ) : (
              <div>
                <span className="text-base text-muted-foreground font-medium block">
                  Select a practice area
                </span>
                <span className="text-xs text-muted-foreground/70 hidden sm:block">
                  Click to explore our advisory capabilities & disciplines
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-3">
          {value && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.stopPropagation();
                  onChange("");
                }
              }}
              className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              title="Clear selection"
            >
              <X className="w-4 h-4" />
            </span>
          )}
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground transition-all duration-300",
            isOpen ? "rotate-180 bg-secondary text-foreground" : "group-hover:text-foreground"
          )}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </button>

      {/* Portal popover — renders into document.body to escape all clipping */}
      {isOpen && mounted && createPortal(popoverContent, document.body)}

      {/* Scope Preview Card */}
      {selectedService && (
        <div className="p-4 rounded-xl bg-secondary/40 border border-border/80 space-y-2 animate-in fade-in-50 duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" /> What this engagement covers
            </span>
            <span className="text-[11px] text-muted-foreground">
              Part of {selectedService.shortTitle}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {selectedService.deliverables?.slice(0, 4).map((deliverable, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-foreground/80">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald shrink-0 mt-1.5" />
                <span className="line-clamp-1">{deliverable}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
