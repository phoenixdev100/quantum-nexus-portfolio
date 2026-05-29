// portfolioData.js - Complete structured content database for the B.Tech Computer Science Developer portfolio.

export const devMetadata = {
  name: "Alex Thorne",
  title: "Systems Engineer & Full-Stack Architect",
  specialty: "Low-level Optimization // Interactive WebGL // B.Tech CS Student",
  status: "Deploying production nodes. Available for contracts.",
  location: "San Francisco / Bangalore",
  email: "alex@nexus.io",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  resumeUrl: "#",
};

export const aboutData = {
  bio: [
    "I am a Computer Science & Engineering undergraduate (B.Tech) specializing in distributed architectures, real-time computer graphics, and systems optimization. I merge academic rigor in algorithms with high-fidelity creative frontends to build software that is both technically bulletproof and visually stunning.",
    "Driven by the aesthetics of Active Theory and demoscene WebGL creations, I spend my nights writing custom GLSL shaders and building modular Node.js frameworks. I believe web interfaces shouldn't just be layouts—they should be digital spatial playgrounds."
  ],
  stats: [
    { label: "B.Tech CGPA", value: "9.6 / 10" },
    { label: "Git Commits (YTD)", value: "1,420+" },
    { label: "Production Apps", value: "12+" },
    { label: "LeetCode solved", value: "350+" }
  ],
  highlights: [
    { title: "Systems Devotee", desc: "Passionate about low latency, custom WebGL renderers, WebAssembly compilers, and Docker orchestration." },
    { title: "Academic Honors", desc: "Dean's List recipient, Department Rank 2 in Algorithms & Complexities, and Lead Dev at the University Coding club." },
    { title: "Interactive Craft", desc: "Pioneering creative tech using Three.js, shaders, GSAP timelines, and custom physics engines." }
  ]
};

export const skillsData = {
  categories: [
    {
      name: "Languages & Core CS",
      skills: [
        { name: "JavaScript / ESNext", level: 95 },
        { name: "C++ (Systems)", level: 85 },
        { name: "Python (AI/ML)", level: 80 },
        { name: "Rust (Wasm)", level: 75 },
        { name: "Data Structures & Algorithms", level: 90 },
      ]
    },
    {
      name: "Frontend & Graphics Engine",
      skills: [
        { name: "React / Next.js", level: 95 },
        { name: "Three.js / WebGL / GLSL", level: 88 },
        { name: "Tailwind CSS & Vanilla CSS", level: 95 },
        { name: "GSAP & Framer Motion", level: 92 },
        { name: "HTML5 Canvas / SVG Physics", level: 85 },
      ]
    },
    {
      name: "Backend & Cloud Systems",
      skills: [
        { name: "Node.js / Express / Fastify", level: 90 },
        { name: "GraphQL & REST APIs", level: 90 },
        { name: "PostgreSQL & MongoDB", level: 85 },
        { name: "Docker & Kubernetes", level: 78 },
        { name: "AWS (S3, EC2, Lambda)", level: 80 },
      ]
    }
  ]
};

