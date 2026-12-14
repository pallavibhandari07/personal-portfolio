import { BookOpen, Bot, CalendarCheck2, Film, KeyRound, QrCode } from "lucide-react";

export function ProjectPreview({ project, compact = false }) {
  if (project.previewType === "image" && project.image) {
    return (
      <div className="relative w-full overflow-hidden bg-[#11100C] border border-[var(--rule)]">
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          loading="lazy"
          className={`w-full h-auto block object-contain mx-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
            compact ? "max-h-[210px]" : "max-h-[340px]"
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[1.6] w-full overflow-hidden bg-[var(--surface)] border border-[var(--rule)] flex flex-col justify-between select-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${
        compact ? "p-3.5" : "p-5 sm:p-6"
      }`}
    >
      {/* Subtle monochrome corner crosshair hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[var(--rule)]"
      />

      {project.previewType === "venue" && (
        <div className="relative z-10 h-full flex flex-col justify-between p-2 sm:p-4">
          <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2.5 text-[11px] uppercase tracking-[0.14em] text-[var(--mu)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
              <CalendarCheck2 className="w-3.5 h-3.5 text-[var(--mu)]" />
              MVC · Role Auth
            </span>
            <span>/bookings</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2.5 sm:gap-3.5 py-3">
            {[
              { venue: "Main Auditorium", meta: "10:00 – 13:00 · Student Org", state: "Approved" },
              { venue: "Seminar Hall B", meta: "14:00 – 16:30 · Faculty", state: "Pending" },
              { venue: "Innovation Lab", meta: "Maintenance Window · Admin", state: "Blocked" },
            ].map((item) => (
              <div
                key={item.venue}
                className="flex items-center justify-between px-3.5 py-2.5 sm:py-3 border border-[var(--rule)] bg-[var(--bg)]"
              >
                <div>
                  <p className="font-serif text-sm sm:text-base md:text-lg text-[var(--ink)]">
                    {item.venue}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-[var(--lt)]">{item.meta}</p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--mu)] border border-[var(--rule)] px-2.5 py-0.5">
                  {item.state}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-[var(--rule)] pt-2 text-[10px] uppercase tracking-[0.14em] text-[var(--lt)]">
            <span>Conflict Guard · Zero Overlap</span>
            <span>Express + MongoDB</span>
          </div>
        </div>
      )}

      {project.previewType === "showtime" && (
        <div className="relative z-10 h-full flex flex-col justify-between p-2 sm:p-3">
          <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2 text-[11px] uppercase tracking-[0.14em] text-[var(--mu)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
              <Film className="w-3.5 h-3.5 text-[var(--mu)]" />
              TVMaze API
            </span>
            <span>/shows?embed=cast</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 my-auto py-2">
            {[
              { genre: "Drama", rating: "8.9" },
              { genre: "Sci-Fi", rating: "8.7" },
              { genre: "Mystery", rating: "8.4" },
            ].map((card) => (
              <div
                key={card.genre}
                className="border border-[var(--rule)] bg-[var(--bg)] p-3 flex flex-col justify-between h-24 sm:h-28"
              >
                <div className="flex items-center justify-between text-[10px] text-[var(--mu)]">
                  <span>SERIES</span>
                  <span>★ {card.rating}</span>
                </div>
                <div>
                  <div className="h-px w-full bg-[var(--rule)] mb-2" />
                  <p className="font-serif italic text-base text-[var(--ink)]">
                    {card.genre}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.previewType === "gita" && (
        <div className="relative z-10 h-full flex flex-col justify-between p-2 sm:p-3">
          <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2 text-[11px] uppercase tracking-[0.14em] text-[var(--mu)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
              <BookOpen className="w-3.5 h-3.5 text-[var(--mu)]" />
              TF-IDF · Cosine Retrieval
            </span>
            <span>TOP_K = 4</span>
          </div>
          <div className="my-auto space-y-2.5 py-2">
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-3">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--lt)]">
                PDF Chunks → TF-IDF Matrix → Gemini Synthesis
              </p>
              <p className="mt-2 font-serif italic text-base sm:text-lg text-[var(--ink)]">
                Context-grounded answers retrieved directly from source text.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px] text-[var(--mu)]">
              <div className="border border-[var(--rule)] px-2.5 py-1.5">pypdf</div>
              <div className="border border-[var(--rule)] px-2.5 py-1.5">scikit-learn</div>
              <div className="border border-[var(--rule)] px-2.5 py-1.5">google-genai</div>
            </div>
          </div>
        </div>
      )}

      {project.previewType === "tutor" && (
        <div className="relative z-10 h-full flex flex-col justify-between p-2 sm:p-3">
          <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2 text-[11px] uppercase tracking-[0.14em] text-[var(--mu)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
              <Bot className="w-3.5 h-3.5 text-[var(--mu)]" />
              Streamlit · Gemini
            </span>
            <span>Study Modes</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto py-2">
            {[
              "Concept Walkthrough",
              "Line-by-Line Code",
              "Interactive Quizzes",
              "Revision Notes",
            ].map((mode, idx) => (
              <div
                key={mode}
                className="border border-[var(--rule)] bg-[var(--bg)] p-2.5 flex flex-col justify-between"
              >
                <span className="text-[10px] text-[var(--lt)]">
                  0{idx + 1}
                </span>
                <p className="mt-1 font-serif text-sm text-[var(--ink)]">{mode}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.previewType === "qrcode" && (
        <div className="relative z-10 h-full flex flex-col justify-between p-2 sm:p-3">
          <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2 text-[11px] uppercase tracking-[0.14em] text-[var(--mu)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
              <QrCode className="w-3.5 h-3.5 text-[var(--mu)]" />
              ISO/IEC 18004
            </span>
            <span>Zero Dependencies</span>
          </div>
          <div className="flex items-center gap-5 my-auto py-2">
            <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 bg-[var(--ink)] p-2 grid grid-cols-5 grid-rows-5 gap-0.5">
              {[
                1, 1, 1, 0, 1,
                1, 0, 1, 1, 0,
                1, 1, 1, 0, 1,
                0, 1, 0, 1, 1,
                1, 0, 1, 1, 1,
              ].map((cell, idx) => (
                <span
                  key={idx}
                  className={cell ? "bg-[var(--bg)]" : "bg-transparent"}
                />
              ))}
            </div>
            <div className="space-y-1.5 text-xs text-[var(--mu)]">
              <p>
                ECC: <span className="text-[var(--ink)]">Reed-Solomon M</span>
              </p>
              <p>
                Canvas: <span className="text-[var(--ink)]">HTML5 2D Matrix</span>
              </p>
              <p>
                Export: <span className="text-[var(--ink)]">Client-Side PNG</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {project.previewType === "crm360" && (
        <div className="relative z-10 h-full flex flex-col justify-between p-2 sm:p-3">
          <div className="flex items-center justify-between border-b border-[var(--rule)] pb-2 text-[11px] uppercase tracking-[0.14em] text-[var(--mu)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--ink)]">
              <KeyRound className="w-3.5 h-3.5 text-[var(--mu)]" />
              JWT · Bcrypt · MVC
            </span>
            <span>Express 5</span>
          </div>
          <div className="border border-[var(--rule)] bg-[var(--bg)] p-3 text-[11px] space-y-2 my-auto">
            <div className="flex justify-between text-[var(--ink)]">
              <span>POST /api/auth/register</span>
              <span className="text-[var(--lt)]">201</span>
            </div>
            <div className="h-px bg-[var(--rule)]" />
            <div className="flex justify-between text-[var(--ink)]">
              <span>POST /api/auth/login</span>
              <span className="text-[var(--lt)]">JWT</span>
            </div>
            <div className="h-px bg-[var(--rule)]" />
            <div className="flex justify-between text-[var(--ink)]">
              <span>GET /api/customers</span>
              <span className="text-[var(--lt)]">200</span>
            </div>
            <div className="h-px bg-[var(--rule)]" />
            <div className="flex justify-between text-[var(--ink)]">
              <span>DEL /api/customers/:id</span>
              <span className="text-[var(--lt)]">200</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
