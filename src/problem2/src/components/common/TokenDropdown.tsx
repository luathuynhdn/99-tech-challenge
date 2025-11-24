import { twMerge } from "tailwind-merge";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";

import LazyImage from "./LazyImage";
import type { Token } from "@models/tokenModel";
import DefaultToken from "@assets/DefaultToken.svg";

type DropdownProps = {
  tokens: Token[];
  selected?: string | number;
  onSelect: (id: string | number) => void;
  label?: string;
  loading?: boolean;
  error?: string;
};

const TokenDropdown: React.FC<DropdownProps> = ({
  tokens,
  selected,
  onSelect,
  label,
  loading,
  error,
}) => {
  const [focus, setFocus] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [dropdownPosition, setDropdownPosition] = useState<{
    top: number;
    left: number;
    width: number;
  }>({ top: 0, left: 0, width: 0 });

  const selectRef = useRef<HTMLDivElement | null>(null);
  const dropDownContainerRef = useRef<HTMLDivElement | null>(null);

  const selectedToken = tokens.find((t) => t.id === selected);

  const onClose = () => {
    setOpen(false);
    setTimeout(() => {
      setQuery("");
      setFocus(false);
    }, 150);
  };

  const onClickItem = (id: string | number) => {
    onSelect(id);
    onClose();
  };

  // Click outside to close
  useEffect(() => {
    function handlePointerDown(e: PointerEvent) {
      if (
        dropDownContainerRef.current &&
        !dropDownContainerRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    }
    if (open) {
      document.addEventListener("pointerdown", handlePointerDown);
      return () =>
        document.removeEventListener("pointerdown", handlePointerDown);
    }
  }, [open]);

  // Update dropdown position
  useEffect(() => {
    if (focus && selectRef.current) {
      setTimeout(() => {
        const rect = selectRef.current!.getBoundingClientRect();

        setDropdownPosition({
          top: rect.bottom + window.scrollY,
          left: rect.left + window.scrollX,
          width: rect.width,
        });
        setOpen(true);
      }, 150);
    }
  }, [focus]);

  return (
    <div
      ref={(elRef) => {
        if (elRef) {
          const rect = elRef.getBoundingClientRect();

          setDropdownPosition({
            top: rect.bottom,
            left: rect.left + window.scrollX,
            width: rect.width,
          });
          selectRef.current = elRef;
        }
      }}
      className="relative w-full min-w-40 flex flex-col gap-1"
      tabIndex={0}
    >
      <div className="text-sm font-semibold text-gray-700">{label}</div>
      {/* Selector */}
      <button
        type="button"
        onClick={() => setFocus((x) => !x)}
        className={twMerge(
          `w-full min-w-40 flex items-center gap-2 relative
          px-3 py-2 rounded-xl bg-white shadow-sm border cursor-pointer
          border-gray-300 hover:border-indigo-400 transition`,
          focus ? "border-indigo-400" : "",
          loading
            ? `before:animate-pulse before:content-[''] before:bg-slate-300 
          before:inset-0 before:w-full before:absolute before:z-10 before:rounded-xl`
            : ""
        )}
        disabled={loading}
      >
        <LazyImage
          src={selectedToken?.iconUrl}
          className="w-6 h-6 rounded-full"
          alt="token"
          apiLoading={loading}
          fallbackSrc={DefaultToken}
        />
        <span className="font-medium text-sm">
          {selectedToken?.symbol ?? "Select"}
        </span>
        <span
          className={`ml-auto text-gray-400 transition-transform ${
            focus ? "rotate-180" : "rotate-0"
          }`}
        >
          ▾
        </span>
      </button>

      <p className="text-xs text-red-500 font-medium min-h-6">{error}</p>

      {/* Render dropdown using portal */}
      {focus &&
        createPortal(
          <div
            className={`bg-white border shadow-xl rounded-xl overflow-hidden z-50 transition-all duration-200 origin-top ${
              open
                ? "scale-100 opacity-100"
                : "scale-95 opacity-0 pointer-events-none"
            }`}
            style={{
              position: "absolute",
              top: dropdownPosition.top - 24, // 1 rem
              left: dropdownPosition.left,
              width: dropdownPosition.width,
            }}
            ref={dropDownContainerRef}
            key={label}
          >
            {/* Search box */}
            <div className="p-2 border-b bg-gray-50">
              <input
                type="text"
                placeholder="Search token..."
                className="w-full px-3 py-2 rounded-lg border text-sm focus:ring-2 focus:ring-indigo-400"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                ref={(elRef) => {
                  if (open && elRef) {
                    elRef.focus();
                  }
                }}
              />
            </div>

            <div className="max-h-60 overflow-auto p-2">
              {tokens.filter((t) =>
                t.symbol.toLowerCase().includes(query.toLowerCase())
              ).length === 0 && (
                <div className="text-center text-gray-500 text-sm py-3">
                  No tokens found
                </div>
              )}

              {tokens
                .filter((t) =>
                  t.symbol.toLowerCase().includes(query.toLowerCase())
                )
                .map((t, idx) => (
                  <div
                    key={t.id}
                    className={twMerge(
                      `flex items-center gap-3 p-2 rounded-lg cursor-pointer 
                      hover:bg-indigo-50 transition focus:bg-indigo-300 focus:outline-none`,
                      selectedToken?.id === t.id
                        ? "bg-indigo-100 hover:bg-indigo-200"
                        : ""
                    )}
                    ref={(elRef) => {
                      if (t.id === selectedToken?.id && elRef && !open) {
                        elRef.scrollIntoView();
                      }
                    }}
                    onClick={() => {
                      onClickItem(t.id);
                    }}
                    onKeyDown={(e) => {
                      e.preventDefault();

                      if (e.key === "Enter") onClickItem(t.id);

                      const parent = (e.target as HTMLElement).parentElement;
                      if (!parent) return;

                      const children = Array.from(parent.children); // get all children
                      const currentIndex = children.indexOf(
                        e.target as HTMLElement
                      );

                      if (e.key === "Tab" || e.key === "ArrowDown") {
                        // Move focus to next child, wrap around
                        const nextIndex = (currentIndex + 1) % children.length;
                        (children[nextIndex] as HTMLElement)?.focus();
                      }

                      if (e.key === "ArrowUp") {
                        // Move focus to next child, wrap around
                        const nextIndex = (currentIndex - 1) % children.length;
                        (children[nextIndex] as HTMLElement)?.focus();
                      }
                    }}
                    tabIndex={idx}
                    title={`${t.currency} at ${t.date?.format(
                      "YYYY-MM-DD HH:mm"
                    )}`}
                  >
                    <LazyImage
                      src={t.iconUrl}
                      className="w-6 h-6 rounded-full"
                      alt={t.symbol}
                      fallbackSrc={DefaultToken}
                    />
                    <span className="font-medium text-sm">{t.symbol}</span>
                  </div>
                ))}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default TokenDropdown;
