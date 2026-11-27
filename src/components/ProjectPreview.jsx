import { CalendarCheck2, Film, KeyRound, QrCode, Users } from "lucide-react";

export function ProjectPreview({ project }) {
  if (project.previewType === "image" && project.image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EEE8DD] border border-[#DED7CC] p-3 sm:p-5 flex items-center justify-center">
        <div className="relative w-full h-full overflow-hidden rounded-xl border border-[#302820]/10 shadow-sm bg-[#111116]">
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#302820]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#EEE8DD] border border-[#DED7CC] p-5 sm:p-7 flex flex-col justify-between select-none">
      {/* Subtle Architectural Frame */}
      <div className="relative w-full h-full rounded-xl bg-[#F8F5EF] border border-[#DED7CC] p-4 sm:p-6 flex flex-col justify-between shadow-sm transition-transform duration-500 ease-out group-hover:scale-[1.015]">
        {project.previewType === "venue" && (
          <>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DED7CC]">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B77B63]">
                <CalendarCheck2 className="w-3.5 h-3.5" />
                MVC · Session Auth
              </span>
              <span className="font-mono text-[11px] text-[#81776D]">
                /bookings/approve
              </span>
            </div>
            <div className="space-y-2.5 my-auto py-2">
              {[
                {
                  name: "Main Auditorium",
                  slot: "10:00 – 13:00",
                  status: "Approved",
                  badge: "bg-[#EEE8DD] text-[#302820] border-[#DED7CC]",
                },
                {
                  name: "Seminar Hall B",
                  slot: "14:00 – 16:30",
                  status: "Pending",
                  badge: "bg-[#B77B63]/15 text-[#8E5740] border-[#B77B63]/30",
                },
                {
                  name: "Innovation Lab",
                  slot: "Maintenance Window",
                  status: "Blocked",
                  badge: "bg-[#F8F5EF] text-[#81776D] border-[#DED7CC]",
                },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#FAF7F2] border border-[#DED7CC]"
                >
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-[#302820]">
                      {row.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#81776D]">
                      {row.slot}
                    </p>
                  </div>
                  <span
                    className={`font-sans text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full border ${row.badge}`}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {project.previewType === "showtime" && (
          <>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DED7CC]">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B77B63]">
                <Film className="w-3.5 h-3.5" />
                TVMaze REST API
              </span>
              <span className="font-mono text-[11px] text-[#81776D]">
                /shows/:id?embed=cast
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 my-auto py-2">
              {[
                { genre: "Sci-Fi", rating: "8.7", role: "Series" },
                { genre: "Drama", rating: "8.9", role: "Cast" },
                { genre: "Mystery", rating: "8.4", role: "Filter" },
              ].map((card) => (
                <div
                  key={card.genre}
                  className="rounded-xl bg-[#FAF7F2] border border-[#DED7CC] p-3 flex flex-col justify-between h-28 sm:h-32 transition-transform duration-300 group-hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-2 h-2 rounded-full bg-[#B77B63]" />
                    <span className="font-mono text-[11px] text-[#302820]">
                      ★ {card.rating}
                    </span>
                  </div>
                  <div>
                    <div className="h-1.5 w-4/5 rounded-full bg-[#DED7CC] mb-2" />
                    <p className="font-display italic text-xs text-[#302820]">
                      {card.genre}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-[#81776D]">
                      {card.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {project.previewType === "crm360" && (
          <>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DED7CC]">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B77B63]">
                <KeyRound className="w-3.5 h-3.5" />
                JWT + Bcrypt
              </span>
              <span className="font-mono text-[11px] text-[#81776D]">
                Express 5 · Mongoose
              </span>
            </div>
            <div className="rounded-xl bg-[#FAF7F2] border border-[#DED7CC] p-4 font-mono text-[11px] sm:text-xs space-y-2.5 my-auto">
              <div className="flex items-center justify-between text-[#302820]">
                <span>
                  <span className="text-[#B77B63] font-semibold">POST</span>{" "}
                  /api/auth/register
                </span>
                <span className="text-[#81776D]">201 Created</span>
              </div>
              <div className="h-px bg-[#DED7CC]/70" />
              <div className="flex items-center justify-between text-[#302820]">
                <span>
                  <span className="text-[#B77B63] font-semibold">POST</span>{" "}
                  /api/auth/login
                </span>
                <span className="text-[#81776D]">JWT · 7d</span>
              </div>
              <div className="h-px bg-[#DED7CC]/70" />
              <div className="flex items-center justify-between text-[#302820]">
                <span>
                  <span className="text-[#302820] font-semibold">GET</span>{" "}
                  /api/customers
                </span>
                <span className="text-[#81776D]">200 OK</span>
              </div>
              <div className="h-px bg-[#DED7CC]/70" />
              <div className="flex items-center justify-between text-[#302820]">
                <span>
                  <span className="text-[#81776D] font-semibold">DEL</span>{" "}
                  /api/customers/:id
                </span>
                <span className="text-[#81776D]">200 OK</span>
              </div>
            </div>
          </>
        )}

        {project.previewType === "qrcode" && (
          <>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DED7CC]">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B77B63]">
                <QrCode className="w-3.5 h-3.5" />
                ISO/IEC 18004
              </span>
              <span className="font-mono text-[11px] text-[#81776D]">
                Zero Dependencies
              </span>
            </div>
            <div className="flex items-center gap-5 sm:gap-7 my-auto py-2">
              <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl bg-white border border-[#DED7CC] p-2.5 grid grid-cols-5 grid-rows-5 gap-1 shadow-sm">
                {[
                  1, 1, 1, 0, 1,
                  1, 0, 1, 1, 0,
                  1, 1, 1, 0, 1,
                  0, 1, 0, 1, 1,
                  1, 0, 1, 1, 1,
                ].map((cell, idx) => (
                  <span
                    key={idx}
                    className={
                      cell ? "bg-[#302820] rounded-[1px]" : "bg-transparent"
                    }
                  />
                ))}
              </div>
              <div className="space-y-2 text-xs sm:text-sm">
                <p className="text-[#81776D]">
                  Error Correction:{" "}
                  <span className="font-medium text-[#302820]">
                    Reed-Solomon M
                  </span>
                </p>
                <p className="text-[#81776D]">
                  Renderer:{" "}
                  <span className="font-medium text-[#302820]">
                    HTML5 Canvas
                  </span>
                </p>
                <p className="text-[#81776D]">
                  Output:{" "}
                  <span className="font-medium text-[#B77B63]">
                    Client-Side PNG
                  </span>
                </p>
              </div>
            </div>
          </>
        )}

        {project.previewType === "ems" && (
          <>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DED7CC]">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B77B63]">
                <Users className="w-3.5 h-3.5" />
                Team MERN · Backend PRs
              </span>
              <span className="font-mono text-[11px] text-[#302820]">
                Live on Vercel
              </span>
            </div>
            <div className="rounded-xl bg-[#FAF7F2] border border-[#DED7CC] p-4 space-y-3 my-auto">
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#302820] font-medium">
                    PR #12 · CastError Guard
                  </span>
                  <span className="text-[#B77B63]">Merged</span>
                </div>
                <p className="mt-1 text-xs text-[#81776D]">
                  Graceful HTTP 400 recovery for malformed MongoDB ObjectIds.
                </p>
              </div>
              <div className="h-px bg-[#DED7CC]" />
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#302820] font-medium">
                    PR #13 · JSON 404 Handler
                  </span>
                  <span className="text-[#B77B63]">Merged</span>
                </div>
                <p className="mt-1 text-xs text-[#81776D]">
                  Consistent structured JSON error envelopes on unmatched routes.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
