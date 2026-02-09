import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Shield, Brain, MessageSquare, GraduationCap, FileText, PlusCircle,
  Home, LogOut, Calendar, CheckSquare, Sun, Moon, ChevronRight, User,
  Briefcase, MapPin, Building2
} from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import InternshipCard from "@/components/InternshipCard";
import ScamDetector from "@/components/ScamDetector";
import ReadinessAnalyzer from "@/components/ReadinessAnalyzer";
import MockTest from "@/components/MockTest";
import ResumeBuilder from "@/components/ResumeBuilder";
import InterviewGenerator from "@/components/InterviewGenerator";
import PostInternship from "@/components/PostInternship";
import Logo from "@/components/Logo";

type View = "home" | "scam" | "readiness" | "interview" | "mock" | "resume" | "post";

const INTERNSHIPS = [
  { title: "Frontend Developer Intern", company: "TechNova", location: "Remote", duration: "3 months", stipend: "15,000" },
  { title: "ML Engineer Intern", company: "DataSphere AI", location: "Bangalore", duration: "6 months", stipend: "25,000" },
  { title: "Backend Developer Intern", company: "CloudStack", location: "Mumbai", duration: "4 months", stipend: "20,000" },
  { title: "UI/UX Design Intern", company: "PixelCraft", location: "Hyderabad", duration: "3 months", stipend: "12,000" },
  { title: "DevOps Intern", company: "InfraEdge", location: "Remote", duration: "6 months", stipend: "22,000" },
  { title: "Data Analyst Intern", company: "InsightPro", location: "Delhi", duration: "3 months", stipend: "18,000" },
];

const TODOS = [
  { text: "Update resume", done: true },
  { text: "Apply to 5 internships", done: false },
  { text: "Practice DSA problems", done: false },
  { text: "Prepare for mock interview", done: false },
];

const Dashboard = ({ role }: { role: "student" | "company" }) => {
  const navigate = useNavigate();
  const [view, setView] = useState<View>("home");
  const [darkMode, setDarkMode] = useState(true);
  const [appliedInternships, setAppliedInternships] = useState<string[]>([]);
  const [todos, setTodos] = useState(TODOS);

  const toggleDark = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  // Set dark mode on mount
  useState(() => {
    document.documentElement.classList.add("dark");
  });

  const navItems = [
    { id: "scam" as View, label: "Scam Detection", icon: Shield },
    { id: "readiness" as View, label: "Readiness Analyzer", icon: Brain },
    { id: "interview" as View, label: "Interview Questions", icon: MessageSquare },
    { id: "mock" as View, label: "Mock Test", icon: GraduationCap },
    { id: "resume" as View, label: "Resume Builder", icon: FileText },
  ];

  if (role === "company") {
    navItems.push({ id: "post" as View, label: "Post Internship", icon: PlusCircle });
  }

  const handleApply = (title: string) => {
    if (!appliedInternships.includes(title)) {
      setAppliedInternships((p) => [...p, title]);
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <ParticleBackground />
      <div className="relative z-10 flex h-screen overflow-hidden">
        {/* Left Sidebar */}
        <motion.aside
          className="w-64 border-r border-border bg-card/80 backdrop-blur-xl flex flex-col shrink-0"
          initial={{ x: -64, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {/* Profile */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-3 mb-4">
              <Logo size="sm" />
              <span className="font-display text-sm font-bold neon-text">InternX</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-neon" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground font-body">
                  {role === "student" ? "Alex Student" : "TechCorp HR"}
                </p>
                <p className="text-xs text-muted-foreground font-body capitalize">{role}</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <button
              onClick={() => setView("home")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body transition-all ${
                view === "home" ? "bg-neon/10 text-neon" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
            >
              <Home className="w-4 h-4" />
              Dashboard
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body transition-all ${
                  view === item.id ? "bg-neon/10 text-neon" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Bottom */}
          <div className="p-4 border-t border-border space-y-2">
            <button onClick={toggleDark} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all font-body">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
            <button
              onClick={() => navigate("/login")}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-all font-body"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Nav */}
          <motion.header
            className="h-16 border-b border-border bg-card/80 backdrop-blur-xl flex items-center px-6 shrink-0"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-3 h-3" />
              <span className="text-foreground capitalize">{view === "home" ? "Dashboard" : navItems.find(n => n.id === view)?.label || view}</span>
            </div>
          </motion.header>

          <div className="flex-1 flex overflow-hidden">
            {/* Center Content */}
            <main className="flex-1 overflow-y-auto p-6">
              <AnimatePresence mode="wait">
                {view === "home" && (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    <div>
                      <h1 className="font-display text-2xl font-bold text-foreground mb-1">
                        Welcome back, {role === "student" ? "Alex" : "TechCorp"}!
                      </h1>
                      <p className="text-muted-foreground font-body text-sm">
                        {role === "student" ? "Explore internship opportunities" : "Manage your internship postings"}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { label: "Available Internships", value: INTERNSHIPS.length, icon: Briefcase },
                        { label: "Applications Sent", value: appliedInternships.length, icon: FileText },
                        { label: "Skill Match", value: "72%", icon: Brain },
                      ].map((stat, i) => (
                        <motion.div
                          key={stat.label}
                          className="glass neon-border rounded-xl p-5"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <stat.icon className="w-4 h-4 text-neon" />
                            <span className="text-xs text-muted-foreground font-body">{stat.label}</span>
                          </div>
                          <p className="text-2xl font-display font-bold neon-text">{stat.value}</p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Internship Cards */}
                    <div>
                      <h2 className="font-display text-lg font-semibold text-foreground mb-4">Trending Internships</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {INTERNSHIPS.map((intern) => (
                          <InternshipCard
                            key={intern.title}
                            {...intern}
                            onApply={() => handleApply(intern.title)}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Applied Internships */}
                    {appliedInternships.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <h2 className="font-display text-lg font-semibold text-foreground mb-4">Applied Internships</h2>
                        <div className="space-y-2">
                          {appliedInternships.map((title) => {
                            const intern = INTERNSHIPS.find((i) => i.title === title);
                            return (
                              <div key={title} className="glass neon-border rounded-lg p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <Building2 className="w-4 h-4 text-neon" />
                                  <div>
                                    <p className="text-sm font-body font-medium text-foreground">{title}</p>
                                    <p className="text-xs text-muted-foreground font-body">{intern?.company}</p>
                                  </div>
                                </div>
                                <span className="text-xs neon-text font-display px-3 py-1 rounded-full bg-neon/10">Applied</span>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {view === "scam" && <motion.div key="scam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full"><ScamDetector /></motion.div>}
                {view === "readiness" && <motion.div key="readiness" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><ReadinessAnalyzer /></motion.div>}
                {view === "interview" && <motion.div key="interview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><InterviewGenerator /></motion.div>}
                {view === "mock" && <motion.div key="mock" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><MockTest /></motion.div>}
                {view === "resume" && <motion.div key="resume" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><ResumeBuilder /></motion.div>}
                {view === "post" && role === "company" && <motion.div key="post" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><PostInternship /></motion.div>}
              </AnimatePresence>
            </main>

            {/* Right Sidebar */}
            <motion.aside
              className="w-72 border-l border-border bg-card/80 backdrop-blur-xl p-6 overflow-y-auto shrink-0 hidden lg:block"
              initial={{ x: 72, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {/* To-Do */}
              <div className="mb-8">
                <h3 className="font-display text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-neon" /> To-Do List
                </h3>
                <div className="space-y-2">
                  {todos.map((todo, i) => (
                    <label
                      key={i}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-all cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={todo.done}
                        onChange={() => {
                          const newTodos = [...todos];
                          newTodos[i] = { ...newTodos[i], done: !newTodos[i].done };
                          setTodos(newTodos);
                        }}
                        className="w-4 h-4 rounded accent-neon"
                      />
                      <span className={`text-sm font-body ${todo.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {todo.text}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Calendar */}
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-neon" /> Upcoming
                </h3>
                <div className="space-y-3">
                  {[
                    { date: "Feb 12", event: "TechNova Interview" },
                    { date: "Feb 15", event: "Mock Test - DSA" },
                    { date: "Feb 18", event: "Resume Review" },
                    { date: "Feb 22", event: "DataSphere Assessment" },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="text-center shrink-0">
                        <span className="text-xs neon-text font-display block">{item.date.split(" ")[0]}</span>
                        <span className="text-lg font-display font-bold text-foreground">{item.date.split(" ")[1]}</span>
                      </div>
                      <div className="border-l border-neon/30 pl-3">
                        <p className="text-sm font-body text-foreground">{item.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
