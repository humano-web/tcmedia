"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { ClassItem } from "./class-item";

const formatSessionDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

const Card = ({ item, index }: { item: ClassItem; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);
  const firstSession = item.sessions?.[0];
  const sessionDate = firstSession ? new Date(firstSession.start) : null;
  const month = sessionDate?.toLocaleDateString('en-US', { month: 'short' }) || 'TBD';
  const day = sessionDate?.getDate().toString() || 'TBD';
  const time = sessionDate ? sessionDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : 'TBD';
  const layoutId = `class-card-${item.id}`;

  useEffect(() => {
    setPortalContainer(document.body);
  }, []);

  // Close on Escape and lock body scroll while the expanded view is open.
  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    document.addEventListener('keydown', onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [expanded]);

  return (
    <>
      {!expanded && (
        <motion.div
          layoutId={layoutId}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          viewport={{ amount: 0.4, once: true }}
          onClick={() => setExpanded(true)}
          className="bg-tcgreen rounded-xl border-4 border-tcgreen-dark long-shadow-dark-green flex flex-col overflow-hidden h-fit cursor-pointer"
        >
          <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b-4 border-tcgreen-dark">
            <Image
              src={item.image}
              alt={`${item.title} class in session`}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
              preload
            />
          </div>
          <div className="px-6 py-4 bg-tcgreen-dark flex flex-row md:flex-col justify-between md:justify-center items-center gap-4">
            <div className="flex flex-col items-center">
              <div className="text-center text-tcgreen text-2xl font-bold font-['Montserrat']">
                {month === 'TBD' ? '' : month}
              </div>
              <div className="text-center text-tcgreen text-4xl font-black font-['Montserrat']">
                {day}
              </div>
            </div>
            <div className="text-center text-tcgreen text-sm font-semibold font-['Montserrat']">
              {time === 'TBD' ? '' : time}
            </div>
          </div>
          <div className="flex-1 px-6 py-4 flex flex-col justify-start items-start gap-4">
            <div className="flex flex-col items-start gap-1">
              <div className="text-tcgreen-dark text-xl font-bold font-['Montserrat'] leading-7">
                {item.title}
              </div>
              <div className="text-tcgreen-dark text-sm font-normal font-['Geist']">
                {item.description}
              </div>
            </div>
            <div className="flex justify-start items-start gap-6">
              <div className="flex flex-col justify-center items-center gap-0.5">
                <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                  Price
                </div>
                <div className="text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']">
                  {item.price}
                </div>
              </div>
              <div className="flex flex-col justify-center items-center gap-0.5">
                <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                  Sessions
                </div>
                <div className="text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']">
                  {item.session_count}
                </div>
              </div>
              <div className="flex flex-col justify-center items-center gap-0.5">
                <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                  Level
                </div>
                <div className="text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']">
                  {item.ages}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {portalContainer && createPortal(
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpanded(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
          >
            <motion.div
              layoutId={layoutId}
              onClick={(e) => e.stopPropagation()}
              className="bg-tcgreen rounded-xl border-4 border-tcgreen-dark long-shadow-dark-green flex flex-col overflow-hidden w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b-4 border-tcgreen-dark">
                <Image
                  src={item.image}
                  alt={`${item.title} class in session`}
                  fill
                  sizes="(min-width: 1280px) 50vw, 100vw"
                  className="object-cover"
                  preload
                />
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Close details"
                  className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-tcgreen-dark text-tcgreen text-xl font-bold font-['Montserrat'] hover:opacity-80"
                >
                  &times;
                </button>
              </div>
              <div className="px-6 py-4 bg-tcgreen-dark flex flex-row md:flex-col justify-between md:justify-center items-center gap-4">
                <div className="flex flex-col items-center">
                  <div className="text-center text-tcgreen text-2xl font-bold font-['Montserrat']">
                    {month === 'TBD' ? '' : month}
                  </div>
                  <div className="text-center text-tcgreen text-4xl font-black font-['Montserrat']">
                    {day}
                  </div>
                </div>
                <div className="text-center text-tcgreen text-sm font-semibold font-['Montserrat']">
                  {time === 'TBD' ? '' : time}
                </div>
              </div>
              <div className="flex-1 px-6 py-6 flex flex-col justify-start items-start gap-6">
                <div className="flex flex-col items-start gap-1">
                  <div className="text-tcgreen-dark text-2xl font-bold font-['Montserrat'] leading-7">
                    {item.title}
                  </div>
                  <div className="text-tcgreen-dark text-base font-normal font-['Geist']">
                    {item.description}
                  </div>
                </div>

                <div className="flex flex-wrap justify-start items-start gap-6">
                  <div className="flex flex-col justify-center items-center gap-0.5">
                    <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                      Price
                    </div>
                    <div className="text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']">
                      {item.price}
                    </div>
                  </div>
                  <div className="flex flex-col justify-center items-center gap-0.5">
                    <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                      Sessions
                    </div>
                    <div className="text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']">
                      {item.session_count}
                    </div>
                  </div>
                  <div className="flex flex-col justify-center items-center gap-0.5">
                    <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                      Level
                    </div>
                    <div className="text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']">
                      {item.ages}
                    </div>
                  </div>
                  {item.session_length_hours && (
                    <div className="flex flex-col justify-center items-center gap-0.5">
                      <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                        Duration
                      </div>
                      <div className="text-center text-tcgreen-dark text-xl font-bold font-['Montserrat']">
                        {item.session_length_hours}h
                      </div>
                    </div>
                  )}
                </div>

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {item.instructor && (
                    <div>
                      <div className="text-tcgreen-dark text-sm font-medium font-['Montserrat']">Instructor</div>
                      <div className="text-tcgreen-dark text-base font-bold font-['Montserrat']">{item.instructor}</div>
                    </div>
                  )}
                  {item.location && (
                    <div>
                      <div className="text-tcgreen-dark text-sm font-medium font-['Montserrat']">Location</div>
                      <div className="text-tcgreen-dark text-base font-bold font-['Montserrat']">{item.location}</div>
                    </div>
                  )}
                  {item.recurrence && (
                    <div>
                      <div className="text-tcgreen-dark text-sm font-medium font-['Montserrat']">Recurrence</div>
                      <div className="text-tcgreen-dark text-base font-bold font-['Montserrat']">{item.recurrence}</div>
                    </div>
                  )}
                  {(item.participants?.min || item.participants?.max) && (
                    <div>
                      <div className="text-tcgreen-dark text-sm font-medium font-['Montserrat']">Class Size</div>
                      <div className="text-tcgreen-dark text-base font-bold font-['Montserrat']">
                        {item.participants.min ?? '—'} - {item.participants.max ?? '—'} students
                      </div>
                    </div>
                  )}
                </div>

                {item.sessions?.length > 0 && (
                  <div className="w-full">
                    <div className="text-tcgreen-dark text-sm font-medium font-['Montserrat'] mb-1">All Sessions</div>
                    <ul className="flex flex-wrap gap-2">
                      {item.sessions.map((s) => (
                        <li
                          key={s.date}
                          className="px-3 py-1 rounded-full bg-tcgreen-dark/10 border border-tcgreen-dark text-tcgreen-dark text-xs font-semibold font-['Montserrat']"
                        >
                          {formatSessionDate(s.start)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.note && (
                  <div className="w-full text-tcgreen-dark text-sm font-normal font-['Geist'] italic">
                    {item.note}
                  </div>
                )}

                <div className="w-full flex flex-wrap items-center gap-4 pt-2">
                  {item.enroll_url && (
                    <a
                      href={item.enroll_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full bg-tcgreen-dark text-tcgreen text-sm font-bold font-['Montserrat'] hover:opacity-80"
                    >
                      Enroll Now
                    </a>
                  )}
                  {item.contact_email && (
                    <a
                      href={`mailto:${item.contact_email}`}
                      className="text-tcgreen-dark text-sm font-medium font-['Montserrat'] underline"
                    >
                      {item.contact_email}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      , portalContainer)}
    </>
  );
};

export default Card;
