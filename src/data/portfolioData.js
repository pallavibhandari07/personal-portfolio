export const PERSONAL_INFO = {
  name: "Pallavi Bhandari",
  initials: "PB",
  role: "Computer Science & Engineering Student | AI/ML",
  degree: "B.Tech — Computer Science and Engineering (AI/ML)",
  year: "2nd Year B.Tech",
  college: "Mirai School of Technology",
  university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
  shortUniversity: "AKTU",
  expectedGraduation: "2029",
  email: "pallavibhandari072@gmail.com",
  tagline: "Turning ideas into meaningful digital experiences.",
  location: "Delhi, India",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Project" },
  { id: "about", label: "About" },
];

export const PROJECT_CATEGORIES = {
  web: {
    id: "web",
    categoryKey: "Web & Full-Stack",
    eyebrow: "I. Selected Web, Identity & Front-end",
    shortBackLabel: "Selected Web, Identity & Front-end",
    leadBeforeItalic: "I build",
    leadItalic1: "full-stack web applications",
    leadMiddle: "and interactive browser interfaces with React, Node.js, Express, and MongoDB.",
    leadItalic2: "Select a project",
    leadAfter: "to read the full case study.",
    room: "room-paper",
  },
  ai: {
    id: "ai",
    categoryKey: "AI / GenAI",
    eyebrow: "II. Selected AI & Creative Technology Projects",
    shortBackLabel: "Selected AI & Creative Technology Projects",
    leadBeforeItalic: "I explore",
    leadItalic1: "applied Generative AI",
    leadMiddle: "and Retrieval-Augmented Generation with Python, FastAPI, LangChain, Gemini, and ChromaDB.",
    leadItalic2: "Open any system",
    leadAfter: "to inspect its architecture.",
    room: "room-ink",
  },
};

export const ABOUT_CONTENT = {
  eyebrow: "III. About",
  headingLead: "Don't be shy,",
  headingAccent: "let's say hi.",
  paragraphs: [
    "Hi! I'm Pallavi.",
    "Pallavi (पल्लवी) is a Sanskrit word often associated with new leaves and fresh beginnings. I like to think there's something lovely about that — the idea that something small can grow into something meaningful.",
    "I've always been curious about how things work, how ideas take shape, and how a little imagination can turn into something real.",
    "That curiosity has led me to explore technology, experiment with code, and create things of my own. From building web experiences to exploring the possibilities of AI, I enjoy the process of learning, creating, and discovering something new along the way.",
    "For me, there's something special about starting with an idea and watching it slowly come to life.",
  ],
};

export const ABOUT_SKILLS = [
  {
    category: "Programming",
    items: ["C++", "Python", "JavaScript"],
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS", "React", "Vite", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js"],
  },
  {
    category: "AI & GenAI",
    items: ["Generative AI", "RAG", "LangChain", "Gemini API", "ChromaDB"],
  },
  {
    category: "Database & Tools",
    items: ["MongoDB", "Git", "GitHub", "Streamlit"],
  },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/pallavibhandari07",
  linkedin: "https://www.linkedin.com/in/pallavi-bhandari-8a4921380/",
  leetcode: "https://leetcode.com/u/pallavibhandari07/",
  codechef: "https://www.codechef.com/users/pallavi072",
  codeforces: "https://codeforces.com/profile/pallavibhandari072",
  email: "mailto:pallavibhandari072@gmail.com",
};

export const CODING_PROFILES = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/pallavibhandari07/",
    iconKey: "leetcode",
  },
  {
    name: "CodeChef",
    url: "https://www.codechef.com/users/pallavi072",
    iconKey: "codechef",
  },
  {
    name: "Codeforces",
    url: "https://codeforces.com/profile/pallavibhandari072",
    iconKey: "codeforces",
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Programming Languages",
    items: ["C++", "Python", "JavaScript"],
  },
  {
    title: "Frontend Development",
    items: ["HTML", "CSS", "React", "Vite", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    items: ["Node.js", "Express.js", "FastAPI"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "ChromaDB"],
  },
  {
    title: "AI / GenAI",
    items: [
      "LangChain",
      "Gemini API",
      "Retrieval-Augmented Generation (RAG)",
      "Embeddings",
      "Vector Search",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    title: "Core Concepts",
    items: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "REST APIs",
    ],
  },
];

