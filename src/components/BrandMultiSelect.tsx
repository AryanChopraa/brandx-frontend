import { ChevronDown, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Brand } from "../api/types";

type Props = {
  brands: Brand[];
  selected: string[];
  onToggle: (brandId: string) => void;
  onDelete: (brandId: string) => void;
};

export function BrandMultiSelect({ brands, selected, onToggle, onDelete }: Props) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const allSelected = selected.length === 0 || selected.length === brands.length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex w-64 items-center justify-between rounded-md bg-gray-100 px-3 py-2"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-xs font-semibold text-gray-800">
        {allSelected ? "All brands selected" : `${selected.length} brand(s) selected`}
        </span>
        <ChevronDown size={16} />
      </button>
      {open ? (
        <div className="absolute left-0 top-full z-20 mt-1 max-h-96 w-80 overflow-auto rounded-md border border-gray-200 bg-gray-50 p-2 shadow-lg">
          {brands.map((brand) => {
            const checked = selected.length === 0 || selected.includes(brand.id);
            return (
              <div key={brand.id} className="flex items-center justify-between rounded-md p-3 hover:bg-gray-100">
                <div className="flex items-center gap-3">
                  <img src={brand.logoUrl} alt={brand.name} className="h-8 w-8 rounded-md border border-gray-200 object-cover" />
                  <span className="text-xs font-medium text-gray-800">{brand.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className={`flex h-6 w-6 items-center justify-center rounded-md border ${checked ? "border-gray-300 bg-white" : "border-gray-300 bg-white"}`}
                    onClick={() => onToggle(brand.id)}
                  >
                    <span className="text-sm leading-none">{checked ? "✓" : ""}</span>
                  </button>
                  <button className="rounded-md p-1 text-red-500 hover:bg-red-50" onClick={() => onDelete(brand.id)}>
                    <Trash2 size={12} className="mx-auto" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