export const projectsData = [
  {
    id: "quantum-compiler",
    title: "VesperWasm Compiler",
    category: "Systems & Compilers",
    tagline: "High-performance toy language to WebAssembly Compiler written in Rust.",
    description: "An experimental language compiler that compiles a custom typed script language ('Vesper') directly into highly-optimized WebAssembly bytecode. Features custom register allocation, static type checking, and an interactive web compiler sandbox.",
    longDescription: "VesperWasm compiles modular functional blocks into low-level binary expressions. Developed during my B.Tech research project under departmental guidance, it explores code generation strategies for WebAssembly. By implementing an AST analyzer and intermediate code optimizer in Rust, it yields a 30% smaller memory allocation footprint compared to standard emscripten-based builds of similar computational logic.",
    tech: ["Rust", "WebAssembly", "React", "Monaco Editor", "Vite"],
    demoLink: "https://example.com",
    githubLink: "https://github.com",
    featured: true,
    stats: { size: "2.4MB WASM", speed: "< 4ms compilation" },
    challenges: "Handling nested closure scope resolution in flat stack-machine architectures like WebAssembly.",
    solutions: "Implemented an environment-lifting pass that flattens closures and converts them to structure-reference pointers inside WebAssembly linear memory arrays."
  },
  {
    id: "aether-engine",
    title: "Aether 3D Physics Engine",
    category: "Computer Graphics",
    tagline: "Custom WebGL physics simulator for high-fidelity rigid-body networks.",
    description: "A lightweight 3D rigid-body physics engine built on top of raw WebGL. Features OBB collision checks, bounding volume hierarchies (BVH), constraint solvers, and bloom post-processing filters.",
    longDescription: "Dissatisfied with the overhead of default physics engines, I built Aether to handle massive particle networks and soft-body simulations. Designed with a custom rendering pipeline, it utilizes WebGL 2.0 Transform Feedback to execute particle displacement mathematics directly on the GPU, achieving smooth 60fps renders even with 50,000 active nodes.",
    tech: ["WebGL 2.0", "GLSL Shaders", "JavaScript", "Math.js", "GSAP"],
    demoLink: "https://example.com",
    githubLink: "https://github.com",
    featured: true,
    stats: { fps: "60 FPS (Stable)", nodes: "50,000 Particles" },
    challenges: "Managing state synchronization latency between CPU memory and GPU buffer allocations during dynamic mesh collisions.",
    solutions: "Offloaded all vertex updates to GPGPU computing stages using double-buffered feedback targets, keeping CPU updates to a bare minimum."
  },
  {
    id: "hyperion-db",
    title: "Hyperion KV Engine",
    category: "Systems & Databases",
    tagline: "A log-structured merge-tree (LSM) Key-Value Database in Node.js.",
    description: "A disk-backed, high-throughput key-value engine with Memtables, SSTables, Bloom filters, and compaction pipelines. Handles up to 80,000 writes/sec.",
    longDescription: "Created to understand low-level database operations for B.Tech Advanced OS studies. Hyperion implements active Memtables using red-black trees, flushing sequentially to immutable SSTable blocks on disk. Sparse indexes and Bloom filters ensure reads bypass disk fetches 95% of the time.",
    tech: ["Node.js", "TypeScript", "LevelDB concepts", "Cryptographic hashing"],
    demoLink: "https://example.com",
    githubLink: "https://github.com",
    featured: false,
    stats: { throughput: "82,400 writes/sec", search: "0.2ms latency" }
  },
  {
    id: "aurora-dashboard",
    title: "Aurora Crypto Terminal",
    category: "Web Applications",
    tagline: "Futuristic crypto dashboard with interactive canvas charts and WebGL feeds.",
    description: "A web terminal analyzing real-time financial telemetry using high-performance Canvas charts, WebSocket streams, and custom SVG grid overlays.",
    longDescription: "Designed for traders seeking lag-free visual tickers. Built with WebSockets, it updates hundreds of tickers asynchronously without dropping browser frame-rates. The UI features custom neon canvas charts that trace market volatility with custom bezier interpolations.",
    tech: ["React", "WebSockets", "Canvas API", "Tailwind CSS", "Framer Motion"],
    demoLink: "https://example.com",
    githubLink: "https://github.com",
    featured: false,
    stats: { socketLatency: "<12ms", renders: "140 updates/sec" }
  }
];

export const experienceData = [
  {
    role: "Core Systems Engineer Intern",
    company: "Lumen Labs",
    duration: "Jan 2026 - Present",
    points: [
      "Optimized WebSocket pipeline, decreasing server-to-client JSON serialization latency by 45% using Protobuf buffers.",
      "Implemented Kubernetes autoscaling triggers based on real-time event-loop delays, saving 22% in cluster costs.",
      "Designed a real-time analytics console using Framer Motion grids and modular Canvas-based widgets."
    ]
  },
  {
    role: "Full-Stack Engineering Intern",
    company: "Helix Web3",
    duration: "May 2025 - Aug 2025",
    points: [
      "Built a secure WebGL decentralised application dashboard that displays active transaction flows as connected nodes.",
      "Secured API endpoints by enforcing strict CORS, rate-limiting middlewares, and secure JWT-in-cookie setups.",
      "Accelerated main page loads by 35% using React dynamic imports and code-splitting bundler strategies."
    ]
  }
];

export const educationData = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Apex Institute of Technology",
    duration: "2023 - 2027 (Expected)",
    highlights: [
      "CGPA: 9.6 / 10.0 (Top 2% of the batch)",
      "Relevant Courses: Advanced Operating Systems, Computer Graphics, Compiler Design, Distributed Systems, Cryptography.",
      "Research Project: 'Optimized GPGPU Physics Solvers inside WebGL Frameworks'."
    ]
  },
  {
    degree: "Senior Secondary Education (Pre-University College)",
    institution: "National Science Academy",
    duration: "2021 - 2023",
    highlights: [
      "Major: Physics, Chemistry, Mathematics, Computer Science.",
      "Score: 98.4% in CBSE Boards.",
      "Ranked in top 0.1% in regional math Olympiads."
    ]
  }
];

export const servicesData = [
  {
    id: "creative-front",
    title: "High-Fidelity Graphics & WebGL",
    description: "Developing fast, responsive, and immersive 3D/WebGL experiences that operate smoothly across desktop, tablet, and mobile screens.",
    icon: "sparkles",
    glowColor: "cyan"
  },
  {
    id: "systems-dev",
    title: "Low-Level Performance & API Engineering",
    description: "Writing high-performance compilers, optimizing server latency, securing backend databases, and implementing real-time WebSockets.",
    icon: "cpu",
    glowColor: "purple"
  },
  {
    id: "full-stack",
    title: "Scalable Full-Stack Architectures",
    description: "Designing responsive frontend layouts, dockerized backend networks, and automated CI/CD pipelines targeting Vercel or AWS.",
    icon: "layers",
    glowColor: "pink"
  }
];

