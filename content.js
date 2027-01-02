/* ============================================================
   ALL YOUR TEXT LIVES HERE. Edit, save, refresh the page.
   Images go in the "assets" folder.
   Tip: wrap words in **double stars** to colour them.
   Leave a link as "" to hide its button.
   ============================================================ */
window.PORTFOLIO = {
  word: "PORTFOLIO",
  accent: "#f0323c", // main colour of the whole site

  name: "Manikanta Kumar",
  role: "AI Engineer & Trainer",
  topLeft: ["AI engineer", "AI & ML technical trainer"],
  topRight: "Delhi, India",
  tagline: "I turn data into AI tools and clear answers, and teach university students to do the same.",
  // A photo cut out from its background (transparent PNG), e.g. "assets/portrait.png"
  portrait: "assets/portrait.webp",
  // Shown on the podium (computers and tablets). Leave "" to hide it.
  podium: { quote: "From machines to **machine learning.**", by: "Mechanical engineer turned AI builder" },
  // Whole numbers count up. suffix is optional.
  stats: [
    { value: 3, suffix: "+", label: "years of experience" },
    { value: 2000, suffix: "+", label: "students trained and mentored" },
    { value: 1250, suffix: "+", label: "coding problems solved" },
  ],
  // The strip of numbers under the opening screen.
  numbers: [
    { value: 40, suffix: "%", label: "best improvement in data retrieval speed, at Axion Ray" },
    { value: 60, suffix: "%", label: "less manual work sorting feedback with NLP" },
    { value: 90, prefix: "~", suffix: "%", label: "accuracy on review sentiment analysis" },
    { value: 7, label: "certifications in AI, cloud, Python and more" },
  ],

  about: {
    title: "Background & approach",
    details: [
      ["Industry", "Axion Ray, Aditya Innovation Centre, Delphi TVS"],
      ["Now", "Trainer and AI builder, Geeta University"],
      ["Studied", "B.Tech, Aditya Engineering College"],
      ["Based in", "Delhi, India"],
      ["Focus", "RAG, AI agents and machine learning"],
    ],
    photo: "assets/about.jpg",
    lead: "I'm a mechanical engineer who fell for code. I learn by building, breaking and fixing, mostly with **Python**, **SQL**, **RAG**, **LangChain** and **LangGraph**. Then I teach it, because explaining something is how I find out if I really know it.",
    body: "My team's first **Jenkins** and **Docker** pipeline took 94 builds to get right, and that is still how I work: try, fail, fix, try again. I started with factory data at Delphi TVS, moved on to **Power BI**, **NLP** and the **GPT API**, and now I stand in front of a classroom sharing what I learned the hard way.",
  },

  // big + bigLabel: the one result you want people to remember.
  experience: {
    title: ["My", "experience."],
    note: "From intern to analyst to building AI tools and teaching how they work.",
    items: [
      { when: "Nov 2023 to Apr 2024", span: "6 months", title: "Data Analyst Intern", org: "Delphi TVS", place: "Chennai", big: "1st", bigLabel: "step from machines to data", points: ["Cleaned and checked operational data", "Built Power BI reports on production trends", "Automated recurring data preparation"], tags: ["Python", "SQL", "Excel", "Power BI"] },
      { when: "May 2024 to Aug 2025", span: "1 year 4 months", title: "Data Analyst", org: "Aditya Innovation Centre", place: "Kakinada", big: "60%", bigLabel: "less manual feedback work", points: ["Used NLP to sort written feedback automatically", "Built and deployed machine learning models", "Made Power BI dashboards for academic data"], tags: ["Python", "NLP", "Scikit-learn", "Power BI"] },
      { when: "Sep 2025 to Aug 2026", span: "1 year", title: "Data Analyst", org: "Axion Ray", place: "Bangalore", big: "40%", bigLabel: "best gain in data retrieval speed", points: ["Tuned SQL and automated the ETL behind client data", "Built GPT API pipelines that tag and label text", "Designed Power BI dashboards for business and technical teams"], tags: ["SQL", "Python", "GPT API", "Power BI"] },
      { when: "Aug 2026 to present", span: "Now", title: "Technical Trainer, AI & ML", org: "Geeta University", place: "Panipat", big: "4", bigLabel: "AI and exam tools built for the university", points: ["Built the RAG service behind Geeta GPT, the university assistant", "Built TalentFlow, which finds and ranks candidates online for HR", "Built AI Examiner, which suggests marks for teachers to approve", "Built Secure Exam, an online platform for monitored exams", "Train students in AI, machine learning and analytics"], tags: ["RAG", "FastAPI", "Qdrant", "React"] },
    ],
  },

  classroom: {
    title: ["In the", "classroom."],
    note: "Hands-on sessions with students at Geeta University.",
    items: [
      { video: "assets/mentoring.mp4", image: "assets/mentoring.jpg", text: "Working through ideas with students" },
      { image: "assets/lectern.jpg", text: "At the lectern, Geeta University" },
      { video: "assets/lab.mp4", image: "assets/lab.jpg", text: "Helping out in the computer lab" },
    ],
  },

  // image: "assets/project1.png", or leave "" and pick a drawing:
  // art: "agents" | "rag" | "doc" | "body" | "shield" | "chat" | "app" | "network" | "terminal" | "chart" | "wave"
  projects: {
    title: ["Things I've", "built."],
    main: 7, // projects shown before the "Show more" button
    note: "AI agents, prediction models and web apps, from first idea to working product.",
    items: [
      { title: "Geeta GPT", short: "I built the RAG part of the university's AI assistant.", image: "", art: "rag", metric: "430+", metricLabel: "automated tests passing", long: "Finds the right passage in university documents and shows its source. It mixes meaning-based and keyword search, reranks the results, and only shows people what they are allowed to see. In development.", flow: ["Upload", "Read", "Chunk", "Embed", "Search", "Rerank", "Cite"], tags: ["FastAPI", "Qdrant", "PostgreSQL", "BGE-M3"], code: "", demo: "" },
      { title: "TalentFlow", short: "Finds job candidates online from a plain description.", image: "", art: "network", metric: "349", metricLabel: "automated tests passing", long: "HR describes the role in everyday words. TalentFlow searches the public sources it is allowed to use, removes duplicates, then ranks people and shows the evidence for each match.", flow: ["Job need", "Search", "Remove duplicates", "Rank", "Shortlist"], tags: ["FastAPI", "React", "SQLAlchemy"], code: "", demo: "https://talentflow-portfolio.vercel.app" },
      { title: "Secure Exam", short: "Online exams with camera and sound monitoring.", image: "", art: "shield", metric: "Proctored", metricLabel: "exams in the browser", long: "First called Student 360. Students take multiple-choice, coding and interview exams in the browser. Camera and sound checks run on their own device, and staff follow the exam live and get reports.", flow: ["Invite", "Check in", "Exam", "Monitoring", "Report"], tags: ["React", "Node.js", "MongoDB", "MediaPipe"], code: "https://github.com/Kumar1199/secure-exam", demo: "https://manikanta-secure-exam-demo.vercel.app", demoLabel: "Open the live demo" },
      { title: "StreamHub", short: "Video meetings and webinars in the browser.", image: "", art: "chat", metric: "Live", metricLabel: "meetings in the browser", long: "Hosts sign in and share a link. Recordings and transcripts stay on each person's own device, and meetings can use breakout rooms and end-to-end encryption.", flow: ["Create", "Share link", "Meet", "Record", "Transcript"], tags: ["TypeScript", "React", "LiveKit", "Node.js"], code: "", demo: "https://streamhub-rouge.vercel.app", demoLabel: "Open StreamHub" },
      { title: "LabelLens", short: "Reads food labels from a photo, right in your browser.", image: "assets/labellens.jpg", art: "app", metric: "Live", metricLabel: "try it in your browser", long: "Text recognition runs on your own device, so scans stay private. A FastAPI and PaddleOCR version runs behind it for research.", flow: ["Photo", "Text recognition", "Nutrition values", "Your review"], tags: ["React", "PaddleOCR", "FastAPI"], code: "https://github.com/Kumar1199/nutrition", demo: "https://kumar1199.github.io/nutrition/" },
      { title: "Multi-agent assistant", short: "A supervisor agent hands each task to the right specialist.", image: "", art: "agents", metric: "3", metricLabel: "specialists led by one supervisor", long: "A learning project. RAG, network and log agents work side by side, then a supervisor combines their answers. Failed tasks are retried and tracked.", flow: ["Question", "Supervisor", "Specialists", "Combined answer"], tags: ["LangGraph", "LangChain", "pgvector", "LangSmith"], code: "", demo: "" },
      { title: "AI Examiner", short: "Suggests marks for written answers. The teacher decides.", image: "", art: "doc", metric: "AI + teacher", metricLabel: "every mark can be reviewed", long: "Reads typed or scanned answer sheets, compares them with the marking scheme and suggests marks with a reason. A teacher reviews and approves each result.", flow: ["Answer sheet", "Read", "Suggest marks", "Teacher review", "Report"], tags: ["Gemini", "Flask", "MongoDB", "React"], code: "", demo: "" },
      { title: "AI data analyst", short: "Ask a business question in plain words, get the answer.", image: "", art: "app", metric: "SQL", metricLabel: "written from plain questions", long: "An agent turns each question into checked SQL, fetches the data, then explains trends, anomalies and KPIs with charts.", flow: ["Question", "SQL", "Check", "Data", "Insight"], tags: ["LangGraph", "PostgreSQL", "FastAPI"], code: "", demo: "" },
      { title: "Document knowledge agent", short: "Answers questions from company documents.", image: "", art: "doc", metric: "RAG", metricLabel: "answers that show their sources", long: "Searches, summarises and compares documents, and links each answer back to the text it came from.", flow: ["Document", "Chunk", "Embed", "Retrieve", "Answer"], tags: ["LangChain", "Embeddings", "Docker"], code: "", demo: "" },
      { title: "Customer churn platform", short: "Spots customers who may leave and suggests what to do.", image: "", art: "network", metric: "ML + AI", metricLabel: "prediction and next steps", long: "Classification models flag customers at risk. An AI workflow then looks up business policies and recommends ways to keep them.", flow: ["Customer data", "Model", "Risk", "Policy lookup", "Action"], tags: ["Scikit-learn", "MLflow", "RAG"], code: "", demo: "" },
      { title: "Review sentiment analysis", short: "Sorts customer reviews into positive, negative or neutral.", image: "", art: "wave", metric: "~90%", metricLabel: "classification accuracy", long: "Cleans review text with NLTK and spaCy, compares three Scikit-learn models, and shows trends and keywords on a Streamlit dashboard.", flow: ["Reviews", "Clean text", "Classify", "Dashboard"], tags: ["NLTK", "spaCy", "Scikit-learn", "Streamlit"], code: "", demo: "" },
      { title: "FORM fitting studio", short: "Estimates tailoring measurements from your camera.", image: "assets/form.jpg", art: "body", metric: "36", metricLabel: "estimated body measurements", long: "Guides you through four poses, finds your outline with MediaPipe, and checks the readings against real body proportions. Pick from 15 men's and women's garments to see the measurements each one needs, with a likely range.", flow: ["Camera", "Outline", "Body model", "Measurements"], tags: ["Next.js", "MediaPipe"], code: "https://github.com/Kumar1199/Measure", demo: "https://manikanta-form.vercel.app" },
      { title: "Car price prediction", short: "AutoVal, a web app that estimates what a used car is worth.", image: "", art: "chart", metric: "9,998", metricLabel: "used-car listings behind the model", long: "Enter a car's details and a regression model returns a likely price range. It also checks an asking price, shows how the value may fall over five years, and lists similar cars. Its typical error is about 12.5%.", flow: ["Car details", "Model", "Price"], tags: ["Flask", "Scikit-learn"], code: "", demo: "https://manikanta-autoval.vercel.app" },
    ],
  },

  skills: {
    title: ["The", "toolkit."],
    note: "Python sits at the centre of most of my work.",
    items: [
      { title: "Generative AI", text: "AI agents, tool calling and prompt engineering.", tags: ["LangChain", "LangGraph", "LlamaIndex", "CrewAI", "LangSmith", "GPT API", "Gemini API"] },
      { title: "RAG and search", text: "Chunking, embeddings, hybrid search, reranking and source citations.", tags: ["Qdrant", "pgvector", "BGE-M3", "Embeddings"] },
      { title: "Machine learning", text: "Regression, classification, clustering, feature engineering and model evaluation.", tags: ["Scikit-learn", "mlxtend", "MLflow"] },
      { title: "Language and vision", text: "Sentiment analysis, text classification, text recognition (OCR) and pose detection.", tags: ["NLTK", "spaCy", "PaddleOCR", "MediaPipe", "ONNX"] },
      { title: "Programming and APIs", text: "Clean Python services that other apps can use.", tags: ["Python", "SQL", "FastAPI", "Flask", "Streamlit", "SQLAlchemy"] },
      { title: "Data analysis", text: "Cleaning, exploring and presenting data.", tags: ["pandas", "NumPy", "Power BI", "Excel", "Matplotlib", "Seaborn"] },
      { title: "Databases", text: "Fast queries and data that is ready to use.", tags: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Firebase"] },
      { title: "Cloud and delivery", text: "Shipping apps and models with automated builds.", tags: ["AWS (EC2, S3, IAM)", "Docker", "Jenkins", "GitHub Actions", "Git", "Linux"] },
      { title: "Web and desktop apps", text: "Turning models into products people can use.", tags: ["React", "TypeScript", "Next.js", "Node.js", "Electron", "HTML & CSS"] },
    ],
    marquee: ["Python", "SQL", "LangChain", "LangGraph", "LlamaIndex", "CrewAI", "RAG", "Qdrant", "FastAPI", "Gemini API", "GPT API", "MLflow", "Scikit-learn", "spaCy", "NLTK", "Power BI", "pandas", "NumPy", "React", "Flask", "Streamlit", "PostgreSQL", "MongoDB", "AWS", "Docker", "Jenkins", "GitHub"],
  },

  // Numbers checked on 30 December 2026. Update them now and then.
  coding: {
    title: ["Always", "solving."],
    note: "Where I practise data structures and algorithms.",
    items: [
      { site: "LeetCode", value: 439, label: "problems solved", bars: [["Easy", 273], ["Medium", 150], ["Hard", 16]], tags: ["50 Days badge", "100 Days badge"], url: "https://leetcode.com/u/Kumar1199/" },
      { site: "GeeksforGeeks", value: 423, label: "problems solved", facts: [["Coding score", "1021"], ["Longest daily streak", "38 days"]], url: "https://www.geeksforgeeks.org/profile/kumar1199" },
      { site: "HackerRank", value: 5, suffix: "★", label: "in three skills", facts: [["Problem solving", "5★"], ["Python", "5★"], ["C++", "5★"]], tags: ["3 skill certificates"], url: "https://www.hackerrank.com/profile/tmkumar1018" },
    ],
  },

  // Highlights from your LinkedIn posts.
  moments: {
    title: ["Big", "moments."],
    note: "Stories I shared on LinkedIn.",
    items: [
      { big: "Top 15", title: "Picked from more than 90 teams", text: "Our CI/CD pipeline project was selected at Project Space 4.0, run by Technical Hub.", image: "assets/moment-stage.jpg", alt: "Our team on stage at Project Space 4.0", url: "https://www.linkedin.com/posts/manikantada_technicalhub-technicalhubio-cicdpipelinewithjenkins-activity-7050689538255425537-DoH9" },
      { big: "94 builds", title: "That's what it took to get it right", text: "Four of us kept fixing our Jenkins and Docker pipeline until build 94 did the job. Best lesson: patience.", image: "assets/moment-team.jpg", alt: "The four members of team Rising Phoenix with their laptops", url: "https://www.linkedin.com/posts/manikantada_project-experience-risingphoenix-activity-7049819403944656896-pRkc" },
      { big: "400 solved", title: "A reward from GeeksforGeeks", text: "They sent me a T-shirt for solving their Problem of the Day again and again.", image: "assets/moment-gfg.jpg", alt: "Black GeeksforGeeks T-shirt", url: "https://www.linkedin.com/posts/manikantada_geeksforgeeks-codingjourney-achievementunlocked-activity-7103978477422342144-fPH3" },
    ],
  },

  // Set image to a picture of the certificate, or "" for a drawn badge.
  certificates: {
    title: ["Wins &", "certificates."],
    featured: { kicker: "Featured certification", title: "GitHub Foundations", text: "Passed the official GitHub certification exam, covering Git, repositories, collaboration, project management and security.", facts: [["Earned", "25 August 2026"], ["Valid until", "25 August 2028"], ["Credential ID", "6078F2D159A0B805"]], image: "assets/cert-github.jpg" },
    items: [
      { title: "Azure AI Engineer Associate", text: "Microsoft, 2023 to 2024", image: "assets/cert-azure-ai.jpg" },
      { title: "AWS Certified Cloud Practitioner", text: "Amazon Web Services, 2023 to 2026", image: "assets/cert-aws.jpg" },
      { title: "Programming Essentials in Python", text: "Cisco and Python Institute, 2022", image: "assets/cert-pcap.jpg" },
      { title: "Azure Fundamentals", text: "Microsoft, 2023", image: "assets/cert-azure-fundamentals.jpg" },
      { title: "Python IT Specialist", text: "Pearson VUE, October 2022", image: "assets/cert-pearson.jpg" },
      { kind: "Certified", title: "Natural Language Processing using Python", text: "Infosys Springboard", image: "" },
      { kind: "1st prize", title: "Machine Learning Hackathon", text: "Aditya Engineering College", image: "" },
      { kind: "Winner", title: "Monthly Coding Challenge", text: "Aditya Engineering College", image: "" },
    ],
  },

  // Works best with 4 or 5 steps.
  journey: {
    title: ["My", "journey."],
    note: "From mechanical engineering to teaching AI.",
    items: [
      { year: "2020-24", title: "Engineering degree", text: "B.Tech in mechanical engineering at Aditya Engineering College." },
      { year: "2023-24", title: "First internship", text: "Data analyst intern at Delphi TVS in Chennai." },
      { year: "2024", title: "Into data", text: "Joined Aditya Innovation Centre as a data analyst." },
      { year: "2025", title: "Industry scale", text: "Moved to Axion Ray to work on large client datasets." },
      { year: "2026", title: "Teaching AI", text: "Joined Geeta University to teach AI & ML, and build AI tools there too." },
    ],
  },

  contact: {
    title: ["Let's build", "something smart."],
    note: "Talk to me about machine learning, data or AI training.",
    email: "tmkumar1018@gmail.com",
    whatsapp: "917416226227", // digits only with country code. Visitors can see this number.
    resume: "assets/Manikanta_Kumar_AI_Engineer_Resume.pdf", // public copy, without your phone number
    linkedin: "https://www.linkedin.com/in/manikantada/",
    github: "https://github.com/Kumar1199",
    instagram: "https://www.instagram.com/lts_me_kumar/",
  },

  city: "Delhi",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",

  // Names on the moving cursors.
  cursors: ["Python", "Data", "Model", "Trainer", "Deploy", "RAG", "LangGraph", "Critic", "Prompt"],
};
