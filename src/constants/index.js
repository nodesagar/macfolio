const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const blogPosts = [
  {
    id: 1,
    date: "March 14, 2024",
    title: "Making a Windows Laptop Faster",
    image: "/images/Windows-PNG-High-Quality-Image.png",
    link: "https://www.notion.so/ocean07/Making-a-Windows-Laptop-Faster-c32044b28bf342b3b51b617369c68c95",
  },
  {
    id: 2,
    date: "Nov 02, 2023",
    title: "The Best Laptop Buying Guide",
    image: "/images/laptop_icon.png",
    link: "https://www.notion.so/ocean07/Laptop-Buying-Guide-4c1fb5f41897481bbe2d7a198e3a0ca1",
  },
  {
    id: 3,
    date: "Jan 18, 2024",
    title: "Micro Habits Manipulators",
    image: "/images/habits-word.png",
    link: "https://www.notion.so/ocean07/MICRO-HABITS-MANIPULATORS-b71ff084887c466db9233c85dee1fb21",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript"],
  },
  {
    category: "Mobile",
    items: ["Android Studio", "Kotlin", "Flutter", "Dart"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "Sass", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NestJS", "Hono"],
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL", "Supabase", "Firebase"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Docker", "Postman", "Insomnia", "Figma"],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "linear-gradient(135deg, #24292f 0%, #2ea043 100%)",
    link: "https://github.com/nodesagar",
  },
  {
    id: 2,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#0a66c2",
    link: "https://www.linkedin.com/in/nodesagar",
  },
  {
    id: 3,
    text: "Instagram",
    icon: "/icons/instagram.svg",
    bg: "linear-gradient(135deg, #f58529 0%, #dd2a7b 35%, #8134af 65%, #515bd4 100%)",
    link: "https://www.instagram.com/nodesagar/",
  },
  {
    id: 4,
    text: "Twitter/X",
    icon: "/icons/twitter.svg",
    bg: "#000000",
    link: "https://x.com/nodesagar",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
    album: "library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
    album: "memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
    album: "places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
    album: "people",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
    album: "favorites",
  },
];

