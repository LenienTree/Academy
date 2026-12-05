'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { RoomCategory, RoomMentorItem } from '@/types/database';
import { SafePreviewImage } from '@/components/admin/SafePreviewImage';

const CATEGORIES: RoomCategory[] = ['Founders', 'Academics', 'Tech'];

const DEFAULT_ROOM_MENTORS: RoomMentorItem[] = [
  {
    id: 'default-founder-1',
    category: 'Founders',
    name: 'Name Surname',
    role: 'Founder, SaaS company',
    image_url: null,
    sort_order: 1,
    is_published: true,
  },
  {
    id: 'default-academic-1',
    category: 'Academics',
    name: 'Academia',
    role: 'Conversation at Manipal Institute of Technology',
    image_url: '/assets/academia.jpg',
    sort_order: 1,
    is_published: true,
  },
  {
    id: 'default-tech-1',
    category: 'Tech',
    name: 'Name Surname',
    role: 'Senior engineer, product company',
    image_url: null,
    sort_order: 1,
    is_published: true,
  },
];

interface BeInTheRoomSectionProps {
  mentors?: RoomMentorItem[];
}

export function BeInTheRoomSection({ mentors }: BeInTheRoomSectionProps) {
  const [liftedId, setLiftedId] = useState<string | null>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeMentors = mentors && mentors.length > 0 ? mentors : DEFAULT_ROOM_MENTORS;

  // Desktop subtle opposing column parallax (matching index_2.html)
  useEffect(() => {
    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (RM) return;

    let ticking = false;
    const onScroll = () => {
      if (window.innerWidth <= 760) {
        ticking = false;
        return;
      }
      colRefs.current.forEach((col, i) => {
        if (!col || !col.parentElement) return;
        const r = col.parentElement.getBoundingClientRect();
        const d = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        col.style.setProperty('--py', `${(d * (i % 2 ? -22 : 22)).toFixed(1)}px`);
      });
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section className="sec" id="room">
      <div className="wrap">
        <div className="sec-head reveal in">
          <p className="eyebrow">The room</p>
          <h2 className="h2">Be in the Room</h2>
          <p className="lede">
            Founders, academics and engineers, in the same room as you. Touch a card to lift it.
          </p>
        </div>

        <div className="room" id="roomGrid">
          {CATEGORIES.map((category, ci) => {
            const items = activeMentors.filter((m) => m.category === category);
            return (
              <div key={category} className="rcol">
                <h3>{category}</h3>
                <div
                  className="rlist"
                  ref={(el) => {
                    colRefs.current[ci] = el;
                  }}
                >
                  {items.map((person) => {
                    const isLifted = liftedId === person.id;
                    return (
                      <figure
                        key={person.id}
                        tabIndex={0}
                        onClick={() => setLiftedId((prev) => (prev === person.id ? null : person.id))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setLiftedId((prev) => (prev === person.id ? null : person.id));
                          }
                        }}
                        className={`rcard ${isLifted ? 'lift' : ''}`}
                      >
                        <div className="rimg">
                          <SafePreviewImage
                            src={person.image_url}
                            alt={`${person.name}, ${person.role}`}
                            seedText={person.name}
                            type="avatar"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <figcaption>
                          <b>{person.name}</b>
                          <span>{person.role}</span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