export const PROJECTS = [
  {
    id: "hr-policy-assistant",
    slug: "hr-policy-assistant",
    title: "HR Policy Assistant",
    italicWord: "Assistant",
    category: "AI / GenAI",
    role: "Individual Developer · Full-Stack & RAG Pipeline",
    status: "Open Source Repository",
    description:
      "Evidence-grounded AI question-answering assistant built over the Enso Group HR Policy Manual using Retrieval-Augmented Generation, returning source page citations and declining unsupported queries.",
    techStack: [
      "Python",
      "FastAPI",
      "LangChain",
      "Gemini API",
      "ChromaDB",
      "Retrieval-Augmented Generation",
    ],
    techDetails: [
      { name: "Python", role: "Core runtime & pipeline logic", iconKey: "code" },
      { name: "FastAPI", role: "REST API & static UI serving", iconKey: "server" },
      { name: "LangChain", role: "RAG chain orchestration", iconKey: "layers" },
      { name: "Gemini API", role: "Zero-temperature grounded synthesis", iconKey: "sparkles" },
      { name: "ChromaDB", role: "Persistent vector similarity store", iconKey: "database" },
      { name: "Pytest", role: "API, chain, ingest & retrieval tests", iconKey: "check" },
    ],
    githubUrl: "https://github.com/pallavibhandari07/hr-policy-assistant",
    liveUrl: null,
    image: "/projects/hr-policy-assistant.webp",
    imageAlt:
      "HR Policy Assistant interface answering an HR policy question with cited pages",
    previewType: "image",
    galleryLayout: "featured",
    overview: {
      whatItIs:
        "HR Policy Assistant is an evidence-grounded Retrieval-Augmented Generation (RAG) web application designed to answer employee policy questions directly from the Enso Group HR Policy Manual.",
      problemSolved:
        "Navigating lengthy HR manuals manually is slow, while ungrounded LLM chatbots risk fabricating company rules. This system grounds every answer in retrieved manual chunks and enforces a strict fallback response (\"Not found\") when evidence is absent.",
      howItWorks:
        "During ingestion, the policy PDF is parsed, split into indexed chunks with page metadata, and stored in ChromaDB. When a user submits a query via the FastAPI `/ask` endpoint, the retriever fetches the top-K relevant passages and passes them to Gemini (`temp=0`) with a strict citation prompt.",
      whoCanUseIt:
        "Employees seeking quick policy answers with verifiable page numbers, and HR or engineering teams evaluating grounded RAG architectures.",
    },
    whatIDid: [
      "Built the PDF ingestion and chunking pipeline (`backend/ingest.py`) with page-level metadata preservation for ChromaDB storage.",
      "Implemented vector similarity retrieval (`backend/retriever.py`) and the LangChain + Gemini RAG chain (`backend/chain.py`) with strict anti-hallucination prompting.",
      "Developed the FastAPI backend (`backend/api.py`) handling JSON validation, error handling, and static frontend serving.",
      "Created the custom dark browser interface (`frontend/index.html`, `style.css`, `app.js`) displaying answers alongside expandable source page references.",
      "Added automated Pytest suites (`tests/test_api.py`, `test_chain.py`, `test_ingest.py`, `test_retrieval.py`) to verify ingestion, retrieval, and endpoint behavior.",
    ],
    features: [
      {
        title: "Page-Cited Answers",
        detail: "Displays exact source manual snippets and page numbers beneath every generated response.",
      },
      {
        title: "Strict \"Not found\" Guardrail",
        detail: "Zero-temperature prompting instructs the model to decline answers unsupported by retrieved document context.",
      },
      {
        title: "ChromaDB Vector Retrieval",
        detail: "Persists document embeddings locally for fast semantic similarity lookup across policy sections.",
      },
      {
        title: "Tested FastAPI Backend",
        detail: "Dedicated Pytest coverage across ingestion, vector retrieval, chain execution, and `/ask` API routes.",
      },
    ],
    galleryBlocks: [
      {
        layout: "full",
        type: "image",
        src: "/projects/hr-policy-assistant.webp",
        caption: "Primary query view returning an exact leave policy answer alongside cited manual pages.",
      },
      {
        layout: "pair",
        items: [
          {
            type: "image",
            src: "/projects/hr-policy-2.webp",
            caption: "Multi-chunk retrieval showing contextual HR manual passages and page references.",
          },
          {
            type: "image",
            src: "/projects/hr-policy-3.webp",
            caption: "Consistent card-based source attribution verifying answers directly against document text.",
          },
        ],
      },
      {
        layout: "full",
        type: "image",
        src: "/projects/hr-policy-4.webp",
        caption: "Evidence-grounded response layout designed for quick verification by employees.",
      },
    ],
  },
  {
    id: "event-venue-booking-system",
    slug: "event-venue-booking",
    title: "Event & Venue Booking System",
    italicWord: "Booking",
    category: "Web & Full-Stack",
    role: "Individual Developer · Full-Stack MVC",
    status: "Live Deployment · Vercel",
    description:
      "Full-stack campus and community venue booking application structured with MVC architecture, session authentication, role-based access control for admins and organizers, and schedule conflict checks.",
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "Role-based access control",
    ],
    techDetails: [
      { name: "Node.js & Express.js", role: "MVC routing & middleware", iconKey: "server" },
      { name: "MongoDB & Mongoose", role: "User, Venue & Booking schemas", iconKey: "database" },
      { name: "EJS Templates", role: "Server-rendered dashboards & views", iconKey: "layout" },
      { name: "express-session & bcryptjs", role: "Session auth & hashed passwords", iconKey: "shield" },
    ],
    githubUrl: "https://github.com/pallavibhandari07/event-venue-booking-system",
    liveUrl: "https://event-venue-booking-system.vercel.app",
    image: null,
    previewType: "venue",
    galleryLayout: "standard",
    overview: {
      whatItIs:
        "Event & Venue Booking System is a full-stack web application for managing campus and community venues, scheduling events, and coordinating administrative approvals.",
      problemSolved:
        "Coordinating auditoriums, seminar halls, and labs manually often leads to double bookings, overlapping schedules, and maintenance clashes. The platform centralizes availability and automates conflict detection.",
      howItWorks:
        "Users sign in as either an Event Organizer or Venue Manager/Admin. Organizers browse venues and submit time-slotted booking requests; the backend checks existing bookings and maintenance windows before persisting requests to MongoDB for admin approval or rejection.",
      whoCanUseIt:
        "Campus event organizers submitting venue requests, and facility administrators managing venue capacity, maintenance blocks, and booking approvals.",
    },
    whatIDid: [
      "Structured the application following the Model–View–Controller (MVC) pattern across dedicated `models/`, `controllers/`, `routes/`, and `views/` directories.",
      "Implemented session-based authentication with `express-session` and `bcryptjs` password hashing alongside `isAdmin`, `isOrganizer`, and `isAuthenticated` route guards.",
      "Built Mongoose models (`User`, `Venue`, `Booking`) and database seeding (`config/seed.js`) with pre-configured demo evaluator accounts.",
      "Implemented booking conflict checking, maintenance blocking, approval/rejection workflows, and utilization views in EJS.",
      "Designed a responsive custom CSS system (`public/css/style.css`) supporting dashboards, booking tables, and alert partials.",
    ],
    features: [
      {
        title: "Role-Based Access Control",
        detail: "Separate workflows and protected routes for Venue Managers (Admins) and Event Organizers.",
      },
      {
        title: "Conflict & Maintenance Guards",
        detail: "Detects overlapping time slots and blocks requests during scheduled venue maintenance windows.",
      },
      {
        title: "Admin Approval Workflow",
        detail: "Centralized booking queue allowing administrators to review, approve, or reject pending requests.",
      },
      {
        title: "Server-Rendered EJS Views",
        detail: "Modular partials and dedicated views for venue listings, booking history, conflict notices, and dashboards.",
      },
    ],
    galleryBlocks: [
      {
        layout: "full",
        type: "mockup",
        variant: "venue-dashboard",
        caption: "Venue management & booking approval queue displaying real-time slot states and maintenance blocks.",
      },
      {
        layout: "pair",
        items: [
          {
            type: "mockup",
            variant: "venue-conflict",
            caption: "Time-overlap conflict validation comparing requested windows against existing bookings.",
          },
          {
            type: "mockup",
            variant: "venue-mvc",
            caption: "MVC architecture separating Express routes, role middleware, Mongoose models, and EJS views.",
          },
        ],
      },
    ],
  },
  {
    id: "showtime-tv-finder",
    slug: "showtime",
    title: "ShowTime — TV Show Finder",
    italicWord: "Finder",
    category: "Web & Full-Stack",
    role: "Individual Developer · Frontend SPA",
    status: "Live Deployment · Vercel",
    description:
      "Responsive React Single-Page Application powered by the TVMaze REST API for discovering television series, searching in real time, filtering genres, and viewing cast rosters.",
    techStack: ["React", "Vite", "React Router", "JavaScript", "TVMaze API"],
    techDetails: [
      { name: "React 19", role: "Component UI & state management", iconKey: "code" },
      { name: "Vite", role: "Fast bundling & dev server", iconKey: "layers" },
      { name: "React Router", role: "Client-side SPA routing & 404 fallback", iconKey: "layout" },
      { name: "TVMaze REST API", role: "Live show search, genres & cast data", iconKey: "server" },
    ],
    githubUrl:
      "https://github.com/pallavibhandari07/PS6-ShowTime-TV-show-finder",
    liveUrl: "https://ps-6-show-time-tv-show-finder.vercel.app",
    image: null,
    previewType: "showtime",
    galleryLayout: "standard",
    overview: {
      whatItIs:
        "ShowTime is a responsive Single-Page Application (SPA) built with React and Vite that lets users discover, search, filter, and explore television series using live data from the TVMaze REST API.",
      problemSolved:
        "Provides a clean, distraction-free interface to browse television catalogs by genre, look up shows dynamically, and inspect full cast rosters without navigating across cluttered media portals.",
      howItWorks:
        "The app fetches show catalogs and search queries from TVMaze endpoints, aggregates available genres dynamically for client-side filtering, and loads detailed show pages (`/shows/:id?embed=cast`) with sanitized synopses and actor character cards.",
      whoCanUseIt:
        "Viewers discovering new series by genre or searching show metadata and cast details in a responsive browser experience.",
    },
    whatIDid: [
      "Built the React SPA architecture with reusable `Navbar` and `ShowCard` components and multi-view routing (`Home`, `Shows`, `Details`, `NotFound`) via `react-router-dom`.",
      "Integrated live TVMaze REST API endpoints for initial show discovery, real-time search queries, and embedded cast fetching.",
      "Implemented dynamic genre extraction and instant grid filtering alongside loading and empty states.",
      "Configured `vercel.json` SPA rewrites so direct route refreshes work cleanly on Vercel deployment.",
    ],
    features: [
      {
        title: "Real-Time TVMaze Search",
        detail: "Queries TVMaze search endpoints dynamically with immediate visual loading feedback.",
      },
      {
        title: "Dynamic Genre Filtering",
        detail: "Aggregates genres from loaded series and filters the catalog grid instantaneously.",
      },
      {
        title: "Show Details & Cast Roster",
        detail: "Displays sanitized synopses, ratings, schedule/network metadata, and embedded cast portraits.",
      },
      {
        title: "SPA Routing & Fallbacks",
        detail: "Client-side navigation via React Router with a custom 404 page and Vercel rewrite support.",
      },
    ],
    galleryBlocks: [
      {
        layout: "full",
        type: "mockup",
        variant: "showtime-catalog",
        caption: "Responsive series discovery catalog with genre chips, ratings, and live search bar.",
      },
      {
        layout: "pair",
        items: [
          {
            type: "mockup",
            variant: "showtime-detail",
            caption: "Show detail view displaying synopsis, broadcast network, schedule, and embedded cast roster.",
          },
          {
            type: "mockup",
            variant: "showtime-routes",
            caption: "React Router view architecture and TVMaze REST API data flow.",
          },
        ],
      },
    ],
  },
  {
    id: "bhagavad-gita-rag-chatbot",
    slug: "bhagavad-gita-rag",
    title: "Bhagavad Gita RAG Chatbot",
    italicWord: "Chatbot",
    category: "AI / GenAI",
    role: "Individual Developer · Python & Retrieval Pipeline",
    status: "Open Source Repository",
    description:
      "Document-grounded question-answering pipeline that extracts and chunks text from The Bhagavad Gita PDF, ranks passages with TF-IDF cosine similarity, and synthesizes answers via the Gemini API.",
    techStack: ["Python", "PDF Processing", "TF-IDF Retrieval", "Gemini API"],
    techDetails: [
      { name: "Python", role: "CLI & retrieval pipeline", iconKey: "code" },
      { name: "pypdf", role: "Page-by-page PDF text extraction", iconKey: "layers" },
      { name: "scikit-learn (TF-IDF)", role: "Vectorization & cosine ranking", iconKey: "database" },
      { name: "Google GenAI (Gemini)", role: "Context-grounded answer generation", iconKey: "sparkles" },
    ],
    githubUrl: "https://github.com/pallavibhandari07/bhagavad-gita-rag-chatbot",
    liveUrl: null,
    image: null,
    previewType: "gita",
    galleryLayout: "standard",
    overview: {
      whatItIs:
        "Bhagavad Gita RAG Chatbot is a lightweight Python retrieval-augmented question-answering script (`rag_chatbot.py`) that grounds user questions directly in the text of The Bhagavad Gita PDF.",
      problemSolved:
        "Demonstrates how retrieval-augmented generation can work cleanly over long philosophical texts without heavy vector database infrastructure, using classical TF-IDF similarity before LLM synthesis.",
      howItWorks:
        "`pypdf` extracts text across all PDF pages, splits content into overlapping chunks (`CHUNK_SIZE = 1000`, `CHUNK_OVERLAP = 200`), computes TF-IDF vectors with `scikit-learn`, selects the `TOP_K = 4` highest-cosine-similarity chunks for each question, and sends them as context to the Gemini API.",
      whoCanUseIt:
        "Students and developers exploring lightweight RAG architectures or querying passages from The Bhagavad Gita interactively.",
    },
    whatIDid: [
      "Implemented PDF text extraction (`read_pdf`) and overlapping sliding-window chunking (`split_into_chunks`) in `rag_chatbot.py`.",
      "Built the TF-IDF vectorizer and cosine similarity ranking logic to retrieve the top 4 most relevant chunks per user query.",
      "Integrated the `google-genai` SDK with environment-managed `GEMINI_API_KEY` configuration via `python-dotenv`.",
    ],
    features: [
      {
        title: "Overlapping Chunk Strategy",
        detail: "Preserves sentence context across 1000-character chunks with 200-character overlap.",
      },
      {
        title: "TF-IDF Cosine Retrieval",
        detail: "Ranks and selects the top 4 matching passages deterministically using `scikit-learn`.",
      },
      {
        title: "Zero-Vector-DB Footprint",
        detail: "Runs directly in Python without external vector store services or complex setup.",
      },
      {
        title: "Grounded Gemini Synthesis",
        detail: "Injects retrieved document chunks into the Gemini prompt for text-anchored answers.",
      },
    ],
    galleryBlocks: [
      {
        layout: "full",
        type: "mockup",
        variant: "gita-pipeline",
        caption: "End-to-end PDF extraction, overlapping chunking, TF-IDF cosine ranking, and Gemini response pipeline.",
      },
      {
        layout: "pair",
        items: [
          {
            type: "mockup",
            variant: "gita-scoring",
            caption: "Top-K passage selection (`TOP_K = 4`) ranked by cosine similarity against query vectors.",
          },
          {
            type: "mockup",
            variant: "gita-config",
            caption: "Configurable chunk parameters and environment-isolated Gemini API integration.",
          },
        ],
      },
    ],
  },
  {
    id: "basic-tutor-chatbot",
    slug: "basic-tutor-chatbot",
    title: "Basic Tutor Chatbot",
    italicWord: "Tutor",
    category: "AI / GenAI",
    role: "Individual Developer · Python & Streamlit",
    status: "Open Source Repository",
    description:
      "AI-powered educational chatbot built with Python and Streamlit that supports concept breakdowns, line-by-line code explanations, examples, interactive quizzes, and short revision notes.",
    techStack: ["Python", "Streamlit", "Google Gemini API"],
    techDetails: [
      { name: "Python", role: "Tutor prompt logic & state handling", iconKey: "code" },
      { name: "Streamlit", role: "Interactive chat web interface", iconKey: "layout" },
      { name: "Google GenAI", role: "Gemini model integration", iconKey: "sparkles" },
      { name: "python-dotenv", role: "Local API key & model config", iconKey: "shield" },
    ],
    githubUrl: "https://github.com/pallavibhandari07/basic-tutor-chatbot",
    liveUrl: null,
    image: null,
    previewType: "tutor",
    galleryLayout: "standard",
    overview: {
      whatItIs:
        "Basic Tutor Chatbot is a Streamlit-powered AI study companion designed to help students learn programming and academic concepts through structured, beginner-friendly guidance.",
      problemSolved:
        "Generic chat interfaces often give overly terse or unstructured answers when studying. Separating tutoring into focused modes—concepts, code walkthroughs, quizzes, and revision notes—improves learning clarity.",
      howItWorks:
        "A Streamlit frontend (`app.py`) captures the student's topic or code snippet along with the chosen teaching mode and conversation history, routing structured prompts to `tutor.py` and the Google Gemini API.",
      whoCanUseIt:
        "Students learning programming fundamentals, reviewing code line by line, or practicing topics with quick generated quizzes.",
    },
    whatIDid: [
      "Separated UI presentation (`app.py`) from AI tutoring logic (`tutor.py`) for clean modularity.",
      "Implemented multi-mode prompt handling supporting step-by-step concept explanations, line-by-line code breakdowns, practical examples, interactive quizzes, and short revision notes.",
      "Integrated session conversation history in Streamlit so students can ask follow-up questions naturally.",
    ],
    features: [
      {
        title: "Multiple Study Modes",
        detail: "Switch between concept explanation, code walkthrough, examples, quizzes, and revision notes.",
      },
      {
        title: "Line-by-Line Code Help",
        detail: "Breaks down programming snippets step by step for beginners.",
      },
      {
        title: "Interactive Quiz Mode",
        detail: "Generates topic-focused practice questions with hints and feedback.",
      },
      {
        title: "Follow-Up Context",
        detail: "Maintains conversation history inside Streamlit for iterative learning.",
      },
    ],
    galleryBlocks: [
      {
        layout: "full",
        type: "mockup",
        variant: "tutor-workspace",
        caption: "Streamlit interactive study interface pairing mode selection with conversational follow-ups.",
      },
      {
        layout: "pair",
        items: [
          {
            type: "mockup",
            variant: "tutor-modes",
            caption: "Dedicated tutoring modes for concepts, code explanation, quizzes, and revision notes.",
          },
          {
            type: "mockup",
            variant: "tutor-arch",
            caption: "Clean separation between `app.py` (Streamlit UI) and `tutor.py` (Gemini GenAI engine).",
          },
        ],
      },
    ],
  },
  {
    id: "qr-code-generator",
    slug: "qr-code-generator",
    title: "QR Code Generator",
    italicWord: "Generator",
    category: "Web & Full-Stack",
    role: "Individual Developer · Pure Vanilla JS",
    status: "Open Source Repository",
    description:
      "Zero-dependency client-side QR matrix generator written in vanilla JavaScript with URL validation, ISO/IEC 18004 byte encoding, Reed-Solomon error correction, HTML5 Canvas rendering, and PNG export.",
    techStack: ["JavaScript", "HTML5 Canvas", "CSS3"],
    techDetails: [
      { name: "Vanilla JavaScript (ES6+)", role: "QR matrix & Reed-Solomon math", iconKey: "code" },
      { name: "HTML5 Canvas API", role: "Crisp matrix rendering & PNG export", iconKey: "layout" },
      { name: "CSS3", role: "Responsive client-side interface", iconKey: "layers" },
    ],
    githubUrl: "https://github.com/pallavibhandari07/qr-code-generator",
    liveUrl: null,
    image: null,
    previewType: "qrcode",
    galleryLayout: "standard",
    overview: {
      whatItIs:
        "Zero-Dependency QR Code Generator is a lightweight browser utility that encodes text and URLs into scannable ISO/IEC 18004 compliant QR barcodes completely client-side.",
      problemSolved:
        "Many online QR generators rely on third-party tracking APIs or heavy external libraries. Implementing the encoding pipeline in pure JavaScript guarantees zero external dependencies and 100% browser privacy.",
      howItWorks:
        "Input URLs are validated and converted to UTF-8 byte-mode codewords in `qr.js`. Galois Field GF(2^8) Reed-Solomon parity blocks are computed, placed into the matrix with finder/timing/alignment patterns, scored across all 8 mask patterns, and drawn onto HTML5 Canvas for PNG download.",
      whoCanUseIt:
        "Anyone needing fast, private QR code generation for links or text directly in the browser without external requests.",
    },
    whatIDid: [
      "Implemented the pure-JavaScript QR encoding engine (`qr.js`) supporting automatic version selection (1–40), Error Correction Level M, Reed-Solomon parity generation, and 8-mask penalty evaluation.",
      "Built `app.js` with real-time URL normalization/validation, dynamic protocol feedback, HTML5 Canvas rendering with quiet-zone margins, and one-click PNG export.",
      "Styled a responsive, clean single-page layout (`index.html`, `style.css`) with zero npm packages or CDNs.",
    ],
    features: [
      {
        title: "Zero External Dependencies",
        detail: "Entire QR specification implemented from scratch in vanilla JavaScript.",
      },
      {
        title: "100% Client-Side Privacy",
        detail: "No backend APIs or network calls; user URLs never leave the browser.",
      },
      {
        title: "ISO/IEC 18004 Encoding",
        detail: "Supports automatic version sizing, Reed-Solomon ECC Level M, and optimal mask selection.",
      },
      {
        title: "Canvas Render & PNG Export",
        detail: "Outputs crisp high-resolution raster QR codes ready for download.",
      },
    ],
    galleryBlocks: [
      {
        layout: "full",
        type: "mockup",
        variant: "qrcode-studio",
        caption: "Client-side QR generator interface with live URL validation, Canvas preview, and PNG export.",
      },
      {
        layout: "pair",
        items: [
          {
            type: "mockup",
            variant: "qrcode-pipeline",
            caption: "Byte-mode codeword encoding, GF(2^8) Reed-Solomon parity, and 8-mask penalty scoring.",
          },
          {
            type: "mockup",
            variant: "qrcode-canvas",
            caption: "Standard finder patterns, quiet-zone framing, and raster PNG output structure.",
          },
        ],
      },
    ],
  },
  {
    id: "crm360",
    slug: "crm360",
    title: "CRM360",
    italicWord: "CRM360",
    category: "Web & Full-Stack",
    role: "Individual Developer · Backend REST API",
    status: "Open Source Repository",
    description:
      "Modular backend REST API for Customer Relationship Management built with Node.js, Express.js, and MongoDB, implementing Bcrypt password hashing, JWT authentication, and structured 404/error handling.",
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "REST APIs"],
    techDetails: [
      { name: "Node.js & Express.js 5", role: "Modular API router & controllers", iconKey: "server" },
      { name: "MongoDB & Mongoose 9", role: "User & Customer schemas", iconKey: "database" },
      { name: "JWT", role: "Signed 7-day auth token claims", iconKey: "shield" },
      { name: "Bcrypt.js", role: "Salted password hashing (10 rounds)", iconKey: "check" },
    ],
    githubUrl: "https://github.com/pallavibhandari07/CRM360-Project",
    liveUrl: null,
    image: null,
    previewType: "crm360",
    galleryLayout: "standard",
    overview: {
      whatItIs:
        "CRM360 is a modular backend REST API for Customer Relationship Management built with Node.js, Express.js 5, and MongoDB (Mongoose).",
      problemSolved:
        "Provides a structured, secure backend foundation for user registration/login and managing customer company records with clear MVC separation and consistent JSON error handling.",
      howItWorks:
        "Express routes (`/api/auth` and `/api/customers`) delegate to dedicated controller modules (`authController.js`, `customerController.js`) backed by Mongoose `User` and `Customer` schemas, hashing credentials with Bcrypt and issuing signed JWTs.",
      whoCanUseIt:
        "Frontend or full-stack teams building CRM dashboards that require authenticated REST endpoints and MongoDB persistence.",
    },
    whatIDid: [
      "Designed the modular backend folder architecture across `controllers/`, `models/`, `routes/`, and `server.js`.",
      "Implemented user registration and login endpoints (`authController.js`) with Bcrypt password hashing (`salt rounds: 10`) and 7-day JWT issuance.",
      "Built customer directory CRUD endpoints (`customerController.js`) with Mongoose validation and timestamps (`Customer.js`, `User.js`).",
      "Added centralized JSON 404 fallback handling and `.env.example` environment configuration.",
    ],
    features: [
      {
        title: "Bcrypt & JWT Authentication",
        detail: "Salted password hashing and signed JSON Web Tokens encoding user ID and role claims.",
      },
      {
        title: "Customer Directory Lifecycle",
        detail: "Create, query, and delete client company profiles persisted in MongoDB.",
      },
      {
        title: "Clean MVC Separation",
        detail: "Dedicated `routes/`, `controllers/`, and `models/` layers for maintainable Express routing.",
      },
      {
        title: "Structured JSON Error Handling",
        detail: "Centralized 404 handler and consistent JSON responses across unrecognized endpoints.",
      },
    ],
    galleryBlocks: [
      {
        layout: "full",
        type: "mockup",
        variant: "crm-endpoints",
        caption: "RESTful authentication and customer directory endpoint surface in Express 5.",
      },
      {
        layout: "pair",
        items: [
          {
            type: "mockup",
            variant: "crm-auth",
            caption: "Registration & login security pipeline using Bcrypt hashing and 7-day JWT tokens.",
          },
          {
            type: "mockup",
            variant: "crm-schemas",
            caption: "Mongoose User and Customer data models with validation and MVC controller separation.",
          },
        ],
      },
    ],
  },
];