const gallery = [
  {
    id: 1,
    name: "Google Campus View",
    img: "/images/google_landscape.jpg",
    albums: ["library", "places", "favorites"],
  },
  {
    id: 2,
    name: "Amazon Visit",
    img: "/images/amazon_visit.jpeg",
    albums: ["library", "memories", "people"],
  },
  {
    id: 3,
    name: "Microsoft Visit",
    img: "/images/microsoft_2_sm.jpg",
    albums: ["library", "memories", "people", "favorites"],
  },
  {
    id: 4,
    name: "Apple Visit",
    img: "/images/apple_visit.jpeg",
    albums: ["library", "memories", "people", "places"],
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 10,
      name: "ownURgrowth",
      icon: "/images/folders/ownurgrowth.webp",
      tint: "#5a9cff",
      kind: "folder",
      category: "freelance",
      position: "top-10 left-5",
      windowPosition: "top-[5vh] left-5",
      children: [
        {
          id: 1,
          name: "ownURgrowth Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-12 left-16",
          description: [
            "ownURgrowth is an online learning platform focused on LinkedIn personal branding and professional growth, offering paid video courses, a curated Prompt Vault, ghostwriting and brand-partnership services, and live Q&A sessions.",
            [
              "I built this as a freelance engagement for ",
              {
                text: "Ashwini Harle",
                href: "https://www.linkedin.com/in/ashwini-harle",
              },
              " — SDE 2 at Amazon and a Top 1% career coach on Topmate — who founded ownURgrowth to help people grow their careers and personal brand.",
            ],
            "I led the full migration of the platform from Firebase to Supabase, re-architecting authentication, course access, and payment history on PostgreSQL while keeping the live product running.",
            "My work centered on security and reliability: hardening auth-sensitive API flows, securing course video embeds, building branded Google sign-in via GIS id-token + nonce, gating admin endpoints, refining checkout and receipt emails, and optimizing performance for smooth scrolling.",
          ],
        },
        {
          id: 2,
          name: "ownurgrowth",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://ownurgrowth.com",
          position: "top-20 right-32",
        },
        {
          id: 3,
          name: "ownurgrowth.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-44 left-56",
          imageUrl: "/images/ownurgrowth_home.webp",
        },
      ],
    },
    // ▶ Project 2
    {
      id: 11,
      name: "PostHeap",
      icon: "/images/folders/postheap.webp",
      tint: "#ff8577",
      kind: "folder",
      position: "top-10 left-56",
      windowPosition: "top-[18vh] left-5",
      children: [
        {
          id: 1,
          name: "PostHeap Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-12 left-16",
          description: [
            [
              "This project is a full stack Instagram saved-post organizer called ",
              {
                text: "PostHeap",
                href: "https://postheap.vercel.app",
              },
              ".",
            ],
            "Core app: A Next.js 14 web dashboard where users log in (Supabase Auth), view saved posts, search/filter, tag/note/star items, and manage keyword-based categories.",
            "Data layer: Supabase Postgres with RLS-first multi-user schema and migrations, plus Storage for caching thumbnails before Instagram CDN links expire.",
            "Capture pipeline: A Chrome extension that listens to Instagram's internal saved-feed network responses (not brittle DOM scraping), normalizes posts, and sends authenticated batches to the app ingest API.",
            "In short, it is a personal knowledge and curation system for Instagram saves, built around reliable browser-side capture + searchable structured storage.",
          ],
        },
        {
          id: 2,
          name: "postheap",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://postheap.vercel.app",
          position: "top-20 right-32",
        },
      ],
    },
    // ▶ Project 3
    {
      id: 12,
      name: "Eterna",
      icon: "/images/folders/eterna.webp",
      tint: "#ffc845",
      kind: "folder",
      position: "top-10 left-[28rem]",
      windowPosition: "top-[31vh] left-5",
      children: [
        {
          id: 1,
          name: "Eterna Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-12 left-16",
          description: [
            [
              {
                text: "Eterna",
                href: "https://geteterna.vercel.app/",
              },
              " is a private notebook for desktop Chrome: a little space for your everyday.",
            ],
            "It keeps notes, tasks, events, people, and a scratchpad in Chrome's side panel (Alt+Shift+N) and on the new tab page. No account needed; all data stays in the browser.",
            "Writing: Markdown shortcuts, a slash menu, nested notes, pins, tags, and full-text search. Select text on any page and save it to Eterna with its source link from the right-click menu.",
            "Tasks and events support due dates, natural-language dates (type \"friday\"), and reminder notifications. People get contacts with follow-up nudges.",
            "Privacy-first: no cloud, ads, or analytics. Back up to a single .eterna file and restore it on another computer.",
          ],
        },
        {
          id: 2,
          name: "eterna",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://geteterna.vercel.app/",
          position: "top-20 right-32",
        },
      ],
    },
    // ▶ Project 4
    {
      id: 13,
      name: "Petalnotes",
      icon: "/images/folders/petalnotes.webp",
      tint: "#45bdb5",
      kind: "folder",
      position: "top-48 left-5",
      windowPosition: "top-[44vh] left-5",
      children: [
        {
          id: 1,
          name: "Petalnotes Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-10 left-10",
          subtitle: "Flowers and a letter, for one person",
          image: "/images/petalnotes/banner.webp",
          description: [
            [
              {
                text: "Petalnotes",
                href: "https://petalnotes.nodesagar.workers.dev/",
              },
              " lets you pick a few flowers for someone, write them a letter, and send both as one link.",
            ],
            "Making a gift: choose one to six flowers, pick a look (Paint, Frost, or Woven, each in five colours), then write a letter with up to four photos. It all goes into a sealed envelope.",
            "Opening one: tap the envelope, the bouquet comes in, and the letter waits to be read.",
            "Under the hood: the bouquet is drawn live with WebGL 2 shaders, in plain JavaScript with no framework or packages. Short links run on Cloudflare Workers and D1. If a gift can't be saved, the whole thing is compressed into the link itself.",
            "Private by design: no accounts, ads, cookies, or analytics. Nothing leaves the browser until you seal the gift, and links expire after a week or a month.",
            [
              "The code is open source on ",
              {
                text: "GitHub",
                href: "https://github.com/nodesagar/Petalnotes",
              },
              ".",
            ],
          ],
        },
        {
          id: 2,
          name: "petalnotes",
          icon: "/images/petalnotes/icon.png",
          kind: "file",
          fileType: "url",
          href: "https://petalnotes.nodesagar.workers.dev/",
          position: "top-10 left-64",
        },
        {
          id: 3,
          name: "three-looks.png",
          icon: "/images/petalnotes/looks_thumb.webp",
          kind: "file",
          fileType: "img",
          position: "top-10 left-[29rem]",
          imageUrl: "/images/petalnotes/looks.webp",
        },
        {
          id: 4,
          name: "pick-flowers.png",
          icon: "/images/petalnotes/flowers_thumb.webp",
          kind: "file",
          fileType: "img",
          position: "top-48 left-10",
          imageUrl: "/images/petalnotes/flowers.webp",
        },
        {
          id: 5,
          name: "envelope.png",
          icon: "/images/petalnotes/envelope_thumb.webp",
          kind: "file",
          fileType: "img",
          position: "top-48 left-64",
          imageUrl: "/images/petalnotes/envelope.webp",
        },
        {
          id: 6,
          name: "letter.png",
          icon: "/images/petalnotes/letter_thumb.webp",
          kind: "file",
          fileType: "img",
          position: "top-48 left-[29rem]",
          imageUrl: "/images/petalnotes/letter.webp",
        },
      ],
    },
  ],
};

