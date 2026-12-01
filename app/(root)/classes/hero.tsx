"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import type { ClassItem } from "./class-item";

const formatSessionDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

const Hero = ({ item, index }: { item: ClassItem; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);
  const firstSession = item.sessions?.[0];
  const sessionDate = firstSession ? new Date(firstSession.start) : null;
  const month = sessionDate?.toLocaleDateString('en-US', { month: 'short' }) || 'TBD';
  const day = sessionDate?.getDate().toString() || 'TBD';
  const time = sessionDate ? sessionDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : 'TBD';
  const layoutId = `${index}`;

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
    <section className="w-full min-h-screen flex items-end justify-start px-6 py-16 snap-start snap-always  overflow-hidden relative z-0">
      <motion.div
        className="hidden md:block absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${item.image})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center', backgroundAttachment: 'fixed', backgroundSize: 'cover' }}
      />

      {!expanded && (
        <motion.div
          layoutId={layoutId}
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.6 }}
          viewport={{ amount: 0.5, once: true }}
          onClick={() => setExpanded(true)}
          className="w-1/2 h-full bg-tcgreen rounded-3xl border-6 border-tcgreen-dark long-shadow-dark-green flex flex-rows items-stretch overflow-hidden z-10 cursor-pointer"
        >
          <div className="md:w-56 px-8 py-10 bg-tcgreen-dark flex flex-col justify-center items-center gap-6 shrink-0">
            <div className="flex flex-col items-center">
              <div className="text-center text-tcgreen text-4xl md:text-5xl font-bold font-['Montserrat']">
                {month === 'TBD' ? '' : month}
              </div>
              <div className="text-center text-tcgreen text-7xl md:text-8xl font-black font-['Montserrat']">
                {day}
              </div>
            </div>
            <div className="text-center text-tcgreen text-lg font-semibold font-['Montserrat']">
              {time === 'TBD' ? '' : time}
            </div>
          </div>
          <div className="flex-1 px-8 py-10 md:px-12 flex flex-col justify-center items-start gap-8">
            <div className="flex flex-col items-start gap-2">
              <div className="text-tcgreen-dark text-4xl md:text-5xl font-bold font-['Montserrat'] leading-12">
                {item.title}
              </div>
              <div className="text-tcgreen-dark text-base md:text-lg font-normal font-['Geist'] leading-6">
                {item.description}
              </div>
            </div>
            <div className="flex justify-start items-start gap-10">
              <div className="flex flex-col justify-center items-center gap-0.5">
                <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                  Price
                </div>
                <div className="text-center text-tcgreen-dark text-2xl font-bold font-['Montserrat']">
                  {item.price}
                </div>
              </div>
              <div className="flex flex-col justify-center items-center gap-0.5">
                <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                  Sessions
                </div>
                <div className="text-center text-tcgreen-dark text-2xl font-bold font-['Montserrat']">
                  {item.session_count}
                </div>
              </div>
              <div className="flex flex-col justify-center items-center gap-0.5">
                <div className="text-center text-tcgreen-dark text-sm font-medium font-['Montserrat']">
                  Level
                </div>
                <div className="text-center text-tcgreen-dark text-2xl font-bold font-['Montserrat']">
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
            onClick={(e) => {
              if (e.target === e.currentTarget) setExpanded(false);
            }}
            className="fixed inset-0 z-50 flex items-end justify-start bg-black/60 backdrop-blur-sm p-6 overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close details"
              className="fixed top-1/3 right-32 z-80 w-10 h-10 flex items-center justify-center rounded-full bg-tcgreen-dark text-tcgreen text-2xl font-bold font-['Montserrat'] hover:opacity-80 hover:cursor-pointer"
            >
              &times;
            </button>
            <motion.div
              layoutId={layoutId}
              className="relative bg-tcgreen rounded-3xl border-6 border-tcgreen-dark long-shadow-dark-green flex flex-col md:flex-row overflow-hidden w-full max-w-5xl max-h-[90vh] overflow-y-auto"
            >
              <div className="md:w-56 px-8 py-10 bg-tcgreen-dark flex flex-row md:flex-col justify-between md:justify-center items-center gap-6 shrink-0">
                <div className="flex flex-col items-center">
                  <div className="text-center text-tcgreen text-6xl font-bold font-['Montserrat']">
                    {month === 'TBD' ? '' : month}
                  </div>
                  <div className="text-center text-tcgreen text-9xl font-black font-['Montserrat']">
                    {day}
                  </div>
                </div>
                <div className="text-center text-tcgreen text-4xl font-semibold font-['Montserrat']">
                  {time === 'TBD' ? '' : time}
                </div>
              </div>
              <div className="flex-1 px-8 py-10 md:px-12 flex flex-col justify-start items-start gap-6">
                <div className="flex flex-col items-start gap-1">
                  <div className="text-tcgreen-dark text-2xl md:text-3xl font-bold font-['Montserrat'] leading-9">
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
    </section>
  );
};

export default Hero;
