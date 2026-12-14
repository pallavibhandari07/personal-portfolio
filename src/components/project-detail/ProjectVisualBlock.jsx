import {
  BookOpen,
  Bot,
  CalendarCheck2,
  Database,
  Film,
  KeyRound,
  Lock,
  QrCode,
  Search,
  Server,
  ShieldCheck,
} from "lucide-react";

function MockupShell({ headerLeft, headerRight, children }) {
  return (
    <div className="relative aspect-[1.55] w-full overflow-hidden border border-[var(--rule)] bg-[var(--surface)] p-5 sm:p-7 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between border-b border-[var(--rule)] pb-3 text-[11px] uppercase tracking-[0.14em] text-[var(--mu)]">
        <span className="text-[var(--ink)] inline-flex items-center gap-2">
          {headerLeft}
        </span>
        <span>{headerRight}</span>
      </div>
      <div className="my-auto py-3">{children}</div>
    </div>
  );
}

export function ProjectVisualBlock({ block, projectTitle }) {
  if (block.type === "image") {
    return (
      <figure className="group m-0">
        <div className="overflow-hidden border border-[var(--rule)] bg-[#11100C] p-1 sm:p-1.5">
          <img
            src={block.src}
            alt={block.caption || projectTitle}
            loading="lazy"
            className="w-full h-auto max-h-[440px] block object-contain mx-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
          />
        </div>
        {block.caption && (
          <figcaption className="mt-3 text-xs text-[var(--mu)] leading-relaxed">
            {block.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  const v = block.variant;

  return (
    <figure className="group m-0">
      <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.99]">
        {v === "venue-dashboard" && (
          <MockupShell
            headerLeft={
              <>
                <CalendarCheck2 className="w-3.5 h-3.5" />
                Venue &amp; Approval Queue
              </>
            }
            headerRight="/admin/bookings"
          >
            <div className="space-y-2.5">
              {[
                { name: "Main Auditorium", org: "Tech Summit · 10:00–13:00", state: "Approved" },
                { name: "Seminar Hall B", org: "AI Workshop · 14:00–16:30", state: "Pending Review" },
                { name: "Innovation Lab", org: "Scheduled Maintenance", state: "Blocked" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between px-4 py-3 border border-[var(--rule)] bg-[var(--bg)]"
                >
                  <div>
                    <p className="font-serif text-base sm:text-lg text-[var(--ink)]">
                      {row.name}
                    </p>
                    <p className="text-[11px] text-[var(--mu)]">{row.org}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.14em] border border-[var(--rule)] px-2.5 py-1 text-[var(--ink)]">
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
          </MockupShell>
        )}

        {v === "venue-conflict" && (
          <MockupShell
            headerLeft={
              <>
                <ShieldCheck className="w-3.5 h-3.5" />
                Conflict Engine
              </>
            }
            headerRight="bookings/conflict.ejs"
          >
            <div className="space-y-3 border border-[var(--rule)] bg-[var(--bg)] p-4 text-xs">
              <p className="uppercase tracking-[0.14em] text-[var(--mu)]">
                Overlap Detection Check
              </p>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--mu)]">Requested Slot</span>
                <span className="text-[var(--ink)]">11:00 – 13:00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--mu)]">Existing Booking</span>
                <span className="text-[var(--ink)]">10:00 – 12:30</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <p className="font-serif italic text-base text-[var(--ink)]">
                Conflict detected — prevents double booking and prompts alternative slots.
              </p>
            </div>
          </MockupShell>
        )}

        {v === "venue-mvc" && (
          <MockupShell
            headerLeft={
              <>
                <Server className="w-3.5 h-3.5" />
                MVC Architecture
              </>
            }
            headerRight="Express + Mongoose"
          >
            <div className="grid grid-cols-3 gap-2.5 text-center">
              {[
                { layer: "Routes", items: "auth, venue, booking, admin" },
                { layer: "Controllers", items: "Role guards & conflict logic" },
                { layer: "Models", items: "User, Venue, Booking" },
              ].map((col) => (
                <div
                  key={col.layer}
                  className="border border-[var(--rule)] bg-[var(--bg)] p-3 flex flex-col justify-between min-h-[120px]"
                >
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--mu)]">
                    {col.layer}
                  </span>
                  <p className="font-serif text-sm text-[var(--ink)] mt-2">
                    {col.items}
                  </p>
                </div>
              ))}
            </div>
          </MockupShell>
        )}

        {v === "showtime-catalog" && (
          <MockupShell
            headerLeft={
              <>
                <Film className="w-3.5 h-3.5" />
                ShowTime Catalog
              </>
            }
            headerRight="/shows"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between border border-[var(--rule)] bg-[var(--bg)] px-3.5 py-2 text-xs text-[var(--mu)]">
                <span className="inline-flex items-center gap-2">
                  <Search className="w-3.5 h-3.5" />
                  Search TV series...
                </span>
                <span>All · Drama · Sci-Fi · Comedy</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { genre: "Drama", rating: "8.9", runtime: "52m" },
                  { genre: "Sci-Fi", rating: "8.7", runtime: "48m" },
                  { genre: "Mystery", rating: "8.5", runtime: "45m" },
                ].map((card) => (
                  <div
                    key={card.genre}
                    className="border border-[var(--rule)] bg-[var(--bg)] p-3 flex flex-col justify-between h-28"
                  >
                    <div className="flex justify-between text-[10px] text-[var(--mu)]">
                      <span>{card.runtime}</span>
                      <span>★ {card.rating}</span>
                    </div>
                    <p className="font-serif italic text-lg text-[var(--ink)]">
                      {card.genre}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </MockupShell>
        )}

        {v === "showtime-detail" && (
          <MockupShell
            headerLeft={
              <>
                <Film className="w-3.5 h-3.5" />
                Series Detail &amp; Cast
              </>
            }
            headerRight="/shows/:id?embed=cast"
          >
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-xl text-[var(--ink)]">
                  Sanitized Synopsis &amp; Schedule
                </span>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--mu)]">
                  TVMaze API
                </span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="grid grid-cols-3 gap-2 text-[11px] text-[var(--mu)]">
                <div className="border border-[var(--rule)] p-2">Actor Portrait</div>
                <div className="border border-[var(--rule)] p-2">Character Role</div>
                <div className="border border-[var(--rule)] p-2">Network &amp; Status</div>
              </div>
            </div>
          </MockupShell>
        )}

        {v === "showtime-routes" && (
          <MockupShell
            headerLeft="React Router v7"
            headerRight="vercel.json SPA"
          >
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">/</span>
                <span className="text-[var(--mu)]">Home Landing View</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">/shows</span>
                <span className="text-[var(--mu)]">Search &amp; Genre Grid</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">/shows/:id</span>
                <span className="text-[var(--mu)]">Synopsis + Embedded Cast</span>
              </div>
            </div>
          </MockupShell>
        )}

        {v === "gita-pipeline" && (
          <MockupShell
            headerLeft={
              <>
                <BookOpen className="w-3.5 h-3.5" />
                TF-IDF Retrieval Pipeline
              </>
            }
            headerRight="rag_chatbot.py"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { step: "01", title: "PDF Extraction", desc: "pypdf extracts full text across pages" },
                { step: "02", title: "Chunk & TF-IDF", desc: "1000-char windows, 200-char overlap" },
                { step: "03", title: "Gemini Synthesis", desc: "Top-4 cosine matches sent as context" },
              ].map((item) => (
                <div
                  key={item.step}
                  className="border border-[var(--rule)] bg-[var(--bg)] p-4"
                >
                  <span className="text-[10px] text-[var(--lt)]">{item.step}</span>
                  <p className="font-serif text-lg text-[var(--ink)] mt-1">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[var(--mu)] mt-1">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </MockupShell>
        )}

        {v === "gita-scoring" && (
          <MockupShell headerLeft="Cosine Similarity" headerRight="TOP_K = 4">
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 space-y-2.5 text-xs">
              <p className="text-[var(--mu)] uppercase tracking-[0.14em]">
                Ranked Document Passages
              </p>
              <div className="h-px bg-[var(--rule)]" />
              <p className="font-serif italic text-base text-[var(--ink)]">
                TfidfVectorizer computes vector similarity between user query and PDF chunks without external vector databases.
              </p>
            </div>
          </MockupShell>
        )}

        {v === "gita-config" && (
          <MockupShell headerLeft="Environment Config" headerRight="google-genai">
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[var(--mu)]">CHUNK_SIZE</span>
                <span className="text-[var(--ink)]">1000 chars</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--mu)]">CHUNK_OVERLAP</span>
                <span className="text-[var(--ink)]">200 chars</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--mu)]">TOP_K</span>
                <span className="text-[var(--ink)]">4 passages</span>
              </div>
            </div>
          </MockupShell>
        )}

        {v === "tutor-workspace" && (
          <MockupShell
            headerLeft={
              <>
                <Bot className="w-3.5 h-3.5" />
                AI Tutor Workspace
              </>
            }
            headerRight="Streamlit · app.py"
          >
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 space-y-3">
              <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.12em] text-[var(--mu)]">
                <span className="border border-[var(--ink)] text-[var(--ink)] px-2.5 py-1">
                  Concept
                </span>
                <span className="border border-[var(--rule)] px-2.5 py-1">
                  Code Walkthrough
                </span>
                <span className="border border-[var(--rule)] px-2.5 py-1">
                  Quiz Mode
                </span>
                <span className="border border-[var(--rule)] px-2.5 py-1">
                  Revision Notes
                </span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <p className="font-serif italic text-base sm:text-lg text-[var(--ink)]">
                Conversational study sessions preserving history for follow-up questions.
              </p>
            </div>
          </MockupShell>
        )}

        {v === "tutor-modes" && (
          <MockupShell headerLeft="Teaching Modes" headerRight="tutor.py">
            <div className="grid grid-cols-2 gap-2.5">
              {[
                "Step-by-Step Concepts",
                "Line-by-Line Code",
                "Practical Examples",
                "Interactive Quizzes",
              ].map((m, i) => (
                <div
                  key={m}
                  className="border border-[var(--rule)] bg-[var(--bg)] p-3"
                >
                  <span className="text-[10px] text-[var(--lt)]">0{i + 1}</span>
                  <p className="font-serif text-sm text-[var(--ink)] mt-1">{m}</p>
                </div>
              ))}
            </div>
          </MockupShell>
        )}

        {v === "tutor-arch" && (
          <MockupShell headerLeft="Module Structure" headerRight="Python">
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">app.py</span>
                <span className="text-[var(--mu)]">Streamlit UI &amp; chat state</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">tutor.py</span>
                <span className="text-[var(--mu)]">Gemini prompt &amp; mode routing</span>
              </div>
            </div>
          </MockupShell>
        )}

        {v === "qrcode-studio" && (
          <MockupShell
            headerLeft={
              <>
                <QrCode className="w-3.5 h-3.5" />
                Zero-Dependency QR Studio
              </>
            }
            headerRight="100% Client-Side"
          >
            <div className="flex items-center gap-6 border border-[var(--rule)] bg-[var(--bg)] p-4 sm:p-5">
              <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-[var(--ink)] p-2.5 grid grid-cols-5 grid-rows-5 gap-1">
                {[
                  1, 1, 1, 0, 1,
                  1, 0, 1, 1, 0,
                  1, 1, 1, 0, 1,
                  0, 1, 0, 1, 1,
                  1, 0, 1, 1, 1,
                ].map((c, idx) => (
                  <span key={idx} className={c ? "bg-[var(--bg)]" : "bg-transparent"} />
                ))}
              </div>
              <div className="space-y-1.5 text-xs text-[var(--mu)]">
                <p className="font-serif text-lg text-[var(--ink)]">
                  ISO/IEC 18004 Matrix
                </p>
                <p>Real-time URL validation &amp; protocol checks</p>
                <p>HTML5 Canvas rendering with quiet-zone margins</p>
              </div>
            </div>
          </MockupShell>
        )}

        {v === "qrcode-pipeline" && (
          <MockupShell headerLeft="Encoding Engine" headerRight="qr.js">
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[var(--mu)]">Error Correction</span>
                <span className="text-[var(--ink)]">Level M (~15% recovery)</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--mu)]">Galois Field ECC</span>
                <span className="text-[var(--ink)]">GF(2^8) Reed-Solomon</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--mu)]">Mask Scoring</span>
                <span className="text-[var(--ink)]">8-pattern penalty evaluation</span>
              </div>
            </div>
          </MockupShell>
        )}

        {v === "qrcode-canvas" && (
          <MockupShell headerLeft="Canvas Export" headerRight="app.js">
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 text-xs space-y-2">
              <p className="font-serif italic text-base text-[var(--ink)]">
                Direct browser PNG export with zero network telemetry or third-party dependencies.
              </p>
            </div>
          </MockupShell>
        )}

        {v === "crm-endpoints" && (
          <MockupShell
            headerLeft={
              <>
                <Server className="w-3.5 h-3.5" />
                CRM360 REST Surface
              </>
            }
            headerRight="Express 5"
          >
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">POST /api/auth/register</span>
                <span className="text-[var(--mu)]">Create account (Bcrypt)</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">POST /api/auth/login</span>
                <span className="text-[var(--mu)]">Issue signed JWT (7d)</span>
              </div>
              <div className="h-px bg-[var(--rule)]" />
              <div className="flex justify-between">
                <span className="text-[var(--ink)]">GET / POST / DELETE /api/customers</span>
                <span className="text-[var(--mu)]">Customer lifecycle</span>
              </div>
            </div>
          </MockupShell>
        )}

        {v === "crm-auth" && (
          <MockupShell
            headerLeft={
              <>
                <Lock className="w-3.5 h-3.5" />
                Auth &amp; Token Flow
              </>
            }
            headerRight="authController.js"
          >
            <div className="border border-[var(--rule)] bg-[var(--bg)] p-4 text-xs space-y-2">
              <p className="text-[var(--ink)]">
                Bcrypt Password Hashing (10 salt rounds) → Signed JWT Claims (ID + Role)
              </p>
              <div className="h-px bg-[var(--rule)]" />
              <p className="text-[var(--mu)]">
                Centralized 404 fallback and structured JSON error handling.
              </p>
            </div>
          </MockupShell>
        )}

        {v === "crm-schemas" && (
          <MockupShell
            headerLeft={
              <>
                <Database className="w-3.5 h-3.5" />
                Mongoose Models
              </>
            }
            headerRight="models/"
          >
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="border border-[var(--rule)] bg-[var(--bg)] p-3">
                <p className="font-serif text-base text-[var(--ink)]">User.js</p>
                <p className="text-[var(--mu)] mt-1">name, email, password, role</p>
              </div>
              <div className="border border-[var(--rule)] bg-[var(--bg)] p-3">
                <p className="font-serif text-base text-[var(--ink)]">Customer.js</p>
                <p className="text-[var(--mu)] mt-1">name, email, phone, company, address</p>
              </div>
            </div>
          </MockupShell>
        )}
      </div>
      {block.caption && (
        <figcaption className="mt-3 text-xs text-[var(--mu)] leading-relaxed">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}
