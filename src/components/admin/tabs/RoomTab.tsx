'use client';

import React, { useState } from 'react';
import { useDraft } from '@/context/DraftContext';
import { MediaUploader } from '../MediaUploader';
import type { RoomCategory, RoomMentorItem } from '@/types/database';

const CATEGORIES: RoomCategory[] = ['Founders', 'Academics', 'Tech'];

export function RoomTab() {
  const { roomMentors, updateRoomMentor, addRoomMentor, removeRoomMentor } = useDraft();
  const [filterCategory, setFilterCategory] = useState<'All' | RoomCategory>('All');
  const [selectedId, setSelectedId] = useState<string | null>(roomMentors[0]?.id ?? null);

  const filteredMentors =
    filterCategory === 'All'
      ? roomMentors
      : roomMentors.filter((m) => m.category === filterCategory);

  const activeMentor =
    filteredMentors.find((m) => m.id === selectedId) ||
    filteredMentors[0] ||
    roomMentors[0];

  const handleAddCard = () => {
    const defaultCat: RoomCategory = filterCategory === 'All' ? 'Founders' : filterCategory;
    const newMentor: RoomMentorItem = {
      id: `room-mentor-${Date.now()}`,
      category: defaultCat,
      name: 'Name Surname',
      role: 'Role, company or institution',
      image_url: null,
      sort_order: roomMentors.length + 1,
      is_published: true,
    };
    addRoomMentor(newMentor);
    setSelectedId(newMentor.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl text-[#19181D]">Be in the Room</h2>
          <p className="text-xs text-[#5D5B62] font-sans">
            Manage the Founders, Academics, and Tech cards shown in the &quot;Be in the Room&quot; section.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddCard}
          className="px-3 py-1.5 bg-[#FE6500] text-[#19181D] font-sans font-semibold text-xs border border-[#19181D] hover:shadow-[2px_2px_0px_#19181D] flex-none"
        >
          + Add Card
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex gap-1.5 flex-wrap">
        {(['All', ...CATEGORIES] as const).map((cat) => {
          const count =
            cat === 'All'
              ? roomMentors.length
              : roomMentors.filter((m) => m.category === cat).length;
          const isActive = filterCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors ${
                isActive
                  ? 'bg-[#FE6500] text-[#19181D] border-[#19181D] font-semibold'
                  : 'bg-white text-[#5D5B62] border-[#19181D]/25 hover:border-[#19181D] hover:text-[#19181D]'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Card Selector Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-[#19181D]/15">
        {filteredMentors.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedId(m.id)}
            className={`px-3 py-1.5 text-xs font-sans font-medium whitespace-nowrap border transition-all ${
              activeMentor?.id === m.id
                ? 'bg-[#19181D] text-[#F5EFE3] border-[#19181D]'
                : 'bg-[#F5EFE3] text-[#19181D] border-[#19181D]/30 hover:border-[#19181D]'
            }`}
          >
            <span className="opacity-60 mr-1.5 text-[10px] font-mono uppercase">{m.category}</span>
            {m.name || 'Untitled'}
          </button>
        ))}
      </div>

      {activeMentor ? (
        <div className="space-y-4 bg-[#F5EFE3] p-4 border border-[#19181D]/20">
          <div className="flex justify-between items-center pb-2 border-b border-[#19181D]/10">
            <span className="text-xs font-mono font-semibold uppercase text-[#5D5B62]">
              Editing: {activeMentor.name}
            </span>
            <button
              type="button"
              onClick={() => {
                if (confirm(`Delete card "${activeMentor.name}"?`)) {
                  removeRoomMentor(activeMentor.id);
                  const remaining = roomMentors.filter((m) => m.id !== activeMentor.id);
                  setSelectedId(remaining[0]?.id ?? null);
                }
              }}
              className="text-xs text-red-600 font-sans hover:underline"
            >
              Delete Card
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-sans font-semibold uppercase text-[#19181D]">
              Category
            </label>
            <select
              value={activeMentor.category}
              onChange={(e) =>
                updateRoomMentor(activeMentor.id, { category: e.target.value as RoomCategory })
              }
              className="w-full px-3 py-2 bg-white border border-[#19181D] text-sm font-sans outline-none focus:border-[#FE6500]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-sans font-semibold uppercase text-[#19181D]">
              Title / Name
            </label>
            <input
              type="text"
              value={activeMentor.name}
              onChange={(e) => updateRoomMentor(activeMentor.id, { name: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-[#19181D] text-sm font-sans outline-none focus:border-[#FE6500]"
              placeholder="e.g. Academia or Founder Name"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-sans font-semibold uppercase text-[#19181D]">
              Subtitle / Role
            </label>
            <input
              type="text"
              value={activeMentor.role}
              onChange={(e) => updateRoomMentor(activeMentor.id, { role: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-[#19181D] text-sm font-sans outline-none focus:border-[#FE6500]"
              placeholder="e.g. Founder, SaaS company"
            />
          </div>

          <div className="space-y-2 pt-2 border-t border-[#19181D]/10">
            <MediaUploader
              label="Card Image (Leave empty for brand SVG avatar)"
              accept="image/*"
              folder="room"
              currentUrl={activeMentor.image_url ?? undefined}
              onUploadComplete={(url) => updateRoomMentor(activeMentor.id, { image_url: url })}
            />
            {activeMentor.image_url && (
              <button
                type="button"
                onClick={() => updateRoomMentor(activeMentor.id, { image_url: null })}
                className="text-xs font-sans text-[#5D5B62] hover:text-red-600 underline"
              >
                Clear image (revert to SVG portrait fallback)
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-6 bg-[#F5EFE3] border border-[#19181D]/20 text-center text-xs text-[#5D5B62] font-sans">
          No cards in this category yet. Click &quot;+ Add Card&quot; above to create one.
        </div>
      )}
    </div>
  );
}
