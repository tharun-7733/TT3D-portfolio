import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

// Icons 
import {
  SiPython,
  SiScikitlearn,
  SiFlask,
  SiReact,
  SiNextdotjs,
  SiJupyter,
  SiAnaconda,
  SiTailwindcss,
  SiFastapi,
  SiNodedotjs,
  SiExpress,
  SiFirebase,
  SiMongodb,
  SiSocketdotio,
  SiJsonwebtokens,
  SiTypescript,
  SiHtml5,
  SiCss3,
} from "react-icons/si";

const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  scikit: {
    title: "Scikit-Learn",
    bg: "black",
    fg: "white",
    icon: <SiScikitlearn />,
  },
  flask: {
    title: "Flask",
    bg: "black",
    fg: "white",
    icon: <SiFlask />,
  },
  gradio: {
    title: "Gradio",
    bg: "black",
    fg: "white",
    icon: <SiPython />, // generic python for gradio/streamlit
  },
  streamlit: {
    title: "Streamlit",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  jupyter: {
    title: "Jupyter",
    bg: "black",
    fg: "white",
    icon: <SiJupyter />,
  },
  nltk: {
    title: "NLTK",
    bg: "black",
    fg: "white",
    icon: <SiAnaconda />, // placeholder
  },
  huggingface: {
    title: "Hugging Face",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <SiReact />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  fastapi: {
    title: "FastAPI",
    bg: "black",
    fg: "white",
    icon: <SiFastapi />,
  },
  nodejs: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <SiNodedotjs />,
  },
  express: {
    title: "Express.js",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  firebase: {
    title: "Firebase",
    bg: "black",
    fg: "white",
    icon: <SiFirebase />,
  },
  mongodb: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  socketio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  jwt: {
    title: "JWT",
    bg: "black",
    fg: "white",
    icon: <SiJsonwebtokens />,
  },
  nextjs: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <SiNextdotjs />,
  },
  typescript: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  html: {
    title: "HTML5",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  css: {
    title: "CSS3",
    bg: "black",
    fg: "white",
    icon: <SiCss3 />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "medical-failure",
    category: "Machine Learning",
    title: "Predicting Medical Equipment Failure",
    src: "/assets/projects-screenshots/medical-failure.png",
    screenshots: [
      "/assets/projects-screenshots/medical-failure.png",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.gradio],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.scikit,
        PROJECT_SKILLS.jupyter,
      ],
    },
    github: "https://github.com/tharun-7733",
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
          <ProjectsLinks repo={this.github} />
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
    category: "Generative AI",
    title: "News Article Summarizer",
    src: "/assets/projects-screenshots/news-summarizer.png",
    screenshots: [
      "/assets/projects-screenshots/news-summarizer.png",
    ],
    github: "https://github.com/tharun-7733/News-Article-Summarizer",
    live: "https://tharun-7733.github.io/News-Article-Summarizer/",
    skills: {
      frontend: [
        PROJECT_SKILLS.streamlit,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.flask,
        PROJECT_SKILLS.huggingface,
      ],
    },
    get content(): JSX.Element {
      return (
        <div>
          <TypographyP className="font-mono ">
            A seamless web-based system answering the problem of information overload. It converts long-form news articles from a URL input into concise, readable summaries utilizing Transformer architectures.
          </TypographyP>
          <ProjectsLinks repo={this.github} />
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
    category: "Natural Language Processing",
    title: "Social Media Sentiment Analysis",
    src: "/assets/projects-screenshots/sentiment-analysis.png",
    screenshots: [
      "/assets/projects-screenshots/sentiment-analysis.png",
    ],
    github: "https://github.com/tharun-7733/Sentiment_Analysis-of-Social-media",
    live: "https://sentimentanalysis-of-social-app.streamlit.app/",
    skills: {
      frontend: [
        PROJECT_SKILLS.streamlit,
      ],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.scikit, PROJECT_SKILLS.nltk, PROJECT_SKILLS.jupyter],
    },
    get content() {
      return (
        <div>
          <TypographyP className="font-mono ">
            Ever wondered what the Internet really thinks? This machine learning-driven application analyzes raw text (like tweets) and classifies sentiment as positive, negative, or neutral in real-time.
          </TypographyP>
          <ProjectsLinks repo={this.github} />
          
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
    category: "Full-Stack Web & Community",
    title: "KudosDev",
    src: "/assets/projects-screenshots/kudosdev.png",
    screenshots: [
      "/assets/projects-screenshots/kudosdev.png",
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.nodejs,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.firebase,
        PROJECT_SKILLS.jwt,
      ],
    },
    github: "https://github.com/the-pt-company/KudosDev",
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

          <ProjectsLinks repo={this.github} />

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
    category: "Machine Learning",
    title: "Crop Recommendation System",
    src: "/assets/projects-screenshots/crop_recommendation.png",
    screenshots: [
      "/assets/projects-screenshots/crop_recommendation.png",
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.typescript,
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
      ],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.scikit,
      ],
    },
    github: "https://github.com/tharun-7733/Crop-Recommendation-System",
    live: "https://github.com/tharun-7733/Crop-Recommendation-System",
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

          <ProjectsLinks repo={this.github} />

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
              <SlideShow images={this.screenshots} />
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
    category: "Full-Stack Web & AI",
    title: "I_Prep",
    src: "/assets/projects-screenshots/iprep.png",
    screenshots: [
      "/assets/projects-screenshots/iprep.png",
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.nodejs,
        PROJECT_SKILLS.express,
      ],
    },
    github: "https://github.com/tharun-7733/I_Prep",
    live: "https://github.com/tharun-7733/I_Prep",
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

          <ProjectsLinks repo={this.github} />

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
              <SlideShow images={this.screenshots} />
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
