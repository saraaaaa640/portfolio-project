import { useEffect, useRef, useState } from "react";
import { getProjects } from "../services/projectService";
import ProjectCard from "../components/ProjectCard";
import { Link } from "react-router-dom";
//import { ArrowRight } from "lucide-react";


const NAV_LINKS = ["Projects", "Skills", "Contact"];

const PROJECTS = [
  {
    id: 1,
    title: "E-Commerce Platform",
    desc: "End-to-end shopping experience with real-time inventory, Stripe payments, and an admin dashboard.",
    tags: ["React", "Node.js", "MongoDB"],
    emoji: "🛍️",
    accent: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
    coverImage: "https://picsum.photos/500/300",
  },
  {
    id: 2,
    title: "AI Analytics Dashboard",
    desc: "ML-powered insights platform with live data pipelines and interactive D3 visualizations.",
    tags: ["Python", "FastAPI", "D3.js"],
    emoji: "📊",
    accent: "#059669",
    bg: "#ecfdf5",
    border: "#a7f3d0",
    coverImage: "https://picsum.photos/500/300",
  },
  {
    id: 3,
    title: "Social Collaboration App",
    desc: "Real-time messaging and file sharing platform built for remote-first teams.",
    tags: ["Next.js", "GraphQL", "PostgreSQL"],
    emoji: "💬",
    accent: "#7c3aed",
    bg: "#f5f3ff",
    border: "#ddd6fe",
    coverImage: "https://picsum.photos/500/300",
  },
];

const SKILLS = [
  { name: "React / Next.js", level: 92, color: "#2563eb" },
  { name: "Node.js / Express", level: 85, color: "#059669" },
  { name: "TypeScript", level: 88, color: "#7c3aed" },
  { name: "Python / FastAPI", level: 78, color: "#d97706" },
  { name: "PostgreSQL / MongoDB", level: 80, color: "#db2777" },
  { name: "Docker / CI/CD", level: 70, color: "#0891b2" },
];

function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function HomePage() {
  const [projects, setProjects] = useState([]);

  const [menuOpen, setMenuOpen] = useState(false);
  
  const [roleIdx, setRoleIdx] = useState(0);
  const [skillsRef, skillsInView] = useInView();
  const [projRef, projInView] = useInView(0.05);
  const [aboutRef, aboutInView] = useInView(0.1);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getProjects();
      setProjects(data);
    };
    fetchData();
  }, []);

  const roles = ["Full-Stack Developer", "Cybersecurity Learner"];
  const [typed, setTyped] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);

   const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (


    <div className="animate-fade-in">


      {/* ── Hero ── */}
      <section id="hero" className="min-h-screen flex items-center px-6 md:px-10 pt-20">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-green-700 font-medium">Open to opportunities</span>
            </div>

            <h1 className="display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-4 text-gray-900">
              Hi, I'm
              <br />
              <span className="italic text-blue-600">Alex Chen.</span>
            </h1>

            <div className="flex items-center gap-2 mb-6 h-9">
              <span className="text-lg text-gray-400">I'm a</span>
              <span className="text-lg font-medium text-gray-900">
                {typed}<span className="animate-pulse text-blue-500">|</span>
              </span>
            </div>

            <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-md">
              I design and build scalable web applications — thoughtful across the full stack, from schema design to pixel-perfect UI.
            </p>

            <div className="flex flex-wrap gap-3">
              <button onClick={() => scrollTo("projects")}
                className="px-7 py-3.5 bg-gray-900 hover:bg-gray-700 text-white rounded-xl text-sm font-medium transition-colors flex items-center gap-2 group">
                See my work
                <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </button>
              <a href="/resume.pdf"
                className="px-7 py-3.5 border border-gray-200 hover:border-gray-400 text-gray-600 hover:text-gray-900 rounded-xl text-sm font-medium transition-colors">
                Download CV
              </a>
            </div>
          </div>

          {/* Avatar / decorative block */}
          <div className="hidden md:flex justify-center items-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center border border-blue-100">
                <span className="display text-[120px] leading-none select-none">👨‍💻</span>
              </div>
              <div className="absolute -bottom-5 -left-8 bg-white border border-gray-100 shadow-md rounded-2xl px-4 py-3 flex items-center gap-3">
                <span className="text-2xl">🚀</span>
                <div>
                  <p className="text-xs text-gray-400">Projects shipped</p>
                  <p className="font-semibold text-gray-900 text-sm">30+</p>
                </div>
              </div>
              <div className="absolute -top-5 -right-8 bg-white border border-gray-100 shadow-md rounded-2xl px-4 py-3 flex items-center gap-3">
                <span className="text-2xl">⭐</span>
                <div>
                  <p className="text-xs text-gray-400">Years experience</p>
                  <p className="font-semibold text-gray-900 text-sm">4+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Projects ── */}
      <section className="section bg-gray-50">
        <div className="container-lg">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-title text-3xl">Featured Work</h2>
              <p className="section-sub text-base">A selection of recent projects</p>
            </div>
          {/* <Link to="/projects" className="btn-ghost text-brand-600 hover:text-brand-700">
              All projects <ArrowRight size={16} />
            </Link>*/}
            <a href="#" className="hidden md:flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-900 transition-colors">
              All projects <span>→</span>
            </a>
          </div>

          <div ref={projRef} className="grid md:grid-cols-3 gap-6">
            {PROJECTS.map((p, i) => (
              <div key={p.id} className="card-hover group overflow-hidden block border border-gray-100 rounded-2xl bg-white cursor-pointer">
                <div className="aspect-video overflow-hidden">
                  <img 
                  src={p.coverImage} 
                  alt={p.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                </div>

                <div className="p-5">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {p.tags.slice(0,3).map((tag) => (
                      <span key={tag} className="badge-gray">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      

      
      {/* ── CTA ── */}
      <section className="section bg-brand-600">
        <div className="container-md text-center text-white">
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to work together?
          </h2>
          <p className="text-brand-100 text-lg mb-8">
            I'm always open to discussing new projects and opportunities.
          </p>
          
        </div>
      </section>

    </div>

  );
}

export default HomePage;