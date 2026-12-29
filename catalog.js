window.WL_CONFIG = {
  brand: "library2027.xyz",
  title: "The 2027 Midnight Library",
  handle: "crlaze",
  displayName: "Crláze",
  postUrl: "https://x.com/crlaze",
  followUrl: "https://x.com/intent/follow?screen_name=crlaze",
  passKey: "wl_2027_library_pass_v1",
  stepKey: "wl_2027_gate_step_v1",
  shelfKey: "wl_2027_saved_shelf_v1",
  passHours: 24,
  verifySeconds: 4,
  unlockedPreviewCount: 3,
  totalLibraryCount: "108,420+",
};

// Curated 2027 Midnight Library Catalog:
// 100% real, free, legal Ivy League courses (Harvard, MIT, Stanford, Yale, Princeton, Karpathy) + Public Domain & Open Classics
// First 12 entries also populate the Interactive 3D Walnut Bookshelf in the Hero!
window.WL_CATALOG = [
  {
    id: 1,
    shelf: true,
    callNo: "CS50X",
    institution: "HARVARD",
    title: "CS50x: Introduction to Computer Science",
    author: "Prof. David J. Malan · Harvard University",
    category: "ivy",
    tags: ["ivy", "ai"],
    kind: "Full University Course",
    duration: "11 Weeks · Free Certificate Track",
    spineBg: "#6E1D2A",
    spineAccent: "#F2C97D",
    spineHeight: 100,
    spineWidth: 58,
    summary: "The world's most iconic computer science course. Go from C, memory, and algorithms to Python, SQL, and full-stack web engineering with studio-grade lectures.",
    takeaways: [
      "Master how computers actually think: pointers, memory allocation, hash tables, and algorithmic complexity.",
      "Build real production problem sets in C, Python, SQL, HTML/CSS, and JavaScript.",
      "Complete the 2027 final project with official Harvard OpenCourseWare materials and zero tuition."
    ],
    url: "https://cs50.harvard.edu/x/",
    cta: "Start Harvard CS50x Free"
  },
  {
    id: 2,
    shelf: true,
    callNo: "6.S191",
    institution: "MIT",
    title: "MIT 6.S191: Introduction to Deep Learning",
    author: "Alexander Amini & Ava Amini · MIT",
    category: "ai",
    tags: ["ivy", "ai"],
    kind: "MIT Full Lecture Series",
    duration: "10 Lectures + TensorFlow/PyTorch Labs",
    spineBg: "#163A38",
    spineAccent: "#6EE7B7",
    spineHeight: 96,
    spineWidth: 56,
    summary: "MIT's flagship introductory program on deep learning, transformers, LLMs, generative modeling, and reinforcement learning updated yearly with full slides and code labs.",
    takeaways: [
      "Build neural networks, sequence models, attention mechanisms, and diffusion pipelines from scratch.",
      "Every lecture comes with annotated slides, full HD video, and runnable Colab notebooks.",
      "Zero paywall: official MIT open-access course site updated for modern frontier AI."
    ],
    url: "https://introtodeeplearning.com/",
    cta: "Open MIT 6.S191 Free"
  },
  {
    id: 3,
    shelf: true,
    callNo: "PG-2680",
    institution: "CLASSIC",
    title: "Meditations",
    author: "Marcus Aurelius · Roman Emperor",
    category: "philosophy",
    tags: ["philosophy", "classics"],
    kind: "Full Public Domain Book",
    duration: "12 Books · Read Instant HTML/EPUB",
    spineBg: "#1F2430",
    spineAccent: "#E8C170",
    spineHeight: 91,
    spineWidth: 52,
    summary: "The private midnight journal of Rome's philosopher-emperor. Written purely for himself while commanding legions on the winter frontier, never meant to be published.",
    takeaways: [
      "Train unshakeable focus: separate what is under your control from noise you cannot command.",
      "A 10-minute morning or midnight winter reading ritual that resets anxiety and ego instantly.",
      "Full clean public-domain edition ready to read in your browser right now."
    ],
    url: "https://www.gutenberg.org/ebooks/2680",
    cta: "Read Full Book Free"
  },
  {
    id: 4,
    shelf: true,
    callNo: "CS229",
    institution: "STANFORD",
    title: "Stanford CS229: Machine Learning",
    author: "Prof. Andrew Ng · Stanford University",
    category: "ai",
    tags: ["ivy", "ai"],
    kind: "Full Stanford Course + Notes",
    duration: "20 Full Lectures + Math Notes",
    spineBg: "#5B1A1F",
    spineAccent: "#F4D392",
    spineHeight: 98,
    spineWidth: 58,
    summary: "The gold-standard mathematical foundation of machine learning from Stanford. Covers supervised learning, SVMs, neural architectures, EM, and RL with legendary PDF notes.",
    takeaways: [
      "Understand the real linear algebra, probability, and optimization math powering every AI model.",
      "Includes Stanford's complete downloadable syllabus, lecture notes, and problem sets.",
      "Pair with CS231n and Karpathy's Zero-to-Hero for a complete 2027 AI engineering track."
    ],
    url: "https://cs229.stanford.edu/",
    cta: "Open Stanford CS229 Free"
  },
  {
    id: 5,
    shelf: true,
    callNo: "KARPATHY",
    institution: "AI LAB",
    title: "Neural Networks: Zero to Hero",
    author: "Andrej Karpathy · Former OpenAI & Tesla AI",
    category: "ai",
    tags: ["ai"],
    kind: "Hands-On Video Series + Code",
    duration: "8 Deep Build-From-Scratch Sessions",
    spineBg: "#14263C",
    spineAccent: "#7DD3FC",
    spineHeight: 94,
    spineWidth: 54,
    summary: "Build backpropagation, micrograd, makemore, tokenizers, and a full working GPT Transformer completely from scratch in clean Python.",
    takeaways: [
      "Demystify modern LLMs by coding every matrix multiply, self-attention head, and BPE tokenizer yourself.",
      "No hand-waving or fluff: pure line-by-line engineering clarity.",
      "Widely regarded as the highest-ROI free AI education playlist on the internet."
    ],
    url: "https://karpathy.ai/zero-to-hero.html",
    cta: "Launch Zero to Hero Free"
  },
  {
    id: 6,
    shelf: true,
    callNo: "ECON 252",
    institution: "YALE",
    title: "Yale Financial Markets",
    author: "Prof. Robert Shiller (Nobel Laureate) · Yale",
    category: "wealth",
    tags: ["ivy", "wealth"],
    kind: "Open Yale Full Course",
    duration: "23 Lectures · Free Full Archive",
    spineBg: "#13294B",
    spineAccent: "#E8C170",
    spineHeight: 95,
    spineWidth: 54,
    summary: "Nobel Prize winner Robert Shiller unpacks behavioral finance, equities, bonds, derivatives, risk management, bubbles, and financial innovation across 23 full Yale lectures.",
    takeaways: [
      "Learn how capital markets, interest rates, insurance, and risk pricing actually work.",
      "Understand behavioral bubbles and human psychology behind market booms and crashes.",
      "Full transcripts, exams, and video lectures published free by Open Yale Courses."
    ],
    url: "https://oyc.yale.edu/economics/econ-252-11",
    cta: "Open Yale Course Free"
  },
  {
    id: 7,
    shelf: true,
    callNo: "PG-2554",
    institution: "CLASSIC",
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky · 1866",
    category: "classics",
    tags: ["classics", "philosophy"],
    kind: "Full Public Domain Novel",
    duration: "520 Pages · Instant Free Reader",
    spineBg: "#3D1D2E",
    spineAccent: "#F1C78C",
    spineHeight: 100,
    spineWidth: 60,
    summary: "The supreme psychological thriller of world literature. Inside winter St. Petersburg, Raskolnikov tests an extreme theory of moral superiority and collides with conscience.",
    takeaways: [
      "Unmatched deep dive into guilt, pride, alienation, and human psychology.",
      "The quintessential atmospheric winter reading masterpiece for January nights.",
      "Available immediately in clean full-text web and EPUB formats via Project Gutenberg."
    ],
    url: "https://www.gutenberg.org/ebooks/2554",
    cta: "Read Full Novel Free"
  },
  {
    id: 8,
    shelf: true,
    callNo: "18.06",
    institution: "MIT",
    title: "MIT 18.06: Linear Algebra",
    author: "Prof. Gilbert Strang · MIT OCW",
    category: "ivy",
    tags: ["ivy", "ai"],
    kind: "MIT Legendary Video Course",
    duration: "35 Lectures + Exams & Solutions",
    spineBg: "#1E2B24",
    spineAccent: "#D8B979",
    spineHeight: 97,
    spineWidth: 55,
    summary: "Arguably the greatest mathematics lecture series ever recorded. Gilbert Strang teaches matrices, eigenvalues, SVD, and vector spaces with warm geometric intuition.",
    takeaways: [
      "Linear algebra is the literal language of neural networks, 3D graphics, and quantitative finance.",
      "Learn to visualize column spaces, projections, and singular value decomposition effortlessly.",
      "Complete 35-lecture video archive plus problem sets and solutions on MIT OCW."
    ],
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    cta: "Watch MIT 18.06 Free"
  },
  {
    id: 9,
    shelf: true,
    callNo: "YC-2027",
    institution: "STARTUPS",
    title: "Y Combinator Startup School",
    author: "Paul Graham, Michael Seibel & YC Partners",
    category: "wealth",
    tags: ["wealth", "ai"],
    kind: "Complete Founder Curriculum",
    duration: "25+ Lectures + Founder Essays",
    spineBg: "#7C3515",
    spineAccent: "#FDE0A6",
    spineHeight: 90,
    spineWidth: 52,
    summary: "The complete unfiltered playbook for going from zero to paying users: picking ideas, talking to customers, shipping fast MVPs, pricing, growth, and fundraising.",
    takeaways: [
      "Avoid the top 10 tarpit ideas that kill first-time founders in their first 6 months.",
      "Learn exact tactics for finding your first 100 paying customers without ad spend.",
      "100% free curriculum directly from Y Combinator with interactive founder library."
    ],
    url: "https://www.startupschool.org/curriculum",
    cta: "Open YC Curriculum Free"
  },
  {
    id: 10,
    shelf: true,
    callNo: "JUSTICE",
    institution: "HARVARD",
    title: "Harvard Justice: What's the Right Thing to Do?",
    author: "Prof. Michael Sandel · Harvard University",
    category: "philosophy",
    tags: ["ivy", "philosophy"],
    kind: "Harvard Signature Lecture Series",
    duration: "12 Full Sanders Theatre Lectures",
    spineBg: "#4B1927",
    spineAccent: "#E8C170",
    spineHeight: 93,
    spineWidth: 54,
    summary: "Filmed live in Harvard's majestic Sanders Theatre. Explore Aristotle, Kant, Mill, Locke, and Rawls through razor-sharp moral dilemmas debated by 1,000 students.",
    takeaways: [
      "Sharpen your critical thinking, argumentation, and ethical reasoning for any room.",
      "Connect classical philosophy directly to modern markets, AI governance, and fairness.",
      "All 12 iconic episodes free to watch anytime via Harvard Justice."
    ],
    url: "https://justiceharvard.org/",
    cta: "Watch Harvard Justice Free"
  },
  {
    id: 11,
    shelf: true,
    callNo: "PG-132",
    institution: "STRATEGY",
    title: "The Art of War",
    author: "Sun Tzu · Ancient Chinese Classic",
    category: "philosophy",
    tags: ["philosophy", "wealth", "classics"],
    kind: "Full Public Domain Classic",
    duration: "13 Chapters · 2-Hour Read",
    spineBg: "#26221C",
    spineAccent: "#E9BC62",
    spineHeight: 88,
    spineWidth: 50,
    summary: "Thirteen compressed chapters on asymmetric leverage, positioning, timing, and winning before conflict even starts. Essential strategy reading for founders and operators.",
    takeaways: [
      "Win through positioning and information advantage rather than brute force.",
      "Compact enough to finish in a single snowy winter evening and revisit all year.",
      "Free full-text translation ready online or downloadable to Kindle/EPUB."
    ],
    url: "https://www.gutenberg.org/ebooks/132",
    cta: "Read The Art of War Free"
  },
  {
    id: 12,
    shelf: true,
    callNo: "COS 226",
    institution: "PRINCETON",
    title: "Princeton Algorithms I & II",
    author: "Prof. Robert Sedgewick & Kevin Wayne · Princeton",
    category: "ivy",
    tags: ["ivy", "ai"],
    kind: "Full Online Textbook + Lectures",
    duration: "Complete Open Book + Video Course",
    spineBg: "#1F262E",
    spineAccent: "#F59E0B",
    spineHeight: 96,
    spineWidth: 56,
    summary: "Princeton's renowned data structures and algorithms masterclass covering sorting, balanced search trees, graphs, shortest paths, and string processing.",
    takeaways: [
      "Build bulletproof algorithmic intuition for systems engineering and top technical interviews.",
      "Free complete web book, code visualizations, and exercises directly from Princeton CS.",
      "Pairs seamlessly with MIT 6.006 for elite computer science fundamentals."
    ],
    url: "https://algs4.cs.princeton.edu/home/",
    cta: "Open Princeton Book Free"
  },

  // ===== EXPANDED CURATED IVY LEAGUE, AI, WEALTH, PHILOSOPHY & CLASSIC VAULT (60+ REAL FREE RESOURCES) =====
  {
    id: 13, callNo: "CS50AI", institution: "HARVARD", category: "ai", tags: ["ivy", "ai"],
    title: "CS50's Introduction to AI with Python", author: "Brian Yu & David Malan · Harvard",
    kind: "Full University Course", duration: "7 Weeks · Python Projects",
    spineBg: "#6E1D2A", spineAccent: "#F2C97D",
    summary: "Explore graph search, adversarial games, Bayesian networks, optimization, machine learning, and neural networks through hands-on Python projects.",
    takeaways: ["Code real AI engines for games, inference, optimization, and language.", "Official Harvard OpenCourseWare lectures, notes, and problem sets.", "Ideal follow-up right after CS50x."],
    url: "https://cs50.harvard.edu/ai/", cta: "Start Harvard CS50 AI Free"
  },
  {
    id: 14, callNo: "STAT 110", institution: "HARVARD", category: "ivy", tags: ["ivy", "ai", "wealth"],
    title: "Harvard Stat 110: Probability", author: "Prof. Joe Blitzstein · Harvard",
    kind: "Full Course + Free PDF Book", duration: "34 Lectures + Free Textbook",
    spineBg: "#561822", spineAccent: "#E8C170",
    summary: "Master probabilistic thinking, Bayes' theorem, distributions, Markov chains, and expected value — the mental toolkit behind AI, quant trading, and rational decisions.",
    takeaways: ["Includes the full free official textbook PDF and 34 Harvard lecture videos.", "Teaches story-proof intuition instead of dry formula memorization.", "Core foundation for ML, quant research, and risk thinking."],
    url: "https://projects.iq.harvard.edu/stat110/home", cta: "Open Harvard Stat 110 Free"
  },
  {
    id: 15, callNo: "CS231N", institution: "STANFORD", category: "ai", tags: ["ivy", "ai"],
    title: "Stanford CS231n: Deep Learning for Computer Vision", author: "Fei-Fei Li & Justin Johnson · Stanford",
    kind: "Stanford Course + Legendary Notes", duration: "16 Lectures + Assignments",
    spineBg: "#6B1D1D", spineAccent: "#F3D19C",
    summary: "Understand image models, CNNs, Vision Transformers, multimodal architectures, diffusion, and backpropagation with some of the clearest technical notes ever written.",
    takeaways: ["Famous visual explanation of backprop, attention, and vision architectures.", "Direct open course notes and assignment repos from Stanford.", "Essential for building multimodal and visual AI products in 2027."],
    url: "https://cs231n.stanford.edu/", cta: "Open Stanford CS231n Free"
  },
  {
    id: 16, callNo: "CS224N", institution: "STANFORD", category: "ai", tags: ["ivy", "ai"],
    title: "Stanford CS224n: NLP with Deep Learning", author: "Prof. Christopher Manning · Stanford",
    kind: "Full Stanford Course", duration: "20 Lectures + Transformer Labs",
    spineBg: "#5A1820", spineAccent: "#E8C170",
    summary: "Deep dive into how Large Language Models work under the hood: embeddings, Transformers, pretraining, post-training RLHF, reasoning, and retrieval.",
    takeaways: ["Updated yearly for modern frontier LLM architectures and alignment.", "Full lecture slides, readings, and PyTorch project specs free online.", "Must-study curriculum for serious 2027 AI engineers."],
    url: "https://web.stanford.edu/class/cs224n/", cta: "Open Stanford CS224n Free"
  },
  {
    id: 17, callNo: "MIT-MISS", institution: "MIT", category: "ai", tags: ["ivy", "ai"],
    title: "MIT: The Missing Semester of Your CS Education", author: "MIT CSAIL Instructors",
    kind: "Practical Engineering Course", duration: "11 Focused Lectures",
    spineBg: "#153230", spineAccent: "#6EE7B7",
    summary: "Master the terminal, Vim, Git internals, debugging, profiling, security, and automation tools that universities forget to teach but senior engineers use daily.",
    takeaways: ["Save hundreds of hours every year with shell mastery and Git power workflows.", "Crisp written notes paired with full video demos.", "Finishable in one productive January weekend."],
    url: "https://missing.csail.mit.edu/", cta: "Open Missing Semester Free"
  },
  {
    id: 18, callNo: "6.5840", institution: "MIT", category: "ivy", tags: ["ivy", "ai"],
    title: "MIT 6.5840: Distributed Systems", author: "Prof. Robert Morris · MIT",
    kind: "Graduate Systems Course", duration: "20 Lectures + Raft/MapReduce Labs",
    spineBg: "#1A2E2B", spineAccent: "#A7F3D0",
    summary: "The legendary MIT systems course where you implement MapReduce, Raft consensus, and a fault-tolerant sharded key-value store in Go.",
    takeaways: ["Understand consensus, replication, consistency models, and large-scale cloud reliability.", "All seminal papers (GFS, Raft, Spanner, Dynamo) linked directly.", "Separates junior coders from Staff distributed systems engineers."],
    url: "https://pdos.csail.mit.edu/6.824/", cta: "Open MIT Distributed Systems"
  },
  {
    id: 19, callNo: "FAST.AI", institution: "AI LAB", category: "ai", tags: ["ai"],
    title: "Practical Deep Learning for Coders", author: "Jeremy Howard · fast.ai",
    kind: "Top-Down Practical AI Course", duration: "2 Parts · Full Video + Free Book",
    spineBg: "#112A3E", spineAccent: "#38BDF8",
    summary: "Train and deploy state-of-the-art vision, tabular, NLP, and diffusion models from day one before peeling back the mathematical layers underneath.",
    takeaways: ["Zero-cost companion textbook + notebooks + full lectures.", "Teaches real-world engineering judgment, fine-tuning, and deployment.", "Perfect for builders who learn best by shipping real models."],
    url: "https://course.fast.ai/", cta: "Start fast.ai Free"
  },
  {
    id: 20, callNo: "FULLSTACK", institution: "HELSINKI", category: "ai", tags: ["ai"],
    title: "Full Stack Open (React, Node, TypeScript, GraphQL)", author: "University of Helsinki",
    kind: "Full Modern Web Curriculum", duration: "14 Parts · Free Certificate",
    spineBg: "#18283B", spineAccent: "#93C5FD",
    summary: "University-grade modern web engineering course covering React, Node.js, Express, TypeScript, testing, CI/CD, containers, and relational databases.",
    takeaways: ["Build production full-stack applications instead of toy todo tutorials.", "Includes real testing, Docker, TypeScript, and deployment workflows.", "Completely free and continuously updated."],
    url: "https://fullstackopen.com/en/", cta: "Start Full Stack Open Free"
  },
  {
    id: 21, callNo: "PSYC 110", institution: "YALE", category: "philosophy", tags: ["ivy", "philosophy"],
    title: "Yale: Introduction to Psychology", author: "Prof. Paul Bloom · Yale University",
    kind: "Open Yale Full Course", duration: "20 Lectures · Free Full Archive",
    spineBg: "#142645", spineAccent: "#E8C170",
    summary: "How do perception, memory, emotion, morality, bias, and happiness work? Paul Bloom delivers one of the most engaging psychology series ever filmed.",
    takeaways: ["Understand cognitive biases, behavioral triggers, and human motivation scientifically.", "Invaluable for product designers, writers, founders, and self-awareness.", "Complete videos, readings, and transcripts free from Open Yale."],
    url: "https://oyc.yale.edu/psychology/psyc-110", cta: "Watch Yale Psychology Free"
  },
  {
    id: 22, callNo: "PHIL 176", institution: "YALE", category: "philosophy", tags: ["ivy", "philosophy"],
    title: "Yale: Death (Philosophy of Existence & Meaning)", author: "Prof. Shelly Kagan · Yale University",
    kind: "Open Yale Classic Series", duration: "26 Lectures",
    spineBg: "#1B2336", spineAccent: "#F1C97A",
    summary: "Shelly Kagan sits cross-legged on a Yale desk and examines the nature of consciousness, personal identity, mortality, and how knowing life ends changes how you live.",
    takeaways: ["A viral Yale classic watched by millions around the world.", "Clarifies priorities and purpose better than any self-help book.", "Full 26-lecture archive completely free online."],
    url: "https://oyc.yale.edu/death/phil-176", cta: "Open Yale PHIL 176 Free"
  },
  {
    id: 23, callNo: "ECON 159", institution: "YALE", category: "wealth", tags: ["ivy", "wealth", "philosophy"],
    title: "Yale: Game Theory", author: "Prof. Ben Polak · Yale University",
    kind: "Open Yale Full Course", duration: "24 Lectures + Problem Sets",
    spineBg: "#162A44", spineAccent: "#D8B979",
    summary: "Learn strategic thinking, Nash equilibrium, auctions, signaling, incentives, and repeated games — the hidden math behind negotiation, startups, and competition.",
    takeaways: ["Spot misaligned incentives and strategic traps in business and markets instantly.", "Accessible math paired with memorable real-world examples.", "Full video archive and worksheets free via Open Yale."],
    url: "https://oyc.yale.edu/economics/econ-159", cta: "Watch Yale Game Theory Free"
  },
  {
    id: 24, callNo: "PG-ESSAYS", institution: "STARTUPS", category: "wealth", tags: ["wealth", "ai"],
    title: "Paul Graham: Complete Essays Archive", author: "Paul Graham · Co-Founder of Y Combinator",
    kind: "220+ Free Essays", duration: "Read Online · Timeless Canon",
    spineBg: "#6B2E14", spineAccent: "#F8D49A",
    summary: "The essays that shaped Silicon Valley: How to Do Great Work, Do Things That Don't Scale, Maker's Schedule, Founder Mode, and How to Make Wealth.",
    takeaways: ["Start with 'How to Do Great Work' and 'Do Things That Don't Scale' on Jan 1.", "Crystal-clear writing that upgrades how you choose projects and ambition.", "All 220+ essays hosted free forever."],
    url: "https://paulgraham.com/articles.html", cta: "Read Paul Graham Free"
  },
  {
    id: 25, callNo: "ALMANACK", institution: "WEALTH", category: "wealth", tags: ["wealth", "philosophy"],
    title: "The Almanack of Naval Ravikant", author: "Eric Jorgenson · Official Free Edition",
    kind: "Official Free Full Book", duration: "242 Pages · Free PDF & Web",
    spineBg: "#1C2A24", spineAccent: "#E8C170",
    summary: "A field guide to building wealth without getting lucky and cultivating calm happiness through specific knowledge, accountability, code, and media leverage.",
    takeaways: ["Master permissionless leverage: code and media working while you sleep.", "Distills a decade of founder wisdom into crisp mental models.", "Published officially free to read and download at navalmanack.com."],
    url: "https://www.navalmanack.com/", cta: "Read Official Free Edition"
  },
  {
    id: 26, callNo: "DAMODARAN", institution: "NYU STERN", category: "wealth", tags: ["wealth", "ivy"],
    title: "Valuation & Corporate Finance (Full MBA Course)", author: "Prof. Aswath Damodaran · NYU Stern",
    kind: "Full MBA Curriculum + Spreadsheets", duration: "26 Sessions + Free Excel Models",
    spineBg: "#2E1C44", spineAccent: "#E9C87B",
    summary: "The 'Dean of Valuation' publishes his entire NYU Stern MBA valuation course, live datasets, and DCF spreadsheets completely free every single year.",
    takeaways: ["Learn to value public tech stocks, AI startups, and cash-flowing businesses rigorously.", "Download real valuation spreadsheets and global industry multiples free.", "Zero paywall, straight from NYU Stern."],
    url: "https://pages.stern.nyu.edu/~adamodar/", cta: "Open NYU Valuation Free"
  },
  {
    id: 27, callNo: "8.01X", institution: "MIT", category: "ivy", tags: ["ivy"],
    title: "MIT 8.01 / 8.02: Classical Mechanics & Electromagnetism", author: "MIT OpenCourseWare Physics",
    kind: "Full MIT Physics Sequence", duration: "70+ Lectures + Problem Sets",
    spineBg: "#1E2B38", spineAccent: "#7DD3FC",
    summary: "First-principles physics from Newton's laws and energy conservation to Maxwell's equations and optics, straight from MIT's core undergraduate curriculum.",
    takeaways: ["Train true first-principles reasoning instead of reasoning by analogy.", "Complete problem sets, exams, and concept videos free on MIT OCW.", "Great brain workout for technical founders and builders."],
    url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/", cta: "Open MIT Physics Free"
  },
  {
    id: 28, callNo: "FEYNMAN", institution: "CALTECH", category: "ivy", tags: ["ivy", "philosophy"],
    title: "The Feynman Lectures on Physics (Volumes I–III)", author: "Richard P. Feynman · Caltech Official Free Site",
    kind: "Official Free Complete 3-Volume Set", duration: "115 Iconic Chapters · Free Web",
    spineBg: "#5B2918", spineAccent: "#F4CE85",
    summary: "Nobel laureate Richard Feynman's legendary Caltech lectures — universally hailed as the finest scientific writing of the 20th century, hosted free in crisp HTML + MathJax.",
    takeaways: ["Learn how one of history's sharpest minds explains complex ideas with sheer joy.", "All 3 volumes (Mechanics, Electromagnetism, Quantum) free directly from Caltech.", "Zero account required, beautifully typeset for browser reading."],
    url: "https://www.feynmanlectures.caltech.edu/", cta: "Read Feynman Lectures Free"
  },
  {
    id: 29, callNo: "PG-28054", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "The Brothers Karamazov", author: "Fyodor Dostoevsky · 1880",
    kind: "Full Public Domain Masterpiece", duration: "800 Pages · Free Full Book",
    spineBg: "#391A25", spineAccent: "#E8C170",
    summary: "Dostoevsky's crowning epic exploring faith, doubt, free will, family, and love through three unforgettable brothers and 'The Grand Inquisitor'.",
    takeaways: ["Widely ranked among the top 3 novels ever written by Einstein, Freud, and Wittgenstein.", "Rich philosophical dialogue that rewards slow winter reading.", "Free full-text and e-reader formats on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/28054", cta: "Read Full Book Free"
  },
  {
    id: 30, callNo: "PG-1232", institution: "STRATEGY", category: "philosophy", tags: ["philosophy", "wealth", "classics"],
    title: "The Prince", author: "Niccolo Machiavelli · 1532",
    kind: "Full Public Domain Classic", duration: "110 Pages · 3-Hour Read",
    spineBg: "#331D1E", spineAccent: "#E8B968",
    summary: "The unsentimental Renaissance handbook on power, statecraft, optics, alliances, and decisive leadership written from firsthand political exile.",
    takeaways: ["Understand how power, reputation, and incentives operate in real organizations.", "Short, punchy, and surprisingly modern 500 years later.", "Instant free browser and EPUB reading via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1232", cta: "Read The Prince Free"
  },
  {
    id: 31, callNo: "PG-1497", institution: "PHILOSOPHY", category: "philosophy", tags: ["philosophy", "classics"],
    title: "The Republic", author: "Plato · 375 BC",
    kind: "Full Public Domain Classic", duration: "10 Books · Free Full Text",
    spineBg: "#222938", spineAccent: "#E5C07B",
    summary: "Socrates debates justice, truth, education, and the Allegory of the Cave — the foundational dialogue of Western philosophy and political thought.",
    takeaways: ["Master the Socratic method of exposing hidden assumptions through questions.", "Read the original Allegory of the Cave directly from the source.", "Free unabridged translation ready instantly."],
    url: "https://www.gutenberg.org/ebooks/1497", cta: "Read The Republic Free"
  },
  {
    id: 32, callNo: "SENECA", institution: "PHILOSOPHY", category: "philosophy", tags: ["philosophy", "classics"],
    title: "Letters from a Stoic (Epistulae Morales)", author: "Lucius Annaeus Seneca",
    kind: "Full Public Domain Letters", duration: "124 Short Letters · Free Online",
    spineBg: "#252A26", spineAccent: "#D9B872",
    summary: "Warm, razor-sharp letters to a friend on how to use time wisely, stop worrying about status, endure setbacks, and live deeply rather than hurriedly.",
    takeaways: ["Start with Letter 1 ('On Saving Time') and Letter 13 ('On Groundless Fears').", "Each letter takes 5 minutes to read with your morning coffee.", "Complete free public-domain collection on Wikisource."],
    url: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius", cta: "Read Seneca's Letters Free"
  },
  {
    id: 33, callNo: "PG-1998", institution: "PHILOSOPHY", category: "philosophy", tags: ["philosophy", "classics"],
    title: "Thus Spoke Zarathustra", author: "Friedrich Nietzsche · 1883",
    kind: "Full Public Domain Classic", duration: "Full Philosophical Novel",
    spineBg: "#2C1E2F", spineAccent: "#E8C170",
    summary: "Nietzsche's poetic manifesto on self-overcoming, creative courage, eternal recurrence, and forging your own values instead of sleepwalking through convention.",
    takeaways: ["Challenges comfortable conformity with unforgettable aphorisms.", "Best read slowly alongside Meditations for sharp philosophical contrast.", "Free complete text ready via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1998", cta: "Read Full Book Free"
  },
  {
    id: 34, callNo: "PG-5200", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "Metamorphosis", author: "Franz Kafka · 1915",
    kind: "Full Public Domain Novella", duration: "70 Pages · 1-Evening Read",
    spineBg: "#2B2622", spineAccent: "#E0B46A",
    summary: "Gregor Samsa wakes one morning transformed into an insect — Kafka's haunting, darkly funny mirror of modern burnout, obligation, and alienation.",
    takeaways: ["One of the most influential works of 20th-century fiction in under 2 hours.", "Instant free reading in clean digital typography.", "A classic winter midnight read."],
    url: "https://www.gutenberg.org/ebooks/5200", cta: "Read Metamorphosis Free"
  },
  {
    id: 35, callNo: "PG-84", institution: "CLASSIC", category: "classics", tags: ["classics", "ai"],
    title: "Frankenstein; Or, The Modern Prometheus", author: "Mary Shelley · 1818",
    kind: "Full Public Domain Novel", duration: "280 Pages · Free Full Book",
    spineBg: "#182A29", spineAccent: "#86EFAC",
    summary: "Written at age 18, Mary Shelley's timeless allegory of creation, hubris, and responsibility feels eerily urgent in the era of frontier AI.",
    takeaways: ["Far deeper and more philosophical than its pop-culture monster stereotype.", "Opens and closes on the frozen Arctic ice — peak winter atmosphere.", "Free full text and EPUB via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/84", cta: "Read Frankenstein Free"
  },
  {
    id: 36, callNo: "PG-1184", institution: "CLASSIC", category: "classics", tags: ["classics"],
    title: "The Count of Monte Cristo", author: "Alexandre Dumas · 1844",
    kind: "Full Public Domain Epic", duration: "1,200 Pages · Ultimate Page-Turner",
    spineBg: "#1C2438", spineAccent: "#F3CE82",
    summary: "Betrayed, imprisoned for 14 years, escaped to uncover a hidden fortune, and transformed into an unstoppable strategist — the greatest adventure and revenge saga ever told.",
    takeaways: ["Unputdownable pacing that makes 1,200 pages fly by.", "A masterclass in patience, discipline, and reinvention.", "Complete unabridged edition free on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1184", cta: "Read Monte Cristo Free"
  },
  {
    id: 37, callNo: "PG-1661", institution: "CLASSIC", category: "classics", tags: ["classics"],
    title: "The Adventures of Sherlock Holmes", author: "Arthur Conan Doyle · 1892",
    kind: "12 Classic Detective Stories", duration: "300 Pages · Cozy Winter Reads",
    spineBg: "#2F221A", spineAccent: "#E8C170",
    summary: "Twelve iconic Baker Street mysteries showcasing razor-sharp deductive reasoning, observation, and foggy London atmosphere.",
    takeaways: ["Sharpens observational thinking and pattern recognition.", "Each short story fits cleanly into a cozy 30-minute evening session.", "Free full collection on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1661", cta: "Read Sherlock Holmes Free"
  },
  {
    id: 38, callNo: "PG-1342", institution: "CLASSIC", category: "classics", tags: ["classics"],
    title: "Pride and Prejudice", author: "Jane Austen · 1813",
    kind: "Full Public Domain Novel", duration: "380 Pages · Free Full Book",
    spineBg: "#42202E", spineAccent: "#F4D19B",
    summary: "Sparkling wit, sharp social psychology, and unforgettable characters exploring first impressions, pride, class, and independent judgment.",
    takeaways: ["A masterclass in crisp ironic dialogue and character craft.", "One of the most re-read books in English literature.", "Free unabridged reader via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1342", cta: "Read Full Novel Free"
  },
  {
    id: 39, callNo: "PG-174", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "The Picture of Dorian Gray", author: "Oscar Wilde · 1890",
    kind: "Full Public Domain Novel", duration: "240 Pages · Free Full Book",
    spineBg: "#1F2623", spineAccent: "#E2C07A",
    summary: "A young man stays forever youthful while a hidden portrait records every moral decay — Oscar Wilde's darkly dazzling meditation on vanity, art, and temptation.",
    takeaways: ["Packed with razor-sharp epigrams on nearly every page.", "Compelling, atmospheric gothic read for winter nights.", "Free instant edition via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/174", cta: "Read Dorian Gray Free"
  },
  {
    id: 40, callNo: "PG-2600", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "War and Peace", author: "Leo Tolstoy · 1869",
    kind: "Full Public Domain Epic", duration: "1,225 Pages · 2027 Reading Goal",
    spineBg: "#28232E", spineAccent: "#E8C170",
    summary: "The sweeping panorama of aristocratic Russia during the Napoleonic era — love, ambition, history, and the search for authentic meaning.",
    takeaways: ["The ultimate 2027 'read 15 pages a day' big-book challenge.", "Tolstoy's realism makes 19th-century characters feel vividly alive today.", "Complete unabridged Maude/Garnett edition free online."],
    url: "https://www.gutenberg.org/ebooks/2600", cta: "Read War and Peace Free"
  },
  {
    id: 41, callNo: "PG-345", institution: "CLASSIC", category: "classics", tags: ["classics"],
    title: "Dracula", author: "Bram Stoker · 1897",
    kind: "Full Public Domain Gothic Novel", duration: "418 Pages · Free Full Book",
    spineBg: "#3D1218", spineAccent: "#E8B974",
    summary: "Told entirely through diary entries, letters, and ship logs — the original gothic masterpiece that invented modern vampire mythology.",
    takeaways: ["Unmatched wintry Carpathian mountain atmosphere.", "Clever epistolary pacing that reads surprisingly fast.", "Free full text on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/345", cta: "Read Dracula Free"
  },
  {
    id: 42, callNo: "PG-2701", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "Moby-Dick; Or, The Whale", author: "Herman Melville · 1851",
    kind: "Full Public Domain Classic", duration: "635 Pages · Free Full Book",
    spineBg: "#132936", spineAccent: "#7DD3FC",
    summary: "Captain Ahab's obsessive voyage across the seas — half sea adventure, half philosophical encyclopedia of obsession, nature, and fate.",
    takeaways: ["Contains some of the most electrifying prose ever written in English.", "Deep meditation on obsession versus wisdom.", "Free full-text and EPUB edition on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/2701", cta: "Read Moby-Dick Free"
  },
  {
    id: 43, callNo: "OSSU-CS", institution: "OPEN CS", category: "ivy", tags: ["ivy", "ai"],
    title: "OSSU: Complete Free 4-Year Computer Science Degree", author: "Open Source Society University",
    kind: "Full Self-Taught CS Roadmap", duration: "MIT · Harvard · Princeton · Stanford",
    spineBg: "#172E28", spineAccent: "#34D399",
    summary: "A rigorously curated, community-maintained complete undergraduate Computer Science curriculum built 100% from free top-university courses.",
    takeaways: ["Follows official ACM/IEEE CS degree standards at $0 tuition.", "Links directly to MIT, Harvard, Princeton, and Stanford open courses.", "The cleanest structured 2027 self-study path on GitHub."],
    url: "https://github.com/ossu/computer-science", cta: "Open OSSU Roadmap Free"
  },
  {
    id: 44, callNo: "OSTEP", institution: "SYSTEMS", category: "ai", tags: ["ivy", "ai"],
    title: "Operating Systems: Three Easy Pieces", author: "Remzi & Andrea Arpaci-Dusseau · UW-Madison",
    kind: "Free Full Systems Textbook", duration: "50+ Chapters · Free PDFs",
    spineBg: "#1D2638", spineAccent: "#93C5FD",
    summary: "The single most beloved operating systems textbook ever written — virtualization, concurrency, locks, threads, and persistence explained with humor and clarity.",
    takeaways: ["Master processes, virtual memory, concurrency bugs, and file systems deeply.", "Every chapter published completely free by the authors.", "Turns mysterious production crashes into crystal-clear mechanics."],
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", cta: "Read OSTEP Book Free"
  },
  {
    id: 45, callNo: "DDIA-SYS", institution: "SYSTEMS", category: "ai", tags: ["ai"],
    title: "System Design Primer (300K+ GitHub Stars)", author: "Donne Martin · Open Source",
    kind: "Interactive Architecture Guide", duration: "Complete Diagrams + Flashcards",
    spineBg: "#162A34", spineAccent: "#6EE7B7",
    summary: "Learn how to architect scalable internet systems: load balancers, caching, sharding, CDNs, message queues, replication, and real-world system breakdowns.",
    takeaways: ["Covers Twitter, Uber, Dropbox, and URL shortener scale architectures.", "Includes visual diagrams and Anki study decks.", "100% free and open-source on GitHub."],
    url: "https://github.com/donnemartin/system-design-primer", cta: "Open System Design Free"
  },
  {
    id: 46, callNo: "ELQ-JS", institution: "CODING", category: "ai", tags: ["ai"],
    title: "Eloquent JavaScript (4th Edition)", author: "Marijn Haverbeke · Official Free Book",
    kind: "Interactive Online Book + Sandbox", duration: "21 Chapters · Live Code",
    spineBg: "#332B14", spineAccent: "#F6D56F",
    summary: "A beautifully crafted modern introduction to JavaScript, functional thinking, async programming, browser DOM, Canvas, and Node.js with live in-browser code.",
    takeaways: ["Run and edit every single example directly inside the web book.", "Includes 5 real projects including a platform game and pixel art editor.", "Officially free online forever."],
    url: "https://eloquentjavascript.net/", cta: "Read Eloquent JS Free"
  },
  {
    id: 47, callNo: "CRAFT-INT", institution: "CODING", category: "ai", tags: ["ai"],
    title: "Crafting Interpreters", author: "Robert Nystrom · Official Free Web Book",
    kind: "Full Illustrated Book", duration: "30 Chapters · Hand-Drawn Diagrams",
    spineBg: "#342219", spineAccent: "#F3BE78",
    summary: "Build two complete programming languages from scratch (a tree-walk interpreter in Java and a fast bytecode VM in C) with gorgeous hand-drawn illustrations.",
    takeaways: ["One of the highest-craft technical books ever published.", "Every single line of code explained cleanly without magic.", "Completely free to read online at craftinginterpreters.com."],
    url: "https://craftinginterpreters.com/", cta: "Read Crafting Interpreters"
  },
  {
    id: 48, callNo: "STND-EBK", institution: "CURATED", category: "classics", tags: ["classics", "philosophy"],
    title: "Standard Ebooks: 1,100+ Hand-Typeset Classics", author: "Standard Ebooks Volunteer Typography",
    kind: "Luxury Free Ebook Collection", duration: "1,100+ Proofread Books · Free EPUB",
    spineBg: "#242228", spineAccent: "#E8C170",
    summary: "Public-domain masterpieces lovingly formatted with real book typography, fine art covers, modern punctuation, and zero OCR typos — Kindle, Apple Books, and Kobo ready.",
    takeaways: ["Best reading experience on Earth for free classic literature.", "Zero ads, zero DRM, museum-grade covers and formatting.", "Pairs cleanly with Project Gutenberg's 75,000+ catalog."],
    url: "https://standardebooks.org/ebooks", cta: "Browse Standard Ebooks"
  },
  {
    id: 49, callNo: "GUTENBERG", institution: "75,000+", category: "classics", tags: ["classics", "philosophy"],
    title: "Project Gutenberg: 75,000+ Free Public Domain Books", author: "World's First Digital Library (est. 1971)",
    kind: "Full 75,000+ Book Vault", duration: "HTML · EPUB · Kindle · Plain Text",
    spineBg: "#1F2E22", spineAccent: "#A7F3D0",
    summary: "Over 75,000 complete free books spanning philosophy, science, history, poetry, and world fiction — plus searchable live directly from the search bar right on this page.",
    takeaways: ["Search any classic title or author right in our search bar above via live API.", "Zero sign-up, zero fees, legal worldwide public-domain archive.", "Download to any e-reader or read immediately in your browser."],
    url: "https://www.gutenberg.org/", cta: "Explore 75,000+ Books"
  },
  {
    id: 50, callNo: "MIT-OCW", institution: "MIT", category: "ivy", tags: ["ivy", "ai", "wealth"],
    title: "MIT OpenCourseWare: All 2,500+ MIT Courses", author: "Massachusetts Institute of Technology",
    kind: "Complete University Archive", duration: "2,500+ Courses · Free Forever",
    spineBg: "#18332F", spineAccent: "#6EE7B7",
    summary: "Virtually the entire MIT undergraduate and graduate curriculum — Computer Science, AI, Mathematics, Physics, Economics, Architecture, and Finance — open to everyone.",
    takeaways: ["Includes full lecture videos, syllabi, exams, and reading lists.", "Completely free, no registration, Creative Commons licensed.", "The greatest open educational gift ever put online."],
    url: "https://ocw.mit.edu/", cta: "Browse 2,500+ MIT Courses"
  },
  {
    id: 51, callNo: "OPEN-LIB", institution: "ARCHIVE", category: "classics", tags: ["classics", "wealth", "philosophy"],
    title: "Open Library & Internet Archive Books", author: "Non-Profit Digital Library",
    kind: "Millions of Cataloged & Borrowable Books", duration: "Free Digital Lending + Public Domain",
    spineBg: "#252B36", spineAccent: "#E8C170",
    summary: "One web page for every book ever published: browse millions of titles, read hundreds of thousands of open books directly, and borrow modern titles digitally for free.",
    takeaways: ["Massive coverage of history, science, design, biography, and modern nonfiction.", "Free non-profit mission preserving human knowledge online.", "Track your reading lists and discover forgotten classics."],
    url: "https://openlibrary.org/", cta: "Explore Open Library Free"
  },
  {
    id: 52, callNo: "CS50W", institution: "HARVARD", category: "ai", tags: ["ivy", "ai"],
    title: "Harvard CS50W: Web Programming with Python & JS", author: "Brian Yu & David Malan · Harvard",
    kind: "Full University Course", duration: "12 Weeks · 6 Real Projects",
    spineBg: "#691E2B", spineAccent: "#F4CE85",
    summary: "Pick up where CS50x leaves off: dive deep into database design, scalability, security, UI craft, testing, CI/CD, and shipping full web applications.",
    takeaways: ["Build a search engine, wiki, auction marketplace, email app, and social network.", "Zero cost for all lectures, notes, and project specifications.", "Battle-tested curriculum for aspiring 2027 indie builders."],
    url: "https://cs50.harvard.edu/web/", cta: "Start Harvard CS50W Free"
  },
  {
    id: 53, callNo: "STAN-183B", institution: "STANFORD", category: "wealth", tags: ["ivy", "wealth"],
    title: "Stanford CS183B: How to Start a Startup", author: "Sam Altman, Peter Thiel, Brian Chesky, Paul Graham",
    kind: "Iconic Stanford Lecture Series", duration: "20 Full Lectures · Free Archive",
    spineBg: "#5E1A22", spineAccent: "#F2CA7E",
    summary: "Sam Altman's legendary Stanford class featuring guest lectures from Peter Thiel, Brian Chesky, Reid Hoffman, Ben Horowitz, and Marc Andreessen.",
    takeaways: ["Timeless lessons on monopoly strategy, company culture, sales, and product-market fit.", "All 20 full Stanford lectures and transcripts free online.", "Required watching before launching anything in 2027."],
    url: "https://startupclass.samaltman.com/", cta: "Watch All 20 Lectures Free"
  },
  {
    id: 54, callNo: "15.401", institution: "MIT SLOAN", category: "wealth", tags: ["ivy", "wealth"],
    title: "MIT Sloan 15.401: Finance Theory I", author: "Prof. Andrew Lo · MIT Sloan",
    kind: "Full MIT MBA Finance Course", duration: "24 Lectures + Case Studies",
    spineBg: "#1A322E", spineAccent: "#E8C170",
    summary: "MIT Sloan's flagship MBA finance course covering present value, fixed income, equity valuation, portfolio theory, CAPM, options, and market efficiency.",
    takeaways: ["Learn rigorous Wall Street & quant finance math directly from MIT Sloan.", "Full video lectures, slides, and practice exams free on MIT OCW.", "Pairs cleanly with Yale Financial Markets."],
    url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/", cta: "Open MIT Finance Free"
  },
  {
    id: 55, callNo: "PG-16", institution: "CLASSIC", category: "classics", tags: ["classics"],
    title: "The Odyssey", author: "Homer · Classical Epic",
    kind: "Full Public Domain Epic", duration: "24 Books · Free Full Text",
    spineBg: "#1B2E3C", spineAccent: "#F3CE82",
    summary: "Odysseus's ten-year journey home across mythical seas — the foundational epic of cleverness, endurance, loyalty, and storytelling itself.",
    takeaways: ["The origin story of Western adventure literature.", "Surprisingly sharp, witty, and suspenseful from Book 1.", "Free complete edition ready on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1727", cta: "Read The Odyssey Free"
  },
  {
    id: 56, callNo: "3B1B", institution: "MATH", category: "ai", tags: ["ai", "ivy"],
    title: "Essence of Linear Algebra, Calculus & Neural Nets", author: "Grant Sanderson · 3Blue1Brown",
    kind: "Visual Mathematics Masterpieces", duration: "Interactive Lessons + Videos",
    spineBg: "#162A3E", spineAccent: "#60A5FA",
    summary: "Experience the visual geometry behind linear algebra, calculus, Fourier transforms, attention mechanisms, and transformers with stunning animations.",
    takeaways: ["Turns intimidating equations into unforgettable visual intuition.", "Includes dedicated Transformers & LLM deep-dive visual lessons.", "100% free visual math library online."],
    url: "https://www.3blue1brown.com/", cta: "Explore 3Blue1Brown Free"
  },
  {
    id: 57, callNo: "D2L.AI", institution: "AI BOOK", category: "ai", tags: ["ai", "ivy"],
    title: "Dive into Deep Learning (Interactive Free Book)", author: "Aston Zhang, Zachary Lipton, Mu Li, Alex Smola",
    kind: "Interactive Deep Learning Textbook", duration: "Adopted by 500+ Universities",
    spineBg: "#142B35", spineAccent: "#6EE7B7",
    summary: "An open-source, interactive deep learning textbook with runnable PyTorch/JAX code, math, and exercises adopted at Stanford, MIT, and Berkeley.",
    takeaways: ["Covers fundamentals through Transformers, Attention, and modern architectures.", "Completely free HTML, PDF, and Jupyter notebooks.", "Great reference book to keep open alongside your 2027 coding projects."],
    url: "https://d2l.ai/", cta: "Read d2l.ai Book Free"
  },
  {
    id: 58, callNo: "LAW-DESIGN", institution: "DESIGN", category: "ai", tags: ["ai", "philosophy"],
    title: "Laws of UX & Practical Typography", author: "Jon Yablonski & Matthew Butterick",
    kind: "Free Visual Craft Guides", duration: "Complete Interactive Reference",
    spineBg: "#252031", spineAccent: "#E8C170",
    summary: "Essential cognitive psychology principles and editorial typography craft that immediately elevate interfaces, writing, and products from amateur to studio-grade.",
    takeaways: ["Learn Hick's Law, Fitts's Law, Jakob's Law, and visual hierarchy rules.", "Immediately visible upgrade in every website or app you ship in 2027.", "Completely free interactive reference."],
    url: "https://lawsofux.com/", cta: "Open Laws of UX Free"
  },
  {
    id: 59, callNo: "PG-4363", institution: "PHILOSOPHY", category: "philosophy", tags: ["philosophy", "classics"],
    title: "Beyond Good and Evil", author: "Friedrich Nietzsche · 1886",
    kind: "Full Public Domain Philosophy", duration: "296 Aphorisms · Free Text",
    spineBg: "#291E2A", spineAccent: "#E5C07B",
    summary: "A provocative critique of herd morality, dogma, and intellectual laziness — written in sharp, electric aphorisms that test every belief you hold.",
    takeaways: ["Each short numbered section can be read and reflected on in minutes.", "Essential reading for independent thinkers and creators.", "Free complete translation via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/4363", cta: "Read Full Book Free"
  },
  {
    id: 60, callNo: "ARXIV-CS", institution: "RESEARCH", category: "ai", tags: ["ai", "ivy"],
    title: "arXiv AI & Computer Science Frontier Papers", author: "Cornell University Open Preprint Archive",
    kind: "2,400,000+ Free Research Papers", duration: "Updated Daily · Full PDFs",
    spineBg: "#3D1C1E", spineAccent: "#F5C469",
    summary: "Read breakthrough AI, machine learning, physics, and quantitative finance research papers the exact day labs release them — completely free from Cornell.",
    takeaways: ["Read Attention Is All You Need and the latest 2026–2027 reasoning papers straight from the source.", "Zero academic paywalls, open PDF downloads.", "The daily newspaper of frontier builders."],
    url: "https://arxiv.org/list/cs.AI/recent", cta: "Browse Latest AI Papers"
  }
];

window.WL_TRACKS = {
  ai: {
    title: "2027 AI & Builder Track",
    subtitle: "Go from fundamentals to shipping frontier AI systems",
    ids: [1, 2, 4, 5, 17, 45]
  },
  philosophy: {
    title: "2027 Clarity & Stoic Track",
    subtitle: "Unshakeable focus, judgment, and moral clarity",
    ids: [3, 10, 11, 21, 22, 32]
  },
  wealth: {
    title: "2027 Wealth & Founder Track",
    subtitle: "Markets, game theory, leverage, and company building",
    ids: [6, 9, 23, 24, 25, 53]
  },
  classics: {
    title: "2027 Midnight Classics Track",
    subtitle: "Six unforgettable masterpieces for snowy winter nights",
    ids: [7, 29, 34, 35, 36, 37]
  }
};