// Sidebar groupings derived from the Work folder's projects.
const myProjects = WORK_LOCATION.children.filter(
  (p) => p.category !== "freelance",
);
const freelanceProjects = WORK_LOCATION.children.filter(
  (p) => p.category === "freelance",
);

export { myProjects, freelanceProjects };

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/me_2.jpg",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-[15rem]",
      imageUrl: "/images/landour_sagar_md.JPG",
    },
    {
      id: 3,
      name: "conference-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-10",
      imageUrl: "/images/apple_visit.jpeg",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-40 left-[15rem]",
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/me_badhraj_temple.webp",
      description: [
        "Hey! I’m Sagar 👋, a web developer who enjoys building sleek, interactive websites that actually work well.",
        "I specialize in JavaScript, React, and Next.js—and I love making things feel smooth, fast, and just a little bit delightful.",
        "I’m big on clean UI, good UX, and writing code that doesn’t need a search party to debug.",
        "Outside of dev work, you'll find me tweaking layouts at 2AM, sipping overpriced coffee, or impulse-buying gadgets I absolutely convinced myself I needed 😅",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "Build3X Cohort Website",
      icon: "/images/folders/build3x.webp",
      tint: "#ff9f4a",
      kind: "folder",
      category: "freelance",
      hideFromDesktop: true,
      position: "top-10 left-5", // icon position inside Finder
      windowPosition: "top-[5vh] left-5", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "Build3X Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "The Build3X S1 website is a modern and structured platform designed for an intensive 3-week virtual web development bootcamp.",
            "It offers a focused learning experience where participants tackle weekly problem statements to build real-world projects, guided by experienced mentors and supported by a collaborative community.",
            "With a clean, professional layout powered by modern web technologies, the site emphasizes hands-on learning, portfolio development, and skill growth—perfect for students and developers looking to level up in a short, immersive timeframe.",
          ],
        },
        {
          id: 2,
          name: "build3x",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://build3-x.vercel.app/",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "build3x.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-36 left-40",
          imageUrl: "/images/build3x_home.webp",
        },
        // {
        //   id: 5,
        //   name: "Design.fig",
        //   icon: "/images/plain.png",
        //   kind: "file",
        //   fileType: "fig",
        //   href: "https://google.com",
        //   position: "top-60 right-20",
        // },
      ],
    },
    // ▶ Project 2
    {
      id: 8,
      name: "ParseCal",
      icon: "/images/folders/parsecal.webp",
      tint: "#58c1f5",
      kind: "folder",
      hideFromDesktop: true,
      position: "top-10 left-56",
      windowPosition: "top-[5vh] left-5",
      children: [
        {
          id: 1,
          name: "ParseCal Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-12 left-16",
          description: [
            "ParseCal is an AI-powered schedule parser designed to simplify your calendar management.",
            "It automatically extracts events from PDFs, images, and raw text using Gemini APIs, directly syncing them into your Google Calendar.",
            "Built with React, TypeScript, and Google Calendar OAuth, it offers real-time synchronization and a seamless user experience.",
          ],
        },
        {
          id: 2,
          name: "parsecal",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://parsecal.vercel.app/",
          position: "top-20 right-32",
        },
        {
          id: 3,
          name: "parsecal.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-44 left-56",
          imageUrl: "/images/parsecal_ui.png",
        },
      ],
    },
    // ▶ Project 3
    {
      id: 9,
      name: "Intab",
      icon: "/images/folders/intab.webp",
      tint: "#a78bfa",
      kind: "folder",
      hideFromDesktop: true,
      position: "top-10 left-[28rem]",
      windowPosition: "top-[5vh] left-5",
      children: [
        {
          id: 1,
          name: "Intab Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-12 left-16",
          description: [
            "Intab is a high-performance, fully in-browser IDE powered by WebAssembly, built with team 4 Bytes.",
            "It pairs a Monaco code editor with an xterm terminal, and compiles C/C++ (Emception) and runs Python (Pyodide, with matplotlib plots) entirely client-side.",
            "Includes SQLite and Postgres (sql.js, PGlite) playgrounds, with files persisted locally via OPFS: no server, fully isolated.",
          ],
        },
        {
          id: 2,
          name: "intab",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://intab.vercel.app/",
          position: "top-20 right-32",
        },
        {
          id: 3,
          name: "intab.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-44 left-56",
          imageUrl: "/images/intab_preview.webp",
        },
      ],
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  contact: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  resume: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  safari: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  photos: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  terminal: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  txtfile: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
  imgfile: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
  },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
