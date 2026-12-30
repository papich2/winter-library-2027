window.WL_CONFIG = {
  brand: "library2027.xyz",
  title: "The 2027 Midnight Library",
  handle: "crlaze",
  displayName: "Crláze",
  postId: "2138210529462125004",
  postUrl: "https://x.com/crlaze/status/2138210529462125004",
  followUrl: "https://x.com/intent/follow?screen_name=crlaze",
  passKey: "wl_2027_library_pass_v2",
  stepKey: "wl_2027_gate_step_v2",
  shelfKey: "wl_2027_saved_shelf_v1",
  passHours: 24,
  verifySeconds: 4,
  unlockedPreviewCount: 3,
  totalLibraryCount: "108,420+",
};

// Curated 2027 Midnight Library Catalog:
// Iconic all-time bestsellers (via legal Open Library digital lending & Project Gutenberg)
// + 100% real, free Ivy League courses (Harvard, MIT, Stanford, Yale, Princeton, Karpathy) + Public Domain Classics.
// First 12 entries populate the Interactive 3D Walnut Bookshelf in the Hero!
window.WL_CATALOG = [
  // ===== 12 HERO 3D WALNUT BOOKSHELF FLAGSHIPS =====
  {
    id: 1, coverImg: "covers/book_1.jpg",
    shelf: true,
    spineLabel: "Harry Potter",
    callNo: "HP-01",
    institution: "BESTSELLER",
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling · 1997 (120M+ Copies Sold)",
    category: "popular",
    tags: ["popular", "classics"],
    kind: "All-Time Global Bestseller",
    duration: "309 Pages · Free Open Library Lending",
    spineBg: "#6E1824",
    spineAccent: "#F6D684",
    spineHeight: 100,
    spineWidth: 58,
    summary: "The midnight letter from Hogwarts that started the most read modern fantasy saga in history. Eleven-year-old Harry steps through Platform 9 3/4 into a hidden world of spells, friendship, and dark secrets.",
    takeaways: [
      "The #1 most beloved winter comfort reread on Earth, packed with cozy Great Hall feasts and snowy Hogwarts nights.",
      "405+ cataloged international editions available to explore and borrow digitally via non-profit Open Library.",
      "Pair with Chamber of Secrets, Prisoner of Azkaban, Goblet of Fire, and Deathly Hallows right inside the vault."
    ],
    url: "https://openlibrary.org/works/OL82563W",
    cta: "Borrow & Read on Open Library"
  },
  {
    id: 2, coverImg: "covers/book_2.jpg",
    shelf: true,
    spineLabel: "Lord of the Rings",
    callNo: "LOTR",
    institution: "BESTSELLER",
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien · 1954 (150M+ Copies Sold)",
    category: "popular",
    tags: ["popular", "classics"],
    kind: "Fantasy Masterpiece Trilogy",
    duration: "1,178 Pages · Free Open Library Lending",
    spineBg: "#183526",
    spineAccent: "#F2C97D",
    spineHeight: 100,
    spineWidth: 60,
    summary: "The defining epic of modern literature. Across the Shire, Rivendell, Moria, and Mordor, the Fellowship carries the One Ring against an ancient darkness.",
    takeaways: [
      "Invented the blueprint for modern world-building, fantasy epics, RPGs, and cinema.",
      "Best experienced slowly during quiet January nights with fireplace crackle on.",
      "253+ cataloged editions accessible via non-profit Open Library digital borrowing."
    ],
    url: "https://openlibrary.org/works/OL27448W",
    cta: "Borrow & Read on Open Library"
  },
  {
    id: 3, coverImg: "covers/course_3.svg",
    shelf: true,
    spineLabel: "Harvard CS50x",
    callNo: "CS50X",
    institution: "HARVARD",
    title: "CS50x: Introduction to Computer Science",
    author: "Prof. David J. Malan · Harvard University",
    category: "ivy",
    tags: ["ivy", "ai"],
    kind: "Full University Course",
    duration: "11 Weeks · Free Certificate Track",
    spineBg: "#5E1928",
    spineAccent: "#F2C97D",
    spineHeight: 97,
    spineWidth: 56,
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
    id: 4, coverImg: "covers/book_4.jpg",
    shelf: true,
    spineLabel: "Dune",
    callNo: "DUNE",
    institution: "BESTSELLER",
    title: "Dune",
    author: "Frank Herbert · 1965 (World's #1 Sci-Fi Novel)",
    category: "popular",
    tags: ["popular", "classics", "philosophy"],
    kind: "Sci-Fi Masterpiece",
    duration: "658 Pages · Free Open Library Lending",
    spineBg: "#623716",
    spineAccent: "#F8D489",
    spineHeight: 99,
    spineWidth: 58,
    summary: "On the desert planet Arrakis, young Paul Atreides navigates imperial betrayal, ecology, prophecy, and the most valuable substance in the universe: spice melange.",
    takeaways: [
      "Far richer in political intrigue, strategy, and psychology than even the films can fit.",
      "Timeless meditation on power, charisma, ecology, and human resilience ('Fear is the mind-killer').",
      "156+ editions available to browse and borrow free on Open Library."
    ],
    url: "https://openlibrary.org/works/OL893414W",
    cta: "Borrow & Read on Open Library"
  },
  {
    id: 5, coverImg: "covers/book_5.jpg",
    shelf: true,
    spineLabel: "Atomic Habits",
    callNo: "HABITS",
    institution: "BESTSELLER",
    title: "Atomic Habits",
    author: "James Clear · 2018 (20M+ Copies Sold)",
    category: "popular",
    tags: ["popular", "wealth", "philosophy"],
    kind: "#1 New Year Resolution Book",
    duration: "320 Pages · Open Library Edition",
    spineBg: "#162C46",
    spineAccent: "#7DD3FC",
    spineHeight: 93,
    spineWidth: 54,
    summary: "Tiny 1% daily improvements compound into remarkable results. A practical engineering framework for building automatic good habits and breaking bad loops in 2027.",
    takeaways: [
      "You do not rise to the level of your goals; you fall to the level of your systems.",
      "Uses the four-step loop (Cue, Craving, Response, Reward) to rewire daily routines.",
      "The single most popular New Year reading pick worldwide."
    ],
    url: "https://openlibrary.org/works/OL17930368W",
    cta: "Open Edition on Open Library"
  },
  {
    id: 6, coverImg: "covers/book_6.jpg",
    shelf: true,
    spineLabel: "1984",
    callNo: "1984",
    institution: "BESTSELLER",
    title: "1984 (Nineteen Eighty-Four)",
    author: "George Orwell · 1949 (30M+ Copies Sold)",
    category: "popular",
    tags: ["popular", "classics", "philosophy"],
    kind: "Iconic Dystopian Classic",
    duration: "328 Pages · Free Open Library Lending",
    spineBg: "#3D181E",
    spineAccent: "#F2B788",
    spineHeight: 92,
    spineWidth: 52,
    summary: "Under the watchful gaze of Big Brother and the Thought Police, Winston Smith dares to keep a secret diary and remember objective truth in a world built on Newspeak.",
    takeaways: [
      "Gave modern culture Big Brother, Doublethink, Thoughtcrime, and Orwellian warning signs.",
      "More urgent than ever in the age of algorithms, surveillance, and synthetic media.",
      "Available to borrow digitally free through Open Library."
    ],
    url: "https://openlibrary.org/search?q=Nineteen+Eighty-Four+George+Orwell&mode=ebooks",
    cta: "Borrow & Read on Open Library"
  },
  {
    id: 7, coverImg: "covers/course_7.svg",
    shelf: true,
    spineLabel: "MIT Deep Learning",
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
    spineWidth: 55,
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
    id: 8, coverImg: "covers/book_8.jpg",
    shelf: true,
    spineLabel: "The Alchemist",
    callNo: "ALCH",
    institution: "BESTSELLER",
    title: "The Alchemist",
    author: "Paulo Coelho · 1988 (65M+ Copies Sold)",
    category: "popular",
    tags: ["popular", "philosophy"],
    kind: "Global Phenomenon Novel",
    duration: "208 Pages · 1-Evening Read",
    spineBg: "#6D4114",
    spineAccent: "#FDE0A6",
    spineHeight: 89,
    spineWidth: 50,
    summary: "Andalusian shepherd boy Santiago follows a recurring dream across the Egyptian desert in search of hidden treasure and discovers what it takes to pursue a Personal Legend.",
    takeaways: [
      "Translated into 80+ languages and one of the bestselling books in human history.",
      "Short, luminous, and inspiring enough to finish on New Year's Eve in one sitting.",
      "Explore and borrow free digital editions on Open Library."
    ],
    url: "https://openlibrary.org/search?q=The+Alchemist+Paulo+Coelho&mode=ebooks",
    cta: "Borrow & Read on Open Library"
  },
  {
    id: 9, coverImg: "covers/book_9.jpg",
    shelf: true,
    spineLabel: "The Hobbit",
    callNo: "HOBBIT",
    institution: "BESTSELLER",
    title: "The Hobbit",
    author: "J.R.R. Tolkien · 1937 (100M+ Copies Sold)",
    category: "popular",
    tags: ["popular", "classics"],
    kind: "Timeless Fantasy Adventure",
    duration: "310 Pages · Free Open Library Lending",
    spineBg: "#223A27",
    spineAccent: "#E8C170",
    spineHeight: 94,
    spineWidth: 54,
    summary: "Bilbo Baggins is swept from his cozy hobbit-hole by Gandalf and thirteen dwarves on an unexpected journey to reclaim the Lonely Mountain from Smaug the dragon.",
    takeaways: [
      "One of the top 5 bestselling novels ever printed, with 484+ global editions.",
      "Unmatched warmth, riddles in the dark, and pure adventure pacing.",
      "Borrow digitally free through Open Library."
    ],
    url: "https://openlibrary.org/works/OL27482W",
    cta: "Borrow & Read on Open Library"
  },
  {
    id: 10, coverImg: "covers/course_10.svg",
    shelf: true,
    spineLabel: "Stanford CS229",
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
    spineWidth: 56,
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
    id: 11, coverImg: "covers/book_11.jpg",
    shelf: true,
    spineLabel: "Meditations",
    callNo: "PG-2680",
    institution: "CLASSIC",
    title: "Meditations",
    author: "Marcus Aurelius · Roman Emperor",
    category: "philosophy",
    tags: ["philosophy", "classics", "popular"],
    kind: "Full Public Domain Book",
    duration: "12 Books · Instant Free Reader",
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
    id: 12, coverImg: "covers/book_12.jpg",
    shelf: true,
    spineLabel: "Crime & Punishment",
    callNo: "PG-2554",
    institution: "CLASSIC",
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky · 1866",
    category: "classics",
    tags: ["classics", "philosophy", "popular"],
    kind: "Full Public Domain Novel",
    duration: "520 Pages · Instant Free Reader",
    spineBg: "#3D1D2E",
    spineAccent: "#F1C78C",
    spineHeight: 99,
    spineWidth: 58,
    summary: "The supreme psychological thriller of world literature. Inside winter St. Petersburg, Raskolnikov tests an extreme theory of moral superiority and collides with conscience.",
    takeaways: [
      "Unmatched deep dive into guilt, pride, alienation, and human psychology.",
      "The quintessential atmospheric winter reading masterpiece for January nights.",
      "Available immediately in clean full-text web and EPUB formats via Project Gutenberg."
    ],
    url: "https://www.gutenberg.org/ebooks/2554",
    cta: "Read Full Novel Free"
  },

  // ===== ALL-TIME MOST POPULAR BOOKS EVER WRITTEN =====
  {
    id: 13, coverImg: "covers/book_13.jpg", callNo: "HP-02", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "Harry Potter and the Chamber of Secrets", author: "J.K. Rowling · 1998 (77M+ Copies Sold)",
    kind: "Harry Potter Series · Book 2", duration: "341 Pages · Open Library Lending",
    spineBg: "#1A372B", spineAccent: "#A7F3D0",
    summary: "Dobby warns Harry not to return to Hogwarts, where a mysterious voice in the castle walls and an ancient Slytherin legend begin petrifying students.",
    takeaways: ["Deepens the Hogwarts mystery with Tom Riddle's diary and the Basilisk.", "314+ editions indexed on Open Library.", "Continues straight from Philosopher's Stone."],
    url: "https://openlibrary.org/works/OL82537W", cta: "Open Edition on Open Library"
  },
  {
    id: 14, coverImg: "covers/book_14.jpg", callNo: "HP-03", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "Harry Potter and the Prisoner of Azkaban", author: "J.K. Rowling · 1999 (Fan-Favorite Book 3)",
    kind: "Harry Potter Series · Book 3", duration: "435 Pages · Free Open Library Lending",
    spineBg: "#1D243C", spineAccent: "#93C5FD",
    summary: "Widely ranked the #1 Harry Potter novel: Dementors guard Hogwarts, Sirius Black escapes Azkaban, and Professor Lupin teaches Harry the Patronus charm.",
    takeaways: ["Peak winter gothic Hogwarts atmosphere with Hogsmeade snow and Time-Turners.", "279+ cataloged editions borrowable free on Open Library.", "Unforgettable plot twist that reshapes the entire series."],
    url: "https://openlibrary.org/works/OL82536W", cta: "Borrow & Read on Open Library"
  },
  {
    id: 15, coverImg: "covers/book_15.jpg", callNo: "HP-04", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "Harry Potter and the Goblet of Fire", author: "J.K. Rowling · 2000 (Triwizard Tournament)",
    kind: "Harry Potter Series · Book 4", duration: "636 Pages · Open Library Lending",
    spineBg: "#5B1C1C", spineAccent: "#F6C86E",
    summary: "The Quidditch World Cup, dragons, merpeople, and the Yule Ball collide when Harry's name mysteriously flies out of the Goblet of Fire as the fourth champion.",
    takeaways: ["The thrilling turning point where Hogwarts grows darker and the stakes turn global.", "Iconic winter Yule Ball chapters fit the December vibe.", "Browse & borrow editions free via Open Library."],
    url: "https://openlibrary.org/search?q=Harry+Potter+Goblet+of+Fire+Rowling&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 16, coverImg: "covers/book_16.jpg", callNo: "HP-07", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling · 2007 (Epic Series Finale)",
    kind: "Harry Potter Series · Book 7", duration: "759 Pages · Open Library Lending",
    spineBg: "#191B24", spineAccent: "#E8C170",
    summary: "Harry, Ron, and Hermione hunt the final Horcruxes across Britain, uncover the tale of the Three Brothers, and return for the unforgettable Battle of Hogwarts.",
    takeaways: ["Broke all publishing records as the fastest-selling book in history.", "Ties together every clue planted since Chapter 1 of Book 1.", "Explore editions and digital lending via Open Library."],
    url: "https://openlibrary.org/search?q=Harry+Potter+Deathly+Hallows+Rowling&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 17, coverImg: "covers/book_17.jpg", callNo: "PG-64317", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics"],
    title: "The Great Gatsby", author: "F. Scott Fitzgerald · 1925 (30M+ Copies Sold)",
    kind: "Full Public Domain Classic", duration: "180 Pages · Instant Free Full Text",
    spineBg: "#162A3E", spineAccent: "#F4D18C",
    summary: "Jazz Age champagne parties, the green light across the bay, and Jay Gatsby's doomed pursuit of reinvention and the American Dream.",
    takeaways: ["100% public domain: read every single page free right in your browser or Kindle.", "Lush, razor-sharp prose you can finish in two cozy evenings.", "One of the most cited novels in modern English literature."],
    url: "https://www.gutenberg.org/ebooks/64317", cta: "Read Full Novel Free"
  },
  {
    id: 18, coverImg: "covers/book_18.jpg", callNo: "PRINCE", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics", "philosophy"],
    title: "The Little Prince", author: "Antoine de Saint-Exupéry · 1943 (200M+ Copies)",
    kind: "World's Most Translated Classic", duration: "96 Pages · 1-Hour Read",
    spineBg: "#192D47", spineAccent: "#F8DE91",
    summary: "A stranded desert pilot meets a golden-haired prince from Asteroid B-612 who teaches him that what is essential is invisible to the eye.",
    takeaways: ["Over 200 million copies sold and translated into 500+ languages.", "Reads like a fairy tale at age 10 and hits like deep philosophy at age 25.", "Borrow free digital editions on Open Library."],
    url: "https://openlibrary.org/search?q=The+Little+Prince+Saint-Exupery&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 19, coverImg: "covers/book_19.jpg", callNo: "MONEY", institution: "BESTSELLER", category: "popular", tags: ["popular", "wealth"],
    title: "The Psychology of Money", author: "Morgan Housel · 2020 (6M+ Copies Sold)",
    kind: "Modern Wealth Classic", duration: "256 Pages · 19 Timeless Stories",
    spineBg: "#183024", spineAccent: "#86EFAC",
    summary: "Doing well with money has little to do with how smart you are and everything to do with how you behave: compounding, room for error, freedom, and knowing what is enough.",
    takeaways: ["The cleanest, most readable personal finance book written this decade.", "Nineteen crisp stories that permanently upgrade how you think about wealth and time.", "Explore editions and lending on Open Library."],
    url: "https://openlibrary.org/search?q=The+Psychology+of+Money+Morgan+Housel&mode=ebooks", cta: "Open Edition on Open Library"
  },
  {
    id: 20, coverImg: "covers/book_20.jpg", callNo: "SAPIENS", institution: "BESTSELLER", category: "popular", tags: ["popular", "philosophy"],
    title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari · 2014 (25M+ Copies Sold)",
    kind: "Global History Bestseller", duration: "464 Pages · Open Library Lending",
    spineBg: "#4F2418", spineAccent: "#F5D08A",
    summary: "How an ordinary primate conquered planet Earth through shared myths, money, empires, science, and algorithms, and where humanity heads next.",
    takeaways: ["Zooms out 70,000 years so modern geopolitics, finance, and AI click into place.", "Recommended by founders, scientists, and heads of state worldwide.", "Browse & borrow free digital copies on Open Library."],
    url: "https://openlibrary.org/search?q=Sapiens+Yuval+Noah+Harari&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 21, coverImg: "covers/book_21.jpg", callNo: "THINK", institution: "BESTSELLER", category: "popular", tags: ["popular", "philosophy", "wealth"],
    title: "Thinking, Fast and Slow", author: "Daniel Kahneman (Nobel Laureate) · 2011",
    kind: "Behavioral Psychology Classic", duration: "499 Pages · Free Open Library Lending",
    spineBg: "#25293A", spineAccent: "#F3CE82",
    summary: "Nobel Prize winner Daniel Kahneman maps the two systems driving every decision you make: fast intuitive System 1 and deliberate analytical System 2.",
    takeaways: ["Exposes anchoring, loss aversion, overconfidence, and planning fallacies.", "The mental operating manual behind investing, negotiation, and product design.", "Borrow digitally free on Open Library."],
    url: "https://openlibrary.org/works/OL15992072W", cta: "Borrow & Read on Open Library"
  },
  {
    id: 22, coverImg: "covers/book_22.jpg", callNo: "48LAWS", institution: "BESTSELLER", category: "popular", tags: ["popular", "wealth", "philosophy"],
    title: "The 48 Laws of Power", author: "Robert Greene · 1998 (10M+ Copies Sold)",
    kind: "Strategy & History Bestseller", duration: "452 Pages · Open Library Edition",
    spineBg: "#5B1318", spineAccent: "#F5CC7A",
    summary: "Three thousand years of court politics, diplomacy, and ambition distilled into 48 sharp strategic laws illustrated through historical triumphs and blunders.",
    takeaways: ["Helps you recognize manipulation, status games, and hidden incentives before they trap you.", "Pairs naturally with Machiavelli's The Prince and Sun Tzu's Art of War.", "53+ editions cataloged on Open Library."],
    url: "https://openlibrary.org/works/OL1968368W", cta: "Open Edition on Open Library"
  },
  {
    id: 23, coverImg: "covers/book_23.jpg", callNo: "GOT-01", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "A Game of Thrones (A Song of Ice & Fire #1)", author: "George R.R. Martin · 1996 (90M+ Series)",
    kind: "Epic Fantasy Phenomenon", duration: "694 Pages · Open Library Lending",
    spineBg: "#1F262E", spineAccent: "#CBD5E1",
    summary: "Winter is coming. Noble houses clash for the Iron Throne while an ancient threat awakens beyond the icy Wall in the north.",
    takeaways: ["Razor-sharp dialogue, unforgettable POV chapters, and zero plot armor.", "Peak icy winter reading energy for late December.", "Borrow editions digitally free on Open Library."],
    url: "https://openlibrary.org/search?q=A+Game+of+Thrones+George+Martin&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 24, coverImg: "covers/book_24.jpg", callNo: "HUNGER", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "The Hunger Games", author: "Suzanne Collins · 2008 (100M+ Series)",
    kind: "Modern Dystopian Phenomenon", duration: "374 Pages · Open Library Lending",
    spineBg: "#4A1C12", spineAccent: "#FBBF24",
    summary: "Sixteen-year-old Katniss Everdeen volunteers in her sister's place for Panem's televised survival arena and ignites a rebellion against the Capitol.",
    takeaways: ["Relentless page-turning pacing that hooks readers from Chapter 1.", "Sharp commentary on spectacle, media manipulation, and courage.", "Borrow free digital editions via Open Library."],
    url: "https://openlibrary.org/search?q=The+Hunger+Games+Suzanne+Collins&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 25, coverImg: "covers/book_25.jpg", callNo: "PERCY", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "Percy Jackson: The Lightning Thief", author: "Rick Riordan · 2005 (180M+ Series)",
    kind: "Mythology Adventure Bestseller", duration: "377 Pages · Open Library Lending",
    spineBg: "#12344D", spineAccent: "#7DD3FC",
    summary: "Twelve-year-old Percy discovers he is the demigod son of Poseidon and must race across America to recover Zeus's stolen master bolt before war erupts on Olympus.",
    takeaways: ["Hilarious, fast-paced modern reimagining of Greek mythology.", "Loved by millions alongside Harry Potter as an all-time comfort series.", "Borrow digitally free on Open Library."],
    url: "https://openlibrary.org/search?q=The+Lightning+Thief+Rick+Riordan&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 26, coverImg: "covers/book_26.jpg", callNo: "MOCKING", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics"],
    title: "To Kill a Mockingbird", author: "Harper Lee · 1960 (Pulitzer Prize Winner)",
    kind: "American Literary Masterpiece", duration: "324 Pages · Free Open Library Lending",
    spineBg: "#2E251B", spineAccent: "#E8C170",
    summary: "Seen through young Scout Finch's eyes, her father Atticus defends an innocent man in Depression-era Alabama with quiet moral courage.",
    takeaways: ["214+ editions and 40M+ copies sold across the world.", "Atticus Finch remains literature's defining portrait of integrity and empathy.", "Borrow free digital editions on Open Library."],
    url: "https://openlibrary.org/works/OL3140822W", cta: "Borrow & Read on Open Library"
  },
  {
    id: 27, coverImg: "covers/book_27.jpg", callNo: "CATCHER", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics"],
    title: "The Catcher in the Rye", author: "J.D. Salinger · 1951 (65M+ Copies Sold)",
    kind: "Iconic Coming-of-Age Novel", duration: "234 Pages · Open Library Lending",
    spineBg: "#5B1E1A", spineAccent: "#F4CE85",
    summary: "After leaving his prep school right before Christmas, Holden Caulfield wanders snowy New York City for three restless days searching for something genuine.",
    takeaways: ["Set in freezing December New York, making it an unmatched winter classic.", "Raw, unforgettable first-person voice that shaped modern fiction.", "Explore and borrow free digital copies on Open Library."],
    url: "https://openlibrary.org/search?q=Catcher+in+the+Rye+Salinger&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 28, coverImg: "covers/book_28.jpg", callNo: "F-451", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics"],
    title: "Fahrenheit 451", author: "Ray Bradbury · 1953 (Sci-Fi Classic)",
    kind: "Iconic Dystopian Classic", duration: "249 Pages · Open Library Lending",
    spineBg: "#6B2412", spineAccent: "#FDBA74",
    summary: "Fireman Guy Montag burns books in a screen-addicted society until a quiet conversation makes him risk everything to save literature from extinction.",
    takeaways: ["Eerily predicted earpieces, wall-sized interactive screens, and shrinking attention spans.", "A love letter to books and independent thought, ideal for library2027.xyz.", "Borrow digitally free through Open Library."],
    url: "https://openlibrary.org/search?q=Fahrenheit+451+Ray+Bradbury&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 29, coverImg: "covers/book_29.jpg", callNo: "BNW", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics", "philosophy"],
    title: "Brave New World", author: "Aldous Huxley · 1932 (Sci-Fi Classic)",
    kind: "Visionary Dystopian Classic", duration: "288 Pages · Open Library Lending",
    spineBg: "#1A2E38", spineAccent: "#67E8F9",
    summary: "Unlike 1984's fear-driven control, Huxley imagines a glittering future where citizens are pacified by engineered pleasure, conditioning, and endless distraction.",
    takeaways: ["Essential twin read alongside George Orwell's 1984.", "Chillingly sharp forecast of dopamine culture and genetic engineering.", "Borrow free digital editions on Open Library."],
    url: "https://openlibrary.org/search?q=Brave+New+World+Aldous+Huxley&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 30, coverImg: "covers/book_30.jpg", callNo: "42-HG", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams · 1979 (Sci-Fi Comedy Legend)",
    kind: "Cult Sci-Fi Comedy Classic", duration: "224 Pages · Open Library Lending",
    spineBg: "#1B2444", spineAccent: "#FDE047",
    summary: "Seconds before Earth is demolished for a hyperspace bypass, Arthur Dent hitchhikes across the cosmos with a towel, a depressed robot, and the ultimate answer: 42.",
    takeaways: ["DON'T PANIC: the funniest sci-fi novel ever written.", "Fast, brilliant, endlessly quotable read for anyone who loves tech and comedy.", "Borrow free digital copies on Open Library."],
    url: "https://openlibrary.org/search?q=Hitchhikers+Guide+Galaxy+Douglas+Adams&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 31, coverImg: "covers/book_31.jpg", callNo: "RICHDAD", institution: "BESTSELLER", category: "popular", tags: ["popular", "wealth"],
    title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki · 1997 (40M+ Copies Sold)",
    kind: "#1 Personal Finance Bestseller", duration: "336 Pages · Open Library Lending",
    spineBg: "#311C42", spineAccent: "#F4CE85",
    summary: "The contrast between working for a paycheck and building cash-flowing assets, told through two mentors who shaped the author's financial mindset.",
    takeaways: ["Crystal-clear distinction between assets that put money in your pocket vs liabilities.", "Gateway financial literacy book for millions of young entrepreneurs.", "Browse & borrow free editions on Open Library."],
    url: "https://openlibrary.org/search?q=Rich+Dad+Poor+Dad+Kiyosaki&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 32, coverImg: "covers/book_32.jpg", callNo: "ZERO-1", institution: "BESTSELLER", category: "popular", tags: ["popular", "wealth", "ai"],
    title: "Zero to One: Notes on Startups", author: "Peter Thiel & Blake Masters · 2014",
    kind: "Silicon Valley Founder Canon", duration: "224 Pages · Open Library Lending",
    spineBg: "#152338", spineAccent: "#93C5FD",
    summary: "Competition is for losers. How to find hidden contrarian secrets and build genuinely new technology monopolies instead of copying what already exists.",
    takeaways: ["Distilled directly from Peter Thiel's famous Stanford CS183 lectures.", "One of the highest-signal startup books ever written, finishable in one weekend.", "Explore and borrow free digital copies on Open Library."],
    url: "https://openlibrary.org/search?q=Zero+to+One+Peter+Thiel&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 33, coverImg: "covers/book_33.jpg", callNo: "SUBTLE", institution: "BESTSELLER", category: "popular", tags: ["popular", "philosophy"],
    title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson · 2016 (15M+ Copies Sold)",
    kind: "Modern Mindset Bestseller", duration: "224 Pages · Open Library Lending",
    spineBg: "#7C2D12", spineAccent: "#FDE68A",
    summary: "A blunt, funny antidote to toxic positivity: stop trying to care about everything, pick the struggles worth enduring, and take radical ownership of your choices.",
    takeaways: ["Refreshes Stoic wisdom in blunt modern language.", "Fast, energizing mindset reset right before January 1.", "Explore editions on Open Library."],
    url: "https://openlibrary.org/search?q=Subtle+Art+Mark+Manson&mode=ebooks", cta: "Open Edition on Open Library"
  },
  {
    id: 34, coverImg: "covers/book_34.jpg", callNo: "ANIMAL", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics", "philosophy"],
    title: "Animal Farm", author: "George Orwell · 1945 (Political Fable Classic)",
    kind: "Timeless Satirical Novella", duration: "112 Pages · 2-Hour Read",
    spineBg: "#4B1B1D", spineAccent: "#F2C97D",
    summary: "The animals of Manor Farm overthrow their human master to build a utopia of equals, until the pigs quietly rewrite the commandments one by one.",
    takeaways: ["All animals are equal, but some animals are more equal than others.", "Razor-sharp political allegory you can read cover to cover in one snowy evening.", "Borrow free digital editions on Open Library."],
    url: "https://openlibrary.org/search?q=Animal+Farm+George+Orwell&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 35, coverImg: "covers/book_35.jpg", callNo: "SHINING", institution: "BESTSELLER", category: "popular", tags: ["popular"],
    title: "The Shining", author: "Stephen King · 1977 (Horror Masterpiece)",
    kind: "Iconic Winter Thriller", duration: "447 Pages · Open Library Lending",
    spineBg: "#33161E", spineAccent: "#FCA5A5",
    summary: "Snowed in for the winter as caretaker of the isolated Overlook Hotel in the Colorado Rockies, Jack Torrance slowly loses his grip as the hotel awakens.",
    takeaways: ["Peak snowbound winter thriller from the master of modern suspense.", "Even richer character psychology than Kubrick's legendary film.", "Borrow digitally free through Open Library."],
    url: "https://openlibrary.org/search?q=The+Shining+Stephen+King&mode=ebooks", cta: "Borrow & Read on Open Library"
  },
  {
    id: 36, coverImg: "covers/book_36.jpg", callNo: "PG-11", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics"],
    title: "Alice's Adventures in Wonderland", author: "Lewis Carroll · 1865 (100M+ Copies Sold)",
    kind: "Full Public Domain Classic", duration: "12 Chapters · Instant Free Reader",
    spineBg: "#1F2640", spineAccent: "#C4B5FD",
    summary: "Follow the White Rabbit down the rabbit hole into a surreal world of logic puzzles, the Cheshire Cat, and the Mad Hatter's eternal tea party.",
    takeaways: ["100% free full public-domain text ready instantly in your browser.", "Written by an Oxford mathematician, packed with hidden wordplay and logic.", "One of the most influential fantasy classics ever written."],
    url: "https://www.gutenberg.org/ebooks/11", cta: "Read Full Book Free"
  },
  {
    id: 37, coverImg: "covers/book_37.jpg", callNo: "PG-996", institution: "BESTSELLER", category: "popular", tags: ["popular", "classics"],
    title: "Don Quixote", author: "Miguel de Cervantes · 1605 (500M+ Copies)",
    kind: "Full Public Domain Masterpiece", duration: "Unabridged · Instant Free Reader",
    spineBg: "#4B2B17", spineAccent: "#F4CE85",
    summary: "Widely considered the #1 bestselling novel of all time and the birth of the modern novel: a daydreaming knight and his loyal squire Sancho Panza ride out to tilt at windmills.",
    takeaways: ["Voted the greatest work of fiction in world history by 100 renowned authors.", "Surprisingly funny, self-aware, and deeply human 400 years later.", "Complete unabridged edition free on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/996", cta: "Read Full Book Free"
  },

  // ===== IVY LEAGUE, AI, WEALTH, PHILOSOPHY & CLASSIC VAULT =====
  {
    id: 38, coverImg: "covers/course_38.svg", callNo: "KARPATHY", institution: "AI LAB", category: "ai", tags: ["ai"],
    title: "Neural Networks: Zero to Hero", author: "Andrej Karpathy · Former OpenAI & Tesla AI",
    kind: "Hands-On Video Series + Code", duration: "8 Deep Build-From-Scratch Sessions",
    spineBg: "#14263C", spineAccent: "#7DD3FC",
    summary: "Build backpropagation, micrograd, makemore, tokenizers, and a full working GPT Transformer completely from scratch in clean Python.",
    takeaways: ["Demystify modern LLMs by coding every matrix multiply, self-attention head, and BPE tokenizer yourself.", "No hand-waving or fluff: pure line-by-line engineering clarity.", "Widely regarded as the highest-ROI free AI education playlist on the internet."],
    url: "https://karpathy.ai/zero-to-hero.html", cta: "Launch Zero to Hero Free"
  },
  {
    id: 39, coverImg: "covers/course_39.svg", callNo: "ECON 252", institution: "YALE", category: "wealth", tags: ["ivy", "wealth"],
    title: "Yale Financial Markets", author: "Prof. Robert Shiller (Nobel Laureate) · Yale",
    kind: "Open Yale Full Course", duration: "23 Lectures · Free Full Archive",
    spineBg: "#13294B", spineAccent: "#E8C170",
    summary: "Nobel Prize winner Robert Shiller unpacks behavioral finance, equities, bonds, derivatives, risk management, bubbles, and financial innovation across 23 full Yale lectures.",
    takeaways: ["Learn how capital markets, interest rates, insurance, and risk pricing actually work.", "Understand behavioral bubbles and human psychology behind market booms and crashes.", "Full transcripts, exams, and video lectures published free by Open Yale Courses."],
    url: "https://oyc.yale.edu/economics/econ-252-11", cta: "Open Yale Course Free"
  },
  {
    id: 40, coverImg: "covers/course_40.svg", callNo: "18.06", institution: "MIT", category: "ivy", tags: ["ivy", "ai"],
    title: "MIT 18.06: Linear Algebra", author: "Prof. Gilbert Strang · MIT OCW",
    kind: "MIT Legendary Video Course", duration: "35 Lectures + Exams & Solutions",
    spineBg: "#1E2B24", spineAccent: "#D8B979",
    summary: "Arguably the greatest mathematics lecture series ever recorded. Gilbert Strang teaches matrices, eigenvalues, SVD, and vector spaces with warm geometric intuition.",
    takeaways: ["Linear algebra is the literal language of neural networks, 3D graphics, and quantitative finance.", "Learn to visualize column spaces, projections, and singular value decomposition effortlessly.", "Complete 35-lecture video archive plus problem sets and solutions on MIT OCW."],
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", cta: "Watch MIT 18.06 Free"
  },
  {
    id: 41, coverImg: "covers/course_41.svg", callNo: "YC-2027", institution: "STARTUPS", category: "wealth", tags: ["wealth", "ai"],
    title: "Y Combinator Startup School", author: "Paul Graham, Michael Seibel & YC Partners",
    kind: "Complete Founder Curriculum", duration: "25+ Lectures + Founder Essays",
    spineBg: "#7C3515", spineAccent: "#FDE0A6",
    summary: "The complete unfiltered playbook for going from zero to paying users: picking ideas, talking to customers, shipping fast MVPs, pricing, growth, and fundraising.",
    takeaways: ["Avoid the top 10 tarpit ideas that kill first-time founders in their first 6 months.", "Learn exact tactics for finding your first 100 paying customers without ad spend.", "100% free curriculum directly from Y Combinator with interactive founder library."],
    url: "https://www.startupschool.org/curriculum", cta: "Open YC Curriculum Free"
  },
  {
    id: 42, coverImg: "covers/course_42.svg", callNo: "JUSTICE", institution: "HARVARD", category: "philosophy", tags: ["ivy", "philosophy"],
    title: "Harvard Justice: What's the Right Thing to Do?", author: "Prof. Michael Sandel · Harvard University",
    kind: "Harvard Signature Lecture Series", duration: "12 Full Sanders Theatre Lectures",
    spineBg: "#4B1927", spineAccent: "#E8C170",
    summary: "Filmed live in Harvard's majestic Sanders Theatre. Explore Aristotle, Kant, Mill, Locke, and Rawls through razor-sharp moral dilemmas debated by 1,000 students.",
    takeaways: ["Sharpen your critical thinking, argumentation, and ethical reasoning for any room.", "Connect classical philosophy directly to modern markets, AI governance, and fairness.", "All 12 iconic episodes free to watch anytime via Harvard Justice."],
    url: "https://justiceharvard.org/", cta: "Watch Harvard Justice Free"
  },
  {
    id: 43, coverImg: "covers/book_43.jpg", callNo: "PG-132", institution: "STRATEGY", category: "philosophy", tags: ["philosophy", "wealth", "classics", "popular"],
    title: "The Art of War", author: "Sun Tzu · Ancient Chinese Classic",
    kind: "Full Public Domain Classic", duration: "13 Chapters · 2-Hour Read",
    spineBg: "#26221C", spineAccent: "#E9BC62",
    summary: "Thirteen compressed chapters on asymmetric leverage, positioning, timing, and winning before conflict even starts. Essential strategy reading for founders and operators.",
    takeaways: ["Win through positioning and information advantage rather than brute force.", "Compact enough to finish in a single snowy winter evening and revisit all year.", "Free full-text translation ready online or downloadable to Kindle/EPUB."],
    url: "https://www.gutenberg.org/ebooks/132", cta: "Read The Art of War Free"
  },
  {
    id: 44, coverImg: "covers/course_44.svg", callNo: "COS 226", institution: "PRINCETON", category: "ivy", tags: ["ivy", "ai"],
    title: "Princeton Algorithms I & II", author: "Prof. Robert Sedgewick & Kevin Wayne · Princeton",
    kind: "Full Online Textbook + Lectures", duration: "Complete Open Book + Video Course",
    spineBg: "#1F262E", spineAccent: "#F59E0B",
    summary: "Princeton's renowned data structures and algorithms masterclass covering sorting, balanced search trees, graphs, shortest paths, and string processing.",
    takeaways: ["Build bulletproof algorithmic intuition for systems engineering and top technical interviews.", "Free complete web book, code visualizations, and exercises directly from Princeton CS.", "Pairs seamlessly with MIT 6.006 for elite computer science fundamentals."],
    url: "https://algs4.cs.princeton.edu/home/", cta: "Open Princeton Book Free"
  },
  {
    id: 45, coverImg: "covers/course_45.svg", callNo: "CS50AI", institution: "HARVARD", category: "ai", tags: ["ivy", "ai"],
    title: "CS50's Introduction to AI with Python", author: "Brian Yu & David Malan · Harvard",
    kind: "Full University Course", duration: "7 Weeks · Python Projects",
    spineBg: "#6E1D2A", spineAccent: "#F2C97D",
    summary: "Explore graph search, adversarial games, Bayesian networks, optimization, machine learning, and neural networks through hands-on Python projects.",
    takeaways: ["Code real AI engines for games, inference, optimization, and language.", "Official Harvard OpenCourseWare lectures, notes, and problem sets.", "Ideal follow-up right after CS50x."],
    url: "https://cs50.harvard.edu/ai/", cta: "Start Harvard CS50 AI Free"
  },
  {
    id: 46, coverImg: "covers/course_46.svg", callNo: "STAT 110", institution: "HARVARD", category: "ivy", tags: ["ivy", "ai", "wealth"],
    title: "Harvard Stat 110: Probability", author: "Prof. Joe Blitzstein · Harvard",
    kind: "Full Course + Free PDF Book", duration: "34 Lectures + Free Textbook",
    spineBg: "#561822", spineAccent: "#E8C170",
    summary: "Master probabilistic thinking, Bayes' theorem, distributions, Markov chains, and expected value: the mental toolkit behind AI, quant trading, and rational decisions.",
    takeaways: ["Includes the full free official textbook PDF and 34 Harvard lecture videos.", "Teaches story-proof intuition instead of dry formula memorization.", "Core foundation for ML, quant research, and risk thinking."],
    url: "https://projects.iq.harvard.edu/stat110/home", cta: "Open Harvard Stat 110 Free"
  },
  {
    id: 47, coverImg: "covers/course_47.svg", callNo: "CS231N", institution: "STANFORD", category: "ai", tags: ["ivy", "ai"],
    title: "Stanford CS231n: Deep Learning for Computer Vision", author: "Fei-Fei Li & Justin Johnson · Stanford",
    kind: "Stanford Course + Legendary Notes", duration: "16 Lectures + Assignments",
    spineBg: "#6B1D1D", spineAccent: "#F3D19C",
    summary: "Understand image models, CNNs, Vision Transformers, multimodal architectures, diffusion, and backpropagation with some of the clearest technical notes ever written.",
    takeaways: ["Famous visual explanation of backprop, attention, and vision architectures.", "Direct open course notes and assignment repos from Stanford.", "Essential for building multimodal and visual AI products in 2027."],
    url: "https://cs231n.stanford.edu/", cta: "Open Stanford CS231n Free"
  },
  {
    id: 48, coverImg: "covers/course_48.svg", callNo: "CS224N", institution: "STANFORD", category: "ai", tags: ["ivy", "ai"],
    title: "Stanford CS224n: NLP with Deep Learning", author: "Prof. Christopher Manning · Stanford",
    kind: "Full Stanford Course", duration: "20 Lectures + Transformer Labs",
    spineBg: "#5A1820", spineAccent: "#E8C170",
    summary: "Deep dive into how Large Language Models work under the hood: embeddings, Transformers, pretraining, post-training RLHF, reasoning, and retrieval.",
    takeaways: ["Updated yearly for modern frontier LLM architectures and alignment.", "Full lecture slides, readings, and PyTorch project specs free online.", "Must-study curriculum for serious 2027 AI engineers."],
    url: "https://web.stanford.edu/class/cs224n/", cta: "Open Stanford CS224n Free"
  },
  {
    id: 49, coverImg: "covers/course_49.svg", callNo: "MIT-MISS", institution: "MIT", category: "ai", tags: ["ivy", "ai"],
    title: "MIT: The Missing Semester of Your CS Education", author: "MIT CSAIL Instructors",
    kind: "Practical Engineering Course", duration: "11 Focused Lectures",
    spineBg: "#153230", spineAccent: "#6EE7B7",
    summary: "Master the terminal, Vim, Git internals, debugging, profiling, security, and automation tools that universities forget to teach but senior engineers use daily.",
    takeaways: ["Save hundreds of hours every year with shell mastery and Git power workflows.", "Crisp written notes paired with full video demos.", "Finishable in one productive January weekend."],
    url: "https://missing.csail.mit.edu/", cta: "Open Missing Semester Free"
  },
  {
    id: 50, coverImg: "covers/course_50.svg", callNo: "6.5840", institution: "MIT", category: "ivy", tags: ["ivy", "ai"],
    title: "MIT 6.5840: Distributed Systems", author: "Prof. Robert Morris · MIT",
    kind: "Graduate Systems Course", duration: "20 Lectures + Raft/MapReduce Labs",
    spineBg: "#1A2E2B", spineAccent: "#A7F3D0",
    summary: "The legendary MIT systems course where you implement MapReduce, Raft consensus, and a fault-tolerant sharded key-value store in Go.",
    takeaways: ["Understand consensus, replication, consistency models, and large-scale cloud reliability.", "All seminal papers (GFS, Raft, Spanner, Dynamo) linked directly.", "Separates junior coders from Staff distributed systems engineers."],
    url: "https://pdos.csail.mit.edu/6.824/", cta: "Open MIT Distributed Systems"
  },
  {
    id: 51, coverImg: "covers/course_51.svg", callNo: "FAST.AI", institution: "AI LAB", category: "ai", tags: ["ai"],
    title: "Practical Deep Learning for Coders", author: "Jeremy Howard · fast.ai",
    kind: "Top-Down Practical AI Course", duration: "2 Parts · Full Video + Free Book",
    spineBg: "#112A3E", spineAccent: "#38BDF8",
    summary: "Train and deploy state-of-the-art vision, tabular, NLP, and diffusion models from day one before peeling back the mathematical layers underneath.",
    takeaways: ["Zero-cost companion textbook + notebooks + full lectures.", "Teaches real-world engineering judgment, fine-tuning, and deployment.", "Perfect for builders who learn best by shipping real models."],
    url: "https://course.fast.ai/", cta: "Start fast.ai Free"
  },
  {
    id: 52, coverImg: "covers/course_52.svg", callNo: "FULLSTACK", institution: "HELSINKI", category: "ai", tags: ["ai"],
    title: "Full Stack Open (React, Node, TypeScript, GraphQL)", author: "University of Helsinki",
    kind: "Full Modern Web Curriculum", duration: "14 Parts · Free Certificate",
    spineBg: "#18283B", spineAccent: "#93C5FD",
    summary: "University-grade modern web engineering course covering React, Node.js, Express, TypeScript, testing, CI/CD, containers, and relational databases.",
    takeaways: ["Build production full-stack applications instead of toy todo tutorials.", "Includes real testing, Docker, TypeScript, and deployment workflows.", "Completely free and continuously updated."],
    url: "https://fullstackopen.com/en/", cta: "Start Full Stack Open Free"
  },
  {
    id: 53, coverImg: "covers/course_53.svg", callNo: "PSYC 110", institution: "YALE", category: "philosophy", tags: ["ivy", "philosophy"],
    title: "Yale: Introduction to Psychology", author: "Prof. Paul Bloom · Yale University",
    kind: "Open Yale Full Course", duration: "20 Lectures · Free Full Archive",
    spineBg: "#142645", spineAccent: "#E8C170",
    summary: "How do perception, memory, emotion, morality, bias, and happiness work? Paul Bloom delivers one of the most engaging psychology series ever filmed.",
    takeaways: ["Understand cognitive biases, behavioral triggers, and human motivation scientifically.", "Invaluable for product designers, writers, founders, and self-awareness.", "Complete videos, readings, and transcripts free from Open Yale."],
    url: "https://oyc.yale.edu/psychology/psyc-110", cta: "Watch Yale Psychology Free"
  },
  {
    id: 54, coverImg: "covers/course_54.svg", callNo: "PHIL 176", institution: "YALE", category: "philosophy", tags: ["ivy", "philosophy"],
    title: "Yale: Death (Philosophy of Existence & Meaning)", author: "Prof. Shelly Kagan · Yale University",
    kind: "Open Yale Classic Series", duration: "26 Lectures",
    spineBg: "#1B2336", spineAccent: "#F1C97A",
    summary: "Shelly Kagan sits cross-legged on a Yale desk and examines the nature of consciousness, personal identity, mortality, and how knowing life ends changes how you live.",
    takeaways: ["A viral Yale classic watched by millions around the world.", "Clarifies priorities and purpose better than any self-help book.", "Full 26-lecture archive completely free online."],
    url: "https://oyc.yale.edu/death/phil-176", cta: "Open Yale PHIL 176 Free"
  },
  {
    id: 55, coverImg: "covers/course_55.svg", callNo: "ECON 159", institution: "YALE", category: "wealth", tags: ["ivy", "wealth", "philosophy"],
    title: "Yale: Game Theory", author: "Prof. Ben Polak · Yale University",
    kind: "Open Yale Full Course", duration: "24 Lectures + Problem Sets",
    spineBg: "#162A44", spineAccent: "#D8B979",
    summary: "Learn strategic thinking, Nash equilibrium, auctions, signaling, incentives, and repeated games: the hidden math behind negotiation, startups, and competition.",
    takeaways: ["Spot misaligned incentives and strategic traps in business and markets instantly.", "Accessible math paired with memorable real-world examples.", "Full video archive and worksheets free via Open Yale."],
    url: "https://oyc.yale.edu/economics/econ-159", cta: "Watch Yale Game Theory Free"
  },
  {
    id: 56, coverImg: "covers/course_56.svg", callNo: "PG-ESSAYS", institution: "STARTUPS", category: "wealth", tags: ["wealth", "ai"],
    title: "Paul Graham: Complete Essays Archive", author: "Paul Graham · Co-Founder of Y Combinator",
    kind: "220+ Free Essays", duration: "Read Online · Timeless Canon",
    spineBg: "#6B2E14", spineAccent: "#F8D49A",
    summary: "The essays that shaped Silicon Valley: How to Do Great Work, Do Things That Don't Scale, Maker's Schedule, Founder Mode, and How to Make Wealth.",
    takeaways: ["Start with 'How to Do Great Work' and 'Do Things That Don't Scale' on Jan 1.", "Crystal-clear writing that upgrades how you choose projects and ambition.", "All 220+ essays hosted free forever."],
    url: "https://paulgraham.com/articles.html", cta: "Read Paul Graham Free"
  },
  {
    id: 57, coverImg: "covers/book_57.jpg", callNo: "ALMANACK", institution: "WEALTH", category: "wealth", tags: ["wealth", "philosophy", "popular"],
    title: "The Almanack of Naval Ravikant", author: "Eric Jorgenson · Official Free Edition",
    kind: "Official Free Full Book", duration: "242 Pages · Free PDF & Web",
    spineBg: "#1C2A24", spineAccent: "#E8C170",
    summary: "A field guide to building wealth without getting lucky and cultivating calm happiness through specific knowledge, accountability, code, and media leverage.",
    takeaways: ["Master permissionless leverage: code and media working while you sleep.", "Distills a decade of founder wisdom into crisp mental models.", "Published officially free to read and download at navalmanack.com."],
    url: "https://www.navalmanack.com/", cta: "Read Official Free Edition"
  },
  {
    id: 58, coverImg: "covers/course_58.svg", callNo: "DAMODARAN", institution: "NYU STERN", category: "wealth", tags: ["wealth", "ivy"],
    title: "Valuation & Corporate Finance (Full MBA Course)", author: "Prof. Aswath Damodaran · NYU Stern",
    kind: "Full MBA Curriculum + Spreadsheets", duration: "26 Sessions + Free Excel Models",
    spineBg: "#2E1C44", spineAccent: "#E9C87B",
    summary: "The 'Dean of Valuation' publishes his entire NYU Stern MBA valuation course, live datasets, and DCF spreadsheets completely free every single year.",
    takeaways: ["Learn to value public tech stocks, AI startups, and cash-flowing businesses rigorously.", "Download real valuation spreadsheets and global industry multiples free.", "Zero paywall, straight from NYU Stern."],
    url: "https://pages.stern.nyu.edu/~adamodar/", cta: "Open NYU Valuation Free"
  },
  {
    id: 59, coverImg: "covers/course_59.svg", callNo: "8.01X", institution: "MIT", category: "ivy", tags: ["ivy"],
    title: "MIT 8.01 / 8.02: Classical Mechanics & Electromagnetism", author: "MIT OpenCourseWare Physics",
    kind: "Full MIT Physics Sequence", duration: "70+ Lectures + Problem Sets",
    spineBg: "#1E2B38", spineAccent: "#7DD3FC",
    summary: "First-principles physics from Newton's laws and energy conservation to Maxwell's equations and optics, straight from MIT's core undergraduate curriculum.",
    takeaways: ["Train true first-principles reasoning instead of reasoning by analogy.", "Complete problem sets, exams, and concept videos free on MIT OCW.", "Great brain workout for technical founders and builders."],
    url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/", cta: "Open MIT Physics Free"
  },
  {
    id: 60, coverImg: "covers/book_60.jpg", callNo: "FEYNMAN", institution: "CALTECH", category: "ivy", tags: ["ivy", "philosophy"],
    title: "The Feynman Lectures on Physics (Volumes I-III)", author: "Richard P. Feynman · Caltech Official Free Site",
    kind: "Official Free Complete 3-Volume Set", duration: "115 Iconic Chapters · Free Web",
    spineBg: "#5B2918", spineAccent: "#F4CE85",
    summary: "Nobel laureate Richard Feynman's legendary Caltech lectures, universally hailed as the finest scientific writing of the 20th century, hosted free in crisp HTML + MathJax.",
    takeaways: ["Learn how one of history's sharpest minds explains complex ideas with sheer joy.", "All 3 volumes (Mechanics, Electromagnetism, Quantum) free directly from Caltech.", "Zero account required, beautifully typeset for browser reading."],
    url: "https://www.feynmanlectures.caltech.edu/", cta: "Read Feynman Lectures Free"
  },
  {
    id: 61, coverImg: "covers/book_61.jpg", callNo: "PG-28054", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "The Brothers Karamazov", author: "Fyodor Dostoevsky · 1880",
    kind: "Full Public Domain Masterpiece", duration: "800 Pages · Free Full Book",
    spineBg: "#391A25", spineAccent: "#E8C170",
    summary: "Dostoevsky's crowning epic exploring faith, doubt, free will, family, and love through three unforgettable brothers and 'The Grand Inquisitor'.",
    takeaways: ["Widely ranked among the top 3 novels ever written by Einstein, Freud, and Wittgenstein.", "Rich philosophical dialogue that rewards slow winter reading.", "Free full-text and e-reader formats on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/28054", cta: "Read Full Book Free"
  },
  {
    id: 62, coverImg: "covers/book_62.jpg", callNo: "PG-1232", institution: "STRATEGY", category: "philosophy", tags: ["philosophy", "wealth", "classics"],
    title: "The Prince", author: "Niccolo Machiavelli · 1532",
    kind: "Full Public Domain Classic", duration: "110 Pages · 3-Hour Read",
    spineBg: "#331D1E", spineAccent: "#E8B968",
    summary: "The unsentimental Renaissance handbook on power, statecraft, optics, alliances, and decisive leadership written from firsthand political exile.",
    takeaways: ["Understand how power, reputation, and incentives operate in real organizations.", "Short, punchy, and surprisingly modern 500 years later.", "Instant free browser and EPUB reading via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1232", cta: "Read The Prince Free"
  },
  {
    id: 63, coverImg: "covers/book_63.jpg", callNo: "PG-1497", institution: "PHILOSOPHY", category: "philosophy", tags: ["philosophy", "classics"],
    title: "The Republic", author: "Plato · 375 BC",
    kind: "Full Public Domain Classic", duration: "10 Books · Free Full Text",
    spineBg: "#222938", spineAccent: "#E5C07B",
    summary: "Socrates debates justice, truth, education, and the Allegory of the Cave: the foundational dialogue of Western philosophy and political thought.",
    takeaways: ["Master the Socratic method of exposing hidden assumptions through questions.", "Read the original Allegory of the Cave directly from the source.", "Free unabridged translation ready instantly."],
    url: "https://www.gutenberg.org/ebooks/1497", cta: "Read The Republic Free"
  },
  {
    id: 64, coverImg: "covers/book_64.jpg", callNo: "SENECA", institution: "PHILOSOPHY", category: "philosophy", tags: ["philosophy", "classics"],
    title: "Letters from a Stoic (Epistulae Morales)", author: "Lucius Annaeus Seneca",
    kind: "Full Public Domain Letters", duration: "124 Short Letters · Free Online",
    spineBg: "#252A26", spineAccent: "#D9B872",
    summary: "Warm, razor-sharp letters to a friend on how to use time wisely, stop worrying about status, endure setbacks, and live deeply rather than hurriedly.",
    takeaways: ["Start with Letter 1 ('On Saving Time') and Letter 13 ('On Groundless Fears').", "Each letter takes 5 minutes to read with your morning coffee.", "Complete free public-domain collection on Wikisource."],
    url: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius", cta: "Read Seneca's Letters Free"
  },
  {
    id: 65, coverImg: "covers/book_65.jpg", callNo: "PG-1998", institution: "PHILOSOPHY", category: "philosophy", tags: ["philosophy", "classics"],
    title: "Thus Spoke Zarathustra", author: "Friedrich Nietzsche · 1883",
    kind: "Full Public Domain Classic", duration: "Full Philosophical Novel",
    spineBg: "#2C1E2F", spineAccent: "#E8C170",
    summary: "Nietzsche's poetic manifesto on self-overcoming, creative courage, eternal recurrence, and forging your own values instead of sleepwalking through convention.",
    takeaways: ["Challenges comfortable conformity with unforgettable aphorisms.", "Best read slowly alongside Meditations for sharp philosophical contrast.", "Free complete text ready via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1998", cta: "Read Full Book Free"
  },
  {
    id: 66, coverImg: "covers/book_66.jpg", callNo: "PG-5200", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "Metamorphosis", author: "Franz Kafka · 1915",
    kind: "Full Public Domain Novella", duration: "70 Pages · 1-Evening Read",
    spineBg: "#2B2622", spineAccent: "#E0B46A",
    summary: "Gregor Samsa wakes one morning transformed into an insect: Kafka's haunting, darkly funny mirror of modern burnout, obligation, and alienation.",
    takeaways: ["One of the most influential works of 20th-century fiction in under 2 hours.", "Instant free reading in clean digital typography.", "A classic winter midnight read."],
    url: "https://www.gutenberg.org/ebooks/5200", cta: "Read Metamorphosis Free"
  },
  {
    id: 67, coverImg: "covers/book_67.jpg", callNo: "PG-84", institution: "CLASSIC", category: "classics", tags: ["classics", "ai"],
    title: "Frankenstein; Or, The Modern Prometheus", author: "Mary Shelley · 1818",
    kind: "Full Public Domain Novel", duration: "280 Pages · Free Full Book",
    spineBg: "#182A29", spineAccent: "#86EFAC",
    summary: "Written at age 18, Mary Shelley's timeless allegory of creation, hubris, and responsibility feels eerily urgent in the era of frontier AI.",
    takeaways: ["Far deeper and more philosophical than its pop-culture monster stereotype.", "Opens and closes on the frozen Arctic ice for peak winter atmosphere.", "Free full text and EPUB via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/84", cta: "Read Frankenstein Free"
  },
  {
    id: 68, coverImg: "covers/book_68.jpg", callNo: "PG-1184", institution: "CLASSIC", category: "classics", tags: ["classics", "popular"],
    title: "The Count of Monte Cristo", author: "Alexandre Dumas · 1844",
    kind: "Full Public Domain Epic", duration: "1,200 Pages · Ultimate Page-Turner",
    spineBg: "#1C2438", spineAccent: "#F3CE82",
    summary: "Betrayed, imprisoned for 14 years, escaped to uncover a hidden fortune, and transformed into an unstoppable strategist: the greatest adventure and revenge saga ever told.",
    takeaways: ["Unputdownable pacing that makes 1,200 pages fly by.", "A masterclass in patience, discipline, and reinvention.", "Complete unabridged edition free on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1184", cta: "Read Monte Cristo Free"
  },
  {
    id: 69, coverImg: "covers/book_69.jpg", callNo: "PG-1661", institution: "CLASSIC", category: "classics", tags: ["classics", "popular"],
    title: "The Adventures of Sherlock Holmes", author: "Arthur Conan Doyle · 1892",
    kind: "12 Classic Detective Stories", duration: "300 Pages · Cozy Winter Reads",
    spineBg: "#2F221A", spineAccent: "#E8C170",
    summary: "Twelve iconic Baker Street mysteries showcasing razor-sharp deductive reasoning, observation, and foggy London atmosphere.",
    takeaways: ["Sharpens observational thinking and pattern recognition.", "Each short story fits cleanly into a cozy 30-minute evening session.", "Free full collection on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1661", cta: "Read Sherlock Holmes Free"
  },
  {
    id: 70, coverImg: "covers/book_70.jpg", callNo: "PG-1342", institution: "CLASSIC", category: "classics", tags: ["classics", "popular"],
    title: "Pride and Prejudice", author: "Jane Austen · 1813",
    kind: "Full Public Domain Novel", duration: "380 Pages · Free Full Book",
    spineBg: "#42202E", spineAccent: "#F4D19B",
    summary: "Sparkling wit, sharp social psychology, and unforgettable characters exploring first impressions, pride, class, and independent judgment.",
    takeaways: ["A masterclass in crisp ironic dialogue and character craft.", "One of the most re-read books in English literature.", "Free unabridged reader via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1342", cta: "Read Full Novel Free"
  },
  {
    id: 71, coverImg: "covers/book_71.jpg", callNo: "PG-174", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "The Picture of Dorian Gray", author: "Oscar Wilde · 1890",
    kind: "Full Public Domain Novel", duration: "240 Pages · Free Full Book",
    spineBg: "#1F2623", spineAccent: "#E2C07A",
    summary: "A young man stays forever youthful while a hidden portrait records every moral decay: Oscar Wilde's darkly dazzling meditation on vanity, art, and temptation.",
    takeaways: ["Packed with razor-sharp epigrams on nearly every page.", "Compelling, atmospheric gothic read for winter nights.", "Free instant edition via Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/174", cta: "Read Dorian Gray Free"
  },
  {
    id: 72, coverImg: "covers/book_72.jpg", callNo: "PG-2600", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "War and Peace", author: "Leo Tolstoy · 1869",
    kind: "Full Public Domain Epic", duration: "1,225 Pages · 2027 Reading Goal",
    spineBg: "#28232E", spineAccent: "#E8C170",
    summary: "The sweeping panorama of aristocratic Russia during the Napoleonic era: love, ambition, history, and the search for authentic meaning.",
    takeaways: ["The ultimate 2027 'read 15 pages a day' big-book challenge.", "Tolstoy's realism makes 19th-century characters feel vividly alive today.", "Complete unabridged Maude/Garnett edition free online."],
    url: "https://www.gutenberg.org/ebooks/2600", cta: "Read War and Peace Free"
  },
  {
    id: 73, coverImg: "covers/book_73.jpg", callNo: "PG-345", institution: "CLASSIC", category: "classics", tags: ["classics"],
    title: "Dracula", author: "Bram Stoker · 1897",
    kind: "Full Public Domain Gothic Novel", duration: "418 Pages · Free Full Book",
    spineBg: "#3D1218", spineAccent: "#E8B974",
    summary: "Told entirely through diary entries, letters, and ship logs: the original gothic masterpiece that invented modern vampire mythology.",
    takeaways: ["Unmatched wintry Carpathian mountain atmosphere.", "Clever epistolary pacing that reads surprisingly fast.", "Free full text on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/345", cta: "Read Dracula Free"
  },
  {
    id: 74, coverImg: "covers/book_74.jpg", callNo: "PG-2701", institution: "CLASSIC", category: "classics", tags: ["classics", "philosophy"],
    title: "Moby-Dick; Or, The Whale", author: "Herman Melville · 1851",
    kind: "Full Public Domain Classic", duration: "635 Pages · Free Full Book",
    spineBg: "#132936", spineAccent: "#7DD3FC",
    summary: "Captain Ahab's obsessive voyage across the seas: half sea adventure, half philosophical encyclopedia of obsession, nature, and fate.",
    takeaways: ["Contains some of the most electrifying prose ever written in English.", "Deep meditation on obsession versus wisdom.", "Free full-text and EPUB edition on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/2701", cta: "Read Moby-Dick Free"
  },
  {
    id: 75, coverImg: "covers/course_75.svg", callNo: "OSSU-CS", institution: "OPEN CS", category: "ivy", tags: ["ivy", "ai"],
    title: "OSSU: Complete Free 4-Year Computer Science Degree", author: "Open Source Society University",
    kind: "Full Self-Taught CS Roadmap", duration: "MIT · Harvard · Princeton · Stanford",
    spineBg: "#172E28", spineAccent: "#34D399",
    summary: "A rigorously curated, community-maintained complete undergraduate Computer Science curriculum built 100% from free top-university courses.",
    takeaways: ["Follows official ACM/IEEE CS degree standards at $0 tuition.", "Links directly to MIT, Harvard, Princeton, and Stanford open courses.", "The cleanest structured 2027 self-study path on GitHub."],
    url: "https://github.com/ossu/computer-science", cta: "Open OSSU Roadmap Free"
  },
  {
    id: 76, coverImg: "covers/course_76.svg", callNo: "OSTEP", institution: "SYSTEMS", category: "ai", tags: ["ivy", "ai"],
    title: "Operating Systems: Three Easy Pieces", author: "Remzi & Andrea Arpaci-Dusseau · UW-Madison",
    kind: "Free Full Systems Textbook", duration: "50+ Chapters · Free PDFs",
    spineBg: "#1D2638", spineAccent: "#93C5FD",
    summary: "The single most beloved operating systems textbook ever written: virtualization, concurrency, locks, threads, and persistence explained with humor and clarity.",
    takeaways: ["Master processes, virtual memory, concurrency bugs, and file systems deeply.", "Every chapter published completely free by the authors.", "Turns mysterious production crashes into crystal-clear mechanics."],
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", cta: "Read OSTEP Book Free"
  },
  {
    id: 77, coverImg: "covers/course_77.svg", callNo: "DDIA-SYS", institution: "SYSTEMS", category: "ai", tags: ["ai"],
    title: "System Design Primer (300K+ GitHub Stars)", author: "Donne Martin · Open Source",
    kind: "Interactive Architecture Guide", duration: "Complete Diagrams + Flashcards",
    spineBg: "#162A34", spineAccent: "#6EE7B7",
    summary: "Learn how to architect scalable internet systems: load balancers, caching, sharding, CDNs, message queues, replication, and real-world system breakdowns.",
    takeaways: ["Covers Twitter, Uber, Dropbox, and URL shortener scale architectures.", "Includes visual diagrams and Anki study decks.", "100% free and open-source on GitHub."],
    url: "https://github.com/donnemartin/system-design-primer", cta: "Open System Design Free"
  },
  {
    id: 78, coverImg: "covers/book_78.jpg", callNo: "ELQ-JS", institution: "CODING", category: "ai", tags: ["ai"],
    title: "Eloquent JavaScript (4th Edition)", author: "Marijn Haverbeke · Official Free Book",
    kind: "Interactive Online Book + Sandbox", duration: "21 Chapters · Live Code",
    spineBg: "#332B14", spineAccent: "#F6D56F",
    summary: "A beautifully crafted modern introduction to JavaScript, functional thinking, async programming, browser DOM, Canvas, and Node.js with live in-browser code.",
    takeaways: ["Run and edit every single example directly inside the web book.", "Includes 5 real projects including a platform game and pixel art editor.", "Officially free online forever."],
    url: "https://eloquentjavascript.net/", cta: "Read Eloquent JS Free"
  },
  {
    id: 79, coverImg: "covers/book_79.jpg", callNo: "CRAFT-INT", institution: "CODING", category: "ai", tags: ["ai"],
    title: "Crafting Interpreters", author: "Robert Nystrom · Official Free Web Book",
    kind: "Full Illustrated Book", duration: "30 Chapters · Hand-Drawn Diagrams",
    spineBg: "#342219", spineAccent: "#F3BE78",
    summary: "Build two complete programming languages from scratch (a tree-walk interpreter in Java and a fast bytecode VM in C) with gorgeous hand-drawn illustrations.",
    takeaways: ["One of the highest-craft technical books ever published.", "Every single line of code explained cleanly without magic.", "Completely free to read online at craftinginterpreters.com."],
    url: "https://craftinginterpreters.com/", cta: "Read Crafting Interpreters"
  },
  {
    id: 80, coverImg: "covers/course_80.svg", callNo: "STND-EBK", institution: "CURATED", category: "classics", tags: ["classics", "philosophy"],
    title: "Standard Ebooks: 1,100+ Hand-Typeset Classics", author: "Standard Ebooks Volunteer Typography",
    kind: "Luxury Free Ebook Collection", duration: "1,100+ Proofread Books · Free EPUB",
    spineBg: "#242228", spineAccent: "#E8C170",
    summary: "Public-domain masterpieces lovingly formatted with real book typography, fine art covers, modern punctuation, and zero OCR typos: Kindle, Apple Books, and Kobo ready.",
    takeaways: ["Best reading experience on Earth for free classic literature.", "Zero ads, zero DRM, museum-grade covers and formatting.", "Pairs cleanly with Project Gutenberg's 75,000+ catalog."],
    url: "https://standardebooks.org/ebooks", cta: "Browse Standard Ebooks"
  },
  {
    id: 81, coverImg: "covers/course_81.svg", callNo: "GUTENBERG", institution: "75,000+", category: "classics", tags: ["classics", "philosophy"],
    title: "Project Gutenberg: 75,000+ Free Public Domain Books", author: "World's First Digital Library (est. 1971)",
    kind: "Full 75,000+ Book Vault", duration: "HTML · EPUB · Kindle · Plain Text",
    spineBg: "#1F2E22", spineAccent: "#A7F3D0",
    summary: "Over 75,000 complete free books spanning philosophy, science, history, poetry, and world fiction, plus searchable live directly from the search bar right on this page.",
    takeaways: ["Search any classic title or author right in our search bar above via live API.", "Zero sign-up, zero fees, legal worldwide public-domain archive.", "Download to any e-reader or read immediately in your browser."],
    url: "https://www.gutenberg.org/", cta: "Explore 75,000+ Books"
  },
  {
    id: 82, coverImg: "covers/course_82.svg", callNo: "MIT-OCW", institution: "MIT", category: "ivy", tags: ["ivy", "ai", "wealth"],
    title: "MIT OpenCourseWare: All 2,500+ MIT Courses", author: "Massachusetts Institute of Technology",
    kind: "Complete University Archive", duration: "2,500+ Courses · Free Forever",
    spineBg: "#18332F", spineAccent: "#6EE7B7",
    summary: "Virtually the entire MIT undergraduate and graduate curriculum (Computer Science, AI, Mathematics, Physics, Economics, Architecture, and Finance) open to everyone.",
    takeaways: ["Includes full lecture videos, syllabi, exams, and reading lists.", "Completely free, no registration, Creative Commons licensed.", "The greatest open educational gift ever put online."],
    url: "https://ocw.mit.edu/", cta: "Browse 2,500+ MIT Courses"
  },
  {
    id: 83, coverImg: "covers/course_83.svg", callNo: "OPEN-LIB", institution: "ARCHIVE", category: "popular", tags: ["popular", "classics", "wealth", "philosophy"],
    title: "Open Library & Internet Archive Books", author: "Non-Profit Digital Library",
    kind: "Millions of Cataloged & Borrowable Books", duration: "Free Digital Lending + Public Domain",
    spineBg: "#252B36", spineAccent: "#E8C170",
    summary: "One web page for every book ever published: browse millions of modern bestsellers, read hundreds of thousands of open books directly, and borrow titles digitally for free.",
    takeaways: ["Search Harry Potter, Dune, Stephen King, or any modern book live from our search bar above.", "Free non-profit mission preserving human knowledge online.", "Track your reading lists and discover forgotten classics."],
    url: "https://openlibrary.org/", cta: "Explore Open Library Free"
  },
  {
    id: 84, coverImg: "covers/course_84.svg", callNo: "CS50W", institution: "HARVARD", category: "ai", tags: ["ivy", "ai"],
    title: "Harvard CS50W: Web Programming with Python & JS", author: "Brian Yu & David Malan · Harvard",
    kind: "Full University Course", duration: "12 Weeks · 6 Real Projects",
    spineBg: "#691E2B", spineAccent: "#F4CE85",
    summary: "Pick up where CS50x leaves off: dive deep into database design, scalability, security, UI craft, testing, CI/CD, and shipping full web applications.",
    takeaways: ["Build a search engine, wiki, auction marketplace, email app, and social network.", "Zero cost for all lectures, notes, and project specifications.", "Battle-tested curriculum for aspiring 2027 indie builders."],
    url: "https://cs50.harvard.edu/web/", cta: "Start Harvard CS50W Free"
  },
  {
    id: 85, coverImg: "covers/course_85.svg", callNo: "STAN-183B", institution: "STANFORD", category: "wealth", tags: ["ivy", "wealth"],
    title: "Stanford CS183B: How to Start a Startup", author: "Sam Altman, Peter Thiel, Brian Chesky, Paul Graham",
    kind: "Iconic Stanford Lecture Series", duration: "20 Full Lectures · Free Archive",
    spineBg: "#5E1A22", spineAccent: "#F2CA7E",
    summary: "Sam Altman's legendary Stanford class featuring guest lectures from Peter Thiel, Brian Chesky, Reid Hoffman, Ben Horowitz, and Marc Andreessen.",
    takeaways: ["Timeless lessons on monopoly strategy, company culture, sales, and product-market fit.", "All 20 full Stanford lectures and transcripts free online.", "Required watching before launching anything in 2027."],
    url: "https://startupclass.samaltman.com/", cta: "Watch All 20 Lectures Free"
  },
  {
    id: 86, coverImg: "covers/course_86.svg", callNo: "15.401", institution: "MIT SLOAN", category: "wealth", tags: ["ivy", "wealth"],
    title: "MIT Sloan 15.401: Finance Theory I", author: "Prof. Andrew Lo · MIT Sloan",
    kind: "Full MIT MBA Finance Course", duration: "24 Lectures + Case Studies",
    spineBg: "#1A322E", spineAccent: "#E8C170",
    summary: "MIT Sloan's flagship MBA finance course covering present value, fixed income, equity valuation, portfolio theory, CAPM, options, and market efficiency.",
    takeaways: ["Learn rigorous Wall Street & quant finance math directly from MIT Sloan.", "Full video lectures, slides, and practice exams free on MIT OCW.", "Pairs cleanly with Yale Financial Markets."],
    url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/", cta: "Open MIT Finance Free"
  },
  {
    id: 87, coverImg: "covers/book_87.jpg", callNo: "PG-1727", institution: "CLASSIC", category: "classics", tags: ["classics"],
    title: "The Odyssey", author: "Homer · Classical Epic",
    kind: "Full Public Domain Epic", duration: "24 Books · Free Full Text",
    spineBg: "#1B2E3C", spineAccent: "#F3CE82",
    summary: "Odysseus's ten-year journey home across mythical seas: the foundational epic of cleverness, endurance, loyalty, and storytelling itself.",
    takeaways: ["The origin story of Western adventure literature.", "Surprisingly sharp, witty, and suspenseful from Book 1.", "Free complete edition ready on Project Gutenberg."],
    url: "https://www.gutenberg.org/ebooks/1727", cta: "Read The Odyssey Free"
  },
  {
    id: 88, coverImg: "covers/course_88.svg", callNo: "3B1B", institution: "MATH", category: "ai", tags: ["ai", "ivy"],
    title: "Essence of Linear Algebra, Calculus & Neural Nets", author: "Grant Sanderson · 3Blue1Brown",
    kind: "Visual Mathematics Masterpieces", duration: "Interactive Lessons + Videos",
    spineBg: "#162A3E", spineAccent: "#60A5FA",
    summary: "Experience the visual geometry behind linear algebra, calculus, Fourier transforms, attention mechanisms, and transformers with stunning animations.",
    takeaways: ["Turns intimidating equations into unforgettable visual intuition.", "Includes dedicated Transformers & LLM deep-dive visual lessons.", "100% free visual math library online."],
    url: "https://www.3blue1brown.com/", cta: "Explore 3Blue1Brown Free"
  },
  {
    id: 89, coverImg: "covers/course_89.svg", callNo: "D2L.AI", institution: "AI BOOK", category: "ai", tags: ["ai", "ivy"],
    title: "Dive into Deep Learning (Interactive Free Book)", author: "Aston Zhang, Zachary Lipton, Mu Li, Alex Smola",
    kind: "Interactive Deep Learning Textbook", duration: "Adopted by 500+ Universities",
    spineBg: "#142B35", spineAccent: "#6EE7B7",
    summary: "An open-source, interactive deep learning textbook with runnable PyTorch/JAX code, math, and exercises adopted at Stanford, MIT, and Berkeley.",
    takeaways: ["Covers fundamentals through Transformers, Attention, and modern architectures.", "Completely free HTML, PDF, and Jupyter notebooks.", "Great reference book to keep open alongside your 2027 coding projects."],
    url: "https://d2l.ai/", cta: "Read d2l.ai Book Free"
  },
  {
    id: 90, coverImg: "covers/course_90.svg", callNo: "ARXIV-CS", institution: "RESEARCH", category: "ai", tags: ["ai", "ivy"],
    title: "arXiv AI & Computer Science Frontier Papers", author: "Cornell University Open Preprint Archive",
    kind: "2,400,000+ Free Research Papers", duration: "Updated Daily · Full PDFs",
    spineBg: "#3D1C1E", spineAccent: "#F5C469",
    summary: "Read breakthrough AI, machine learning, physics, and quantitative finance research papers the exact day labs release them, completely free from Cornell.",
    takeaways: ["Read Attention Is All You Need and the latest 2026-2027 reasoning papers straight from the source.", "Zero academic paywalls, open PDF downloads.", "The daily newspaper of frontier builders."],
    url: "https://arxiv.org/list/cs.AI/recent", cta: "Browse Latest AI Papers"
  }
];

window.WL_TRACKS = {
  popular: {
    title: "All-Time Bestsellers Track",
    subtitle: "Six legendary page-turners everyone should read once",
    ids: [1, 2, 4, 6, 8, 17]
  },
  mindset: {
    title: "2027 Mindset & Growth Track",
    subtitle: "Habits, psychology, money, and unshakeable clarity",
    ids: [5, 19, 20, 21, 11, 22]
  },
  ai: {
    title: "2027 AI & Ivy League Track",
    subtitle: "Harvard, MIT & Stanford from fundamentals to LLMs",
    ids: [3, 7, 10, 38, 49, 77]
  },
  wealth: {
    title: "2027 Wealth & Founder Track",
    subtitle: "Markets, startups, game theory, and asymmetric leverage",
    ids: [39, 41, 32, 57, 56, 85]
  }
};