export const achievementsData = [
  {
    title: "1st Place - Apex HackFest 2025",
    category: "Hackathon",
    date: "Oct 2025",
    description: "Led a 4-man engineering team to build a secure distributed data storage prototype using Rust and WebAssembly, winning the grand prize."
  },
  {
    title: "Certified Kubernetes Administrator (CKA)",
    category: "Certification",
    date: "Aug 2025",
    description: "Validated deep technical understanding of cluster setup, workload scheduling, security policies, and volume management."
  },
  {
    title: "Outstanding Research Paper - IEEE Student Chapter",
    category: "Academic",
    date: "May 2025",
    description: "Authored and presented a paper on 'Simulating Fluid Dynamics on WebGPU and WebGL canvases' at the annual regional student symposium."
  }
];

export const testimonialsData = [
  {
    quote: "Alex has a rare combination of raw computer science depth and a meticulous eye for pixel-perfect design. He didn't just build our visual ledger; he transformed it into a masterpiece.",
    author: "Elena Rostov",
    role: "VP of Engineering, Lumen Labs",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"
  },
  {
    quote: "During his internship, Alex restructured our API authentication, implementing a bulletproof sanitization architecture that resolved three major penetration test vulnerabilities.",
    author: "Dr. Marcus Vance",
    role: "Security Director, Helix Web3",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150"
  }
];

export const blogData = [
  {
    id: "glsl-raymarching",
    title: "Building a Raymarcher in a Fragment Shader",
    category: "WebGL & Math",
    date: "April 18, 2026",
    readTime: "7 min read",
    summary: "How to bypass standard geometry buffers and render complex, morphing 3D structures directly on a flat WebGL canvas using SDFs.",
    content: "### Raymarching Basics\nUnlike rasterization, raymarching operates inside a fragment shader by shooting rays from a virtual camera position through pixels and checking intersection points using Signed Distance Functions (SDFs).\n\n```glsl\nfloat sdSphere(vec3 p, float s) {\n  return length(p) - s;\n}\n\nfloat map(vec3 p) {\n  return sdSphere(p, 1.0);\n}\n```\n\n### Optimization Tricks\nBy employing dynamic ray steps (Sphere Tracing) and bounding coordinate volumes, we can achieve high performance renders. We compute normals via numerical differentiation, which is useful for applying phong lighting and reflections directly inside GLSL."
  },
  {
    id: "rust-wasm-simd",
    title: "Accelerating JS Calculations with Rust WASM & SIMD",
    category: "Systems & WebAssembly",
    date: "March 12, 2026",
    readTime: "11 min read",
    summary: "Leveraging Single Instruction Multiple Data (SIMD) inside WebAssembly to boost math execution times by up to 400% for web applications.",
    content: "### The Power of SIMD\nSIMD enables executing an instruction across multiple data vectors simultaneously. Inside Chrome and Firefox, WebAssembly supports 128-bit SIMD registers, opening massive speeds for encryption, media codecs, and physics calculations.\n\n### Rust Setup\nConfigure your Rust crates with appropriate compiler features:\n```toml\n[profile.release]\nlto = true\ncodegen-units = 1\n```\nAvoid unnecessary serialization overheads by passing array pointers directly using shared memory buffers between JavaScript and WASM modules."
  },
  {
    id: "react-19-compiler",
    title: "First Look: React 19 Compiler Under the Hood",
    category: "Frontend Dev",
    date: "Feb 05, 2026",
    readTime: "6 min read",
    summary: "How React 19 auto-memoizes component states and renders, and what that means for performance profiles of complex developer portfolios.",
    content: "### Bye Bye useMemo\nReact 19 compiles components by analyzing dependency updates statically. It injects memoization caches automatically at compile-time, eliminating manual hooks and reducing boilerplate.\n\n### The Impact on Canvas\nIn WebGL projects, avoiding unnecessary React component re-renders is vital to maintaining 60fps. The compiler ensures that canvas container tags remain static unless props actually change."
  }
];

export const galleryData = [
  {
    title: "Quantum Core Render",
    category: "3D Art",
    url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800"
  },
  {
    title: "Cyberpunk Terminal UI Mockup",
    category: "UI Design",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800"
  },
  {
    title: "Fluid Simulation Wireframes",
    category: "Generative",
    url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800"
  },
  {
    title: "Vesper Compiler CLI Concept",
    category: "UI Design",
    url: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800"
  }
];

export const faqData = [
  {
    q: "How do you achieve 60fps with WebGL and React?",
    a: "We isolate the React state from the animation loops. The React Three Fiber Canvas handles calculations inside a custom `useFrame` hook, bypassing React's diffing engine to apply changes directly to the Three.js Object3D matrices."
  },
  {
    q: "Can you build compilers for custom hardware architectures?",
    a: "Yes. During my academic research, I compiled languages targeting WASM stack environments and x86 register layouts, and I am highly comfortable writing custom parser engines."
  },
  {
    q: "Are you open to short-term contract assignments?",
    a: "Absolutely. I take on freelance contracts for WebGL experiences, technical systems consulting, and high-end frontend architecture development."
  }
];

export const funFacts = [
  "Built my first operating system kernel (x86 assembly) in high school.",
  "Consume an average of 3 cups of double-shot espresso daily.",
  "Hold a keyboard typing speed record of 135 WPM.",
  "Run a dual-boot Arch Linux and Windows development machine."
];
