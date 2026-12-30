import SlideShow from "@/components/slide-show";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import {
  Activity, BookOpen, Boxes, ChartNoAxesCombined, Clapperboard, Landmark,
  LifeBuoy, Map, MessagesSquare, Package, Receipt, Sprout,
  Workflow, type LucideIcon,
} from "lucide-react";

export type Project = {
  id: string;
  category: "AI & NLP" | "ML & Data" | "Full Stack" | "Backend" | "Mobile";
  title: string;
  summary: string;
  skills: string[];
  github: string;
  live?: string;
  content: React.ReactNode;
} & ({ src: string; icon?: never } | { icon: LucideIcon; src?: never });

const projects: Project[] = [
  {
    id: "meridian",
    title: "Meridian",
    category: "AI & NLP",
    icon: Landmark,
    summary: "Seven AI agents research a company and explain their initial assessment.",
    skills: ["Next.js", "TypeScript", "LangGraph", "Groq", "Supabase"],
    github: "https://github.com/tharun-7733/AI-Investment-Research-Agent",
    content: "Enter a company name to start a research run. LangGraph coordinates the agents and combines their findings into a report that explains an invest, watch or pass rating. The report gives readers questions to investigate in the company’s filings.",
  },
  {
    id: "cortex",
    title: "CortexCRM",
    category: "Full Stack",
    src: "/assets/projects-screenshots/cortex.png",
    summary: "Sales teams can ask questions about contacts, deals and activity in plain English.",
    skills: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "Redis"],
    github: "https://github.com/tharun-7733/CRM",
    content: "The assistant sits alongside the deal pipeline so users can look up customer activity without leaving their workflow. Spring Security controls access by role, and server-sent events deliver notifications as records change.",
  },
  {
    id: "depth",
    title: "Monocular Depth Estimation",
    category: "ML & Data",
    icon: Boxes,
    summary: "Turn a single photograph into a depth map and an interactive 3D mesh.",
    skills: ["PyTorch", "FastAPI", "Depth Anything", "DINOv2"],
    github: "https://github.com/tharun-7733/Monocular_Depth_Estimation",
    content: "A local vision transformer estimates relative depth for each pixel. The browser renders those estimates as a mesh so viewers can rotate the scene and inspect how the model separates foreground objects from the background.",
  },
  {
    id: "rescue",
    title: "RescueLink",
    category: "Mobile",
    icon: LifeBuoy,
    summary: "An Android app for roadside assistance and location sharing with trusted contacts.",
    skills: ["Kotlin", "Jetpack Compose", "Firebase", "Gemini"],
    github: "https://github.com/tharun-7733/RescueLink",
    content: "The emergency dashboard brings SOS messaging and roadside help into one place. Users can sign in through Firebase, set up their profile and share their location with contacts during a breakdown.",
  },
  {
    id: "campusdesk",
    title: "CampusDesk",
    category: "AI & NLP",
    icon: BookOpen,
    summary: "Ask about India’s National Education Policy 2020 and check the cited PDF page.",
    skills: ["Python", "Ollama", "Qwen"],
    github: "https://github.com/tharun-7733/CampusDesk-NEP",
    content: "CampusDesk runs locally and pairs each answer with a source passage. Staff can open the policy at the cited page to verify the wording. A reproducible benchmark covers 25 questions.",
  },
  {
    id: "vendor",
    title: "Vendor Orchestration",
    category: "Backend",
    icon: Workflow,
    summary: "One dashboard tracks identity and sanctions checks across simulated vendors.",
    skills: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    github: "https://github.com/tharun-7733/vendor-orchestration",
    content: "Each case triggers asynchronous checks with mock providers. The service converts different response formats into a common decision and stores the underlying evidence so reviewers can trace each result.",
  },
  {
    id: "voyaura",
    title: "Voyaura",
    category: "AI & NLP",
    icon: Map,
    summary: "A trip planner builds daily itineraries using weather, exchange rates and geography.",
    skills: ["React", "FastAPI", "LangGraph", "Server-sent events"],
    github: "https://github.com/tharun-7733/TravelAdvisor",
    content: "Agents work in parallel using shared route and currency data. The interface streams results as they arrive, and a ten-minute cache lets the agents reuse recent responses from travel tools.",
  },
  {
    id: "inventory",
    title: "Retail Demand Forecasting",
    category: "ML & Data",
    icon: Package,
    summary: "Daily sales forecasts inform how much stock to reorder across ten stores.",
    skills: ["Python", "LightGBM", "MLflow", "PuLP"],
    github: "https://github.com/tharun-7733/Demand_forecasting",
    content: "LightGBM predicts sales for each store and product. MLflow tracks experiments, and a linear program uses the forecasts to calculate reorder quantities.",
  },
  {
    id: "forma",
    title: "Forma",
    category: "Full Stack",
    src: "/assets/projects-screenshots/forma.png",
    summary: "Developers publish software projects, find examples by technology and collect feedback.",
    skills: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/tharun-7733/Forma",
    live: "https://formaelite.vercel.app",
    content: "Authors choose a cover, tag their stack and attach source or demo links. Visitors can browse a creator’s work and ask questions in a discussion attached to each project.",
  },
  {
    id: "netguard",
    title: "NetGuard AI",
    category: "ML & Data",
    icon: Activity,
    summary: "A live network dashboard highlights traffic that departs from typical patterns.",
    skills: ["React", "FastAPI", "Scapy", "Isolation Forest"],
    github: "https://github.com/tharun-7733/Anomaly_detection",
    content: "Scapy captures packets and the backend extracts traffic features for an Isolation Forest model. The dashboard shows flagged activity alongside traffic statistics so an operator can investigate unusual events.",
  },
  {
    id: "gramik",
    title: "Gramik",
    category: "Backend",
    icon: MessagesSquare,
    summary: "Agricultural retailers get local price alerts and can request help through a WhatsApp bot.",
    skills: ["Python", "FastAPI", "SQLite", "WebSockets"],
    github: "https://github.com/tharun-7733/Gramik",
    content: "The service recalculates price bands as new rates arrive and targets alerts to the relevant groups. A chat simulator demonstrates order queries in English and Hinglish, including handoff to a human agent.",
  },
  {
    id: "spreetail",
    title: "Spreetail",
    category: "Full Stack",
    icon: Receipt,
    summary: "Flatmates can trace shared balances back to individual expenses.",
    skills: ["Next.js", "Prisma", "Neon PostgreSQL"],
    github: "https://github.com/tharun-7733/SpreeTrail",
    live: "https://spreetail-ten.vercel.app",
    content: "The CSV importer flags questionable entries for review. When someone joins or leaves the flat, the calculation uses membership dates to split each expense among the people who lived there at the time.",
  },
  {
    id: "cinema",
    title: "CinemaOps",
    category: "ML & Data",
    icon: Clapperboard,
    summary: "Cinema operators can compare ticket demand forecasts across dates.",
    skills: ["Python", "FastAPI", "pandas", "NumPy"],
    github: "https://github.com/tharun-7733/Cinema_Ticket_Demand_Forecasting",
    content: "The API supports individual predictions and batches. It derives calendar features from the chosen date and shows how inputs such as weekend timing contribute to a prediction.",
  },
  {
    id: "blostem",
    title: "Blostem",
    category: "AI & NLP",
    icon: Sprout,
    summary: "A prototype pairs crop recommendations with a voice interface for fixed deposit questions.",
    skills: ["JavaScript", "Flask", "Supabase"],
    github: "https://github.com/tharun-7733/blostem-project-prototype",
    content: "CropWise adds seasonal and water requirements to the predicted crop. A separate voice workflow lets users ask questions about fixed deposits through a Supabase Edge Function.",
  },
  {
    id: "moveinsync",
    title: "MoveInSync Review Analysis",
    category: "ML & Data",
    icon: ChartNoAxesCombined,
    summary: "A case study explores reliability concerns in 1,000 public app reviews.",
    skills: ["Python", "Jupyter", "Exploratory data analysis"],
    github: "https://github.com/tharun-7733/MoveInSync",
    content: "The notebook examines a sample of recent employee app reviews and identifies issues for follow-up. The case study documents the sample’s limitations and proposes ways to measure whether reliability improves.",
  },
  {
    id: "medical-failure",
    category: "ML & Data",
    summary: "Estimate equipment failure risk from operating conditions and device history.",
    title: "Predicting Medical Equipment Failure",
    src: "/assets/projects-screenshots/medical-failure.png",
    skills: ["Gradio", "Python", "Scikit-Learn", "Jupyter"],
    github: "https://github.com/tharun-7733/scheduling-maintainence-visits",
    live: "https://huggingface.co/spaces/tharuntej7373/medical_euqipment_maintenance",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl text-center">
            Proactive Maintenance via AI 🚀
          </TypographyP>
          <TypographyP className="font-mono ">
            Designed a robust ML-powered web solution to monitor operational parameters like device age, usage trends, and environmental conditions. Using Logistic Regression, this tool successfully classifies failure risks ahead of time.
          </TypographyP>
          <TypographyH3 className="my-4 mt-8">The Model</TypographyH3>
          <ul className="list-disc ml-6">
            <li className="font-mono mb-2">
              Leveraged Logistic Regression specifically tuned to flag high-risk devices, enabling proactive maintenance.
            </li>
            <li className="font-mono mb-2">
              Reached ~90% prediction accuracy, demonstrating robustness to variance and noisy sensor data.
            </li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "news-summarizer",
    category: "AI & NLP",
    summary: "Condense long news articles into shorter summaries.",
    title: "News Article Summarizer",
    src: "/assets/projects-screenshots/news-summarizer.png",
    github: "https://github.com/tharun-7733/News-Article-Summarizer",
    live: "https://tharun-7733.github.io/News-Article-Summarizer/",
    skills: ["Streamlit", "Python", "Flask", "Hugging Face"],
    get content(): JSX.Element {
      return (
        <div>
          <TypographyP className="font-mono ">
            A seamless web-based system answering the problem of information overload. It converts long-form news articles from a URL input into concise, readable summaries utilizing Transformer architectures.
          </TypographyP>
          <p className="font-mono mb-2 mt-4">
            Processed complex raw text data through NLP pipelines encompassing sentence segmentation, normalization, and semantic filtering.
          </p>
          <TypographyH3 className="my-4 mt-8">BART Transformer</TypographyH3>
          <p className="font-mono mb-2">
            Integrated state-of-the-art BART-based Transformer models from Hugging Face. These large language models generate <strong>abstractive</strong> summaries, meaning they preserve context and intent rather than just blindly copying source sentences.
          </p>
        </div>
      );
    },
  },
  {
    id: "sentiment-analysis",
    category: "AI & NLP",
    summary: "Classify the sentiment of social media posts.",
    title: "Social Media Sentiment Analysis",
    src: "/assets/projects-screenshots/sentiment-analysis.png",
    github: "https://github.com/tharun-7733/Sentiment_Analysis-of-Social-media",
    live: "https://sentimentanalysis-of-social-app.streamlit.app/",
    skills: ["Streamlit", "Python", "Scikit-Learn", "NLTK", "Jupyter"],
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Ever wondered what the Internet really thinks? This machine learning-driven application analyzes raw text (like tweets) and classifies sentiment as positive, negative, or neutral in real-time.
          </TypographyP>
          
          <TypographyH3 className="my-4 mt-8">NLP Preprocessing</TypographyH3>
          <p className="font-mono mb-2">
            Features complete linguistic extraction Pipelines including Tokenization, Stop-word elimination, TF-IDF weighting, and vectorization to extract true meaning.
          </p>
          <ul className="list-disc ml-6 mt-4">
            <li className="font-mono mb-2">
              Powered by traditional yet highly-optimized Logistic Regression models.
            </li>
            <li className="font-mono mb-2">
              Provides robust differentiation for emotional polarity within messy, shorthand social media data.
            </li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "kudosdev",
    category: "Full Stack",
    summary: "Developers showcase projects, publish articles and track engagement.",
    title: "KudosDev",
    src: "/assets/projects-screenshots/kudosdev.png",
    skills: ["React", "Tailwind CSS", "FastAPI", "Python", "Node.js", "Express.js", "Firebase", "JWT"],
    github: "https://github.com/tharun-7733/KudosDev",
    live: "https://kudos-dev-eight.vercel.app/",
    get content() {
      return (
        <div className="space-y-6 text-zinc-300">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900/50 via-purple-900/40 to-slate-900/50 p-8 border border-white/10 shadow-2xl backdrop-blur-md">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent pointer-events-none" />
            <TypographyP className="font-mono text-xl text-center text-blue-400 font-semibold tracking-wide">
              Full-Stack Developer Portfolio & Community Hub 🚀
            </TypographyP>
            <p className="mt-4 font-sans text-center text-sm md:text-base text-zinc-400 max-w-2xl mx-auto">
              A premium, production-grade ecosystem that empowers developers to showcase their work, publish technical blogs, and monitor engagement analytics from a unified dashboard.
            </p>
          </div>


          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-blue-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              About the Project
            </TypographyH3>
            <p className="font-sans text-sm md:text-base leading-relaxed">
              KudosDev was engineered to solve the fragmented developer experience by merging profile portfolios, writing platforms, and telemetry-based engagement analytics. It serves as a recruiter-friendly portal showcasing projects and posts with seamless real-time tracking.
            </p>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-blue-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              Key Features
            </TypographyH3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-blue-300 font-bold mb-2">⚡ Developer Portfolios</h5>
                <p className="text-xs text-zinc-400">Dynamic, custom portfolio creation where users showcase projects with rich-text descriptions and media.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-blue-300 font-bold mb-2">✍️ Technical Blogging</h5>
                <p className="text-xs text-zinc-400">Built-in blogging engine allowing markdown syntax, syntax-highlighted code blocks, and tag filtering.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-blue-300 font-bold mb-2">📊 Engagement Analytics</h5>
                <p className="text-xs text-zinc-400">A custom-built analytics microservice tracking profile views, unique visitors, read-time metrics, and reaction trends.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-blue-300 font-bold mb-2">🔒 Secure Authentication</h5>
                <p className="text-xs text-zinc-400">Custom user management secured with HTTP-Only JWT tokens and bcrypt encryption for passwords.</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-blue-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              System Architecture & Microservices
            </TypographyH3>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6 font-mono text-xs md:text-sm">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="font-bold text-zinc-200">Frontend App (React + Tailwind CSS):</span>
                  <span className="text-zinc-400">Renders client-side UI and processes requests via Axios.</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="font-bold text-zinc-200">Core API Service (FastAPI + Python):</span>
                  <span className="text-zinc-400">Handles business logic, content management, and user profiles.</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="font-bold text-zinc-200">Analytics Service (Node.js + Express):</span>
                  <span className="text-zinc-400">Decoupled engine for capturing page counts, telemetry, and time tracking.</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-orange-500" />
                  <span className="font-bold text-zinc-200">Data & Storage Layer (Firebase Firestore):</span>
                  <span className="text-zinc-400">NoSQL cloud database storing posts, users, analytics, and metadata.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-blue-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              Challenges & Learnings
            </TypographyH3>
            <ul className="list-disc ml-6 space-y-3 font-sans text-sm md:text-base text-zinc-300">
              <li>
                <strong>Microservice Synchronization:</strong> Coordinating CORS, authorization, and analytics tracking between the FastAPI backend and Express analytics server was solved using secure cookie sharing and signed JWT assertions.
              </li>
              <li>
                <strong>Real-Time Telemetry Performance:</strong> Tracking reader engagement without degrading performance was achieved by debouncing telemetry updates and buffering writes to Firestore.
              </li>
            </ul>
          </div>
        </div>
      );
    },
  },
  {
    id: "crop-recommendation",
    category: "ML & Data",
    summary: "Suggest crops based on soil nutrients and local weather.",
    title: "Crop Recommendation System",
    src: "/assets/projects-screenshots/crop_recommendation.png",
    skills: ["TypeScript", "HTML5", "CSS3", "Python", "Scikit-Learn"],
    github: "https://github.com/tharun-7733/Crop_recommendation",
    get content() {
      return (
        <div className="space-y-6 text-zinc-300">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900/50 via-slate-900/40 to-slate-900/50 p-8 border border-white/10 shadow-2xl backdrop-blur-md">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
            <TypographyP className="font-mono text-xl text-center text-emerald-400 font-semibold tracking-wide">
              AI-Powered Smart Agriculture Solution 🌾
            </TypographyP>
            <p className="mt-4 font-sans text-center text-sm md:text-base text-zinc-400 max-w-2xl mx-auto">
              An artificial intelligence recommendation system predicting optimal crops for cultivation using soil chemical compositions, weather metrics, and environmental parameters.
            </p>
          </div>


          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-emerald-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              About the Project
            </TypographyH3>
            <p className="font-sans text-sm md:text-base leading-relaxed">
              Designed to optimize agricultural yields and support sustainable farming practices. By feeding soil chemistry (Nitrogen, Phosphorous, Potassium values) and atmospheric criteria (humidity, rainfall, temperature, pH) into machine learning classifiers, farmers receive data-driven crop suggestions that align with environmental conditions.
            </p>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-emerald-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              Key Features
            </TypographyH3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-emerald-300 font-bold mb-2">🚜 Multi-Parameter Predictor</h5>
                <p className="text-xs text-zinc-400">Classifies crop suitability using 7 parameters: soil N-P-K, temperature, humidity, pH, and rainfall.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-emerald-300 font-bold mb-2">📊 Model Pipeline</h5>
                <p className="text-xs text-zinc-400">Features robust data preprocessing, feature engineering, and model evaluation modules using Scikit-learn.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-emerald-300 font-bold mb-2">🧪 Soil Nutrient Analysis</h5>
                <p className="text-xs text-zinc-400">Provides localized soil chemistry feedback, helping users decide on fertilizer allocations based on predicted deficiencies.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-emerald-300 font-bold mb-2">📈 High Accuracy Recommendations</h5>
                <p className="text-xs text-zinc-400">Employs traditional classifiers optimized via cross-validation to guarantee reliable predictions for smart agriculture.</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-emerald-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              Screenshots
            </TypographyH3>
            <div className="mt-4 border border-zinc-800 rounded-xl overflow-hidden bg-black/40 p-4">
              <SlideShow images={[this.src!]} />
            </div>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-emerald-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              What I Learned
            </TypographyH3>
            <ul className="list-disc ml-6 space-y-3 font-sans text-sm md:text-base text-zinc-300">
              <li>
                <strong>End-to-End ML Workflows:</strong> Gained extensive practice in structuring Python datasets, handling outliers, and building clean evaluation pipelines.
              </li>
              <li>
                <strong>Precision Agriculture Concepts:</strong> Understood the critical biological dependencies crops have on localized atmospheric and soil compositions.
              </li>
              <li>
                <strong>Supervised Classification:</strong> Applied multi-class classification algorithms, fine-tuning accuracy matrices using K-Fold validation.
              </li>
            </ul>
          </div>
        </div>
      );
    },
  },
  {
    id: "iprep",
    category: "Full Stack",
    summary: "Practice mock interviews and review performance.",
    title: "I_Prep",
    src: "/assets/projects-screenshots/iprep.png",
    skills: ["React", "Tailwind CSS", "Node.js", "Express.js"],
    github: "https://github.com/tharun-7733/I_Prep",
    get content() {
      return (
        <div className="space-y-6 text-zinc-300">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900/50 via-slate-900/40 to-slate-900/50 p-8 border border-white/10 shadow-2xl backdrop-blur-md">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
            <TypographyP className="font-mono text-xl text-center text-indigo-400 font-semibold tracking-wide">
              AI-Powered Interview Preparation Platform 🧠
            </TypographyP>
            <p className="mt-4 font-sans text-center text-sm md:text-base text-zinc-400 max-w-2xl mx-auto">
              iPrep is a modern interview preparation platform built to help students and developers improve problem-solving, coding, and technical interview skills through an interactive and scalable learning environment.
            </p>
          </div>


          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-indigo-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              About the Project
            </TypographyH3>
            <p className="font-sans text-sm md:text-base leading-relaxed">
              Designed specifically for candidates gearing up for technical hiring rounds, iPrep simplifies the study workflow. It focuses on structured preparation pathways, real-time AI-powered assessment mechanics, and customizable feedback systems that accelerate readiness.
            </p>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-indigo-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              Key Features
            </TypographyH3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-indigo-300 font-bold mb-2">📝 Problem Workflows</h5>
                <p className="text-xs text-zinc-400">Structured modules covering core algorithms, system design, and coding challenges with real-time feedback loops.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-indigo-300 font-bold mb-2">⚡ Interactive Practice</h5>
                <p className="text-xs text-zinc-400">Rich code-editor panel and chat interface enabling deep-dive study sessions with AI grading.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-indigo-300 font-bold mb-2">📊 Progress Analytics</h5>
                <p className="text-xs text-zinc-400">Track solved problems, correctness percentages, conceptual strengths, and mock interview grades.</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all">
                <h5 className="text-indigo-300 font-bold mb-2">⚙️ Maintainable Design</h5>
                <p className="text-xs text-zinc-400">Built using clean, reusable component hierarchies that ensure fast render times and simple extension.</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-indigo-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              Screenshots
            </TypographyH3>
            <div className="mt-4 border border-zinc-800 rounded-xl overflow-hidden bg-black/40 p-4">
              <SlideShow images={[this.src!]} />
            </div>
          </div>

          <div className="mt-8">
            <TypographyH3 className="text-xl md:text-2xl text-indigo-400 border-b border-zinc-800 pb-2 mb-4 font-semibold">
              What I Learned
            </TypographyH3>
            <ul className="list-disc ml-6 space-y-3 font-sans text-sm md:text-base text-zinc-300">
              <li>
                <strong>Scalable Architectures:</strong> Mastered decoupling the high-performance client state from the analytical Express.js API services for better response latency.
              </li>
              <li>
                <strong>Developer UX Design:</strong> Learned how to craft user-centric dashboards that optimize focus during highly intensive practice regimes.
              </li>
              <li>
                <strong>State & API Management:</strong> Handled complex user submission structures and response scoring synchronization with clean state tracking.
              </li>
            </ul>
          </div>
        </div>
      );
    },
  },
];

export default projects;