export const CONTRIBUTIONS = [
  {
    repo: "meshery/meshery",
    role: "Documentation Pull Requests",
    status: "Merged",
    summary:
      "Fixed punctuation, grammar, and terminology typos in the Meshery Adapters overview and Logical Concepts documentation.",
    items: [
      {
        label: "PR #25201 · Adapters overview typos",
        url: "https://github.com/meshery/meshery/pull/25201",
      },
      {
        label: "PR #25195 · Logical concepts typos",
        url: "https://github.com/meshery/meshery/pull/25195",
      },
    ],
  },
  {
    repo: "shxvaamm/Employee-Management-System",
    role: "Collaborative MERN Project · Backend PRs",
    status: "Merged",
    summary:
      "Implemented backend error recovery for invalid MongoDB ObjectIds (Mongoose CastError) and a centralized JSON 404 handler for unmatched API routes.",
    items: [
      {
        label: "PR #20 · Mongoose CastError handling",
        url: "https://github.com/shxvaamm/Employee-Management-System/pull/20",
      },
      {
        label: "PR #21 · JSON 404 route handler",
        url: "https://github.com/shxvaamm/Employee-Management-System/pull/21",
      },
    ],
  },
  {
    repo: "vikas0799/shopsphere",
    role: "Collaborative MERN Project · Feature PR",
    status: "Merged",
    summary:
      "Added product pagination support to improve product catalog browsing.",
    items: [
      {
        label: "PR #164 · Product pagination",
        url: "https://github.com/vikas0799/shopsphere/pull/164",
      },
    ],
  },
  {
    repo: "fossasia/pslab-python",
    role: "Bug Fix Pull Requests",
    status: "Open",
    summary:
      "Submitted fixes for wavegen frequency list mutation, PWM phase list validation, and timed-out short reads in binary integer helpers.",
    items: [
      {
        label: "PR #325 · Wavegen frequency list copy",
        url: "https://github.com/fossasia/pslab-python/pull/325",
      },
      {
        label: "PR #324 · PWM phase dimension validation",
        url: "https://github.com/fossasia/pslab-python/pull/324",
      },
      {
        label: "PR #323 · Binary integer short-read check",
        url: "https://github.com/fossasia/pslab-python/pull/323",
      },
    ],
  },
  {
    repo: "finos/FDC3-Sail",
    role: "Test Conformance Pull Request",
    status: "Open",
    summary:
      "Updated conformance test logic to fail runs when tests are skipped against expected-test lists.",
    items: [
      {
        label: "PR #528 · Conformance skip enforcement",
        url: "https://github.com/finos/FDC3-Sail/pull/528",
      },
    ],
  },
  {
    repo: "meshery/meshery",
    role: "Additional Documentation Pull Requests",
    status: "Open",
    summary:
      "Submitted follow-up documentation grammar, typo, and heading clarity improvements across Istio adapter, Operator CRDs, Catalog, Designs, and Workspaces guides.",
    items: [
      {
        label: "PR #25202 · Istio adapter guide",
        url: "https://github.com/meshery/meshery/pull/25202",
      },
      {
        label: "PR #25199 · Operator CRDs reference",
        url: "https://github.com/meshery/meshery/pull/25199",
      },
      {
        label: "PR #25198 · Catalog guide clarity",
        url: "https://github.com/meshery/meshery/pull/25198",
      },
      {
        label: "PR #25197 · Designs concept guide",
        url: "https://github.com/meshery/meshery/pull/25197",
      },
      {
        label: "PR #25196 · Workspaces concept guide",
        url: "https://github.com/meshery/meshery/pull/25196",
      },
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    institution: "Mirai School of Technology",
    qualification: "B.Tech — Computer Science and Engineering (AI/ML)",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    date: "Expected Graduation: 2029",
  },
  {
    institution: "Shiksha Bharti Senior Secondary School",
    qualification: "Class XII — Senior Secondary Education",
    university: null,
    date: "Completed: 2025",
  },
  {
    institution: "Shiksha Bharti Senior Secondary School",
    qualification: "Class X — Secondary Education",
    university: null,
    date: "Completed: 2023",
  },
];

export const CERTIFICATIONS = [
  {
    id: "EGICZ1448",
    title: "Web Development",
    issuer: "EdiGlobe",
    completionDate: "04 September 2026",
    certificateId: "EGICZ1448",
    pdfUrl: "/certificates/EdiGlobe-Certificate-Pallavi-Bhandari-EGICZ1448.pdf",
    previewImage: "/certificates/ediglobe-certificate-preview.png",
    summary:
      "Verified completion of structured training in Web Development covering core frontend and web application fundamentals.",
  },
];

export const DEVELOPER_PROFILES = [
  {
    name: "GitHub",
    handle: "@pallavibhandari07",
    url: "https://github.com/pallavibhandari07",
    description:
      "Source code across full-stack web apps, Generative AI pipelines, and open-source pull requests.",
    cta: "View Repositories",
    iconKey: "github",
  },
  {
    name: "LinkedIn",
    handle: "Pallavi Bhandari",
    url: "https://www.linkedin.com/in/pallavi-bhandari-8a4921380/",
    description:
      "Connect regarding software engineering internships, hackathon collaborations, and technical work.",
    cta: "Connect on LinkedIn",
    iconKey: "linkedin",
  },
  {
    name: "LeetCode",
    handle: "@pallavibhandari07",
    url: "https://leetcode.com/u/pallavibhandari07/",
    description:
      "Ongoing practice in Data Structures, Algorithms, and problem-solving in C++.",
    cta: "View Profile",
    iconKey: "leetcode",
  },
];
