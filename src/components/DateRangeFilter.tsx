import { Calendar, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const options = [
  { id: "all", label: "All time" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
  { id: "90d", label: "Last 90 days" },
];

export function DateRangeFilter() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(options[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        className="flex w-48 items-center justify-between rounded-md bg-gray-100 px-3 py-2"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="flex items-center gap-2 text-xs font-semibold text-gray-800">
          <Calendar size={14} />
          {selected.label}
        </span>
        <ChevronDown size={16} />
      </button>

      {open ? (
        <div className="absolute left-0 top-full z-20 mt-1 w-48 rounded-md border border-gray-200 bg-gray-50 p-1 shadow-lg">
          {options.map((item) => (
            <button
              key={item.id}
              className="w-full rounded px-2 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-gray-100"
              onClick={() => {
                setSelected(item);
                setOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
