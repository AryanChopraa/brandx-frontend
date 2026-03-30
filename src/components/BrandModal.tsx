import { useState } from "react";
import type { Brand, Platform } from "../api/types";

const platforms: Platform[] = ["youtube", "reddit", "twitter", "instagram"];

type Props = {
  open: boolean;
  onClose: () => void;
  onCreate: (payload: Omit<Brand, "id">) => Promise<void>;
};

export function BrandModal({ open, onClose, onCreate }: Props) {
  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState("https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=80&h=80&fit=crop");
  const [description, setDescription] = useState("");
  const [socialLinks, setSocialLinks] = useState<Record<Platform, string>>({
    youtube: "",
    reddit: "",
    twitter: "",
    instagram: "",
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/30 p-4">
      <div className="w-full max-w-2xl rounded-lg border border-[#E0E0E0] bg-[#F6F6F6] p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-black">Add new brand</h3>
          <button className="rounded-md border border-gray-300 px-2 py-1 text-xs font-semibold text-gray-600" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <input className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-medium" placeholder="Brand name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-medium" placeholder="Logo URL" value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} />
          <input className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-medium md:col-span-2" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          {platforms.map((platform) => (
            <input
              key={platform}
              className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-medium"
              placeholder={`${platform} link`}
              value={socialLinks[platform]}
              onChange={(e) => setSocialLinks((prev) => ({ ...prev, [platform]: e.target.value }))}
            />
          ))}
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button className="rounded-md border border-gray-300 bg-white px-4 py-2 text-xs font-semibold" onClick={onClose}>Cancel</button>
          <button
            className="rounded-md bg-black px-4 py-2 text-xs font-semibold text-white"
            onClick={async () => {
              if (!name.trim()) return;
              await onCreate({ name, logoUrl, description, socialLinks });
              setName("");
              setDescription("");
              onClose();
            }}
          >
            Add brand
          </button>
        </div>
      </div>
    </div>
  );
}
