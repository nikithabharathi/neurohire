import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, Building2, Mail, Lock, ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import ParticleBackground from "@/components/ParticleBackground";

const PUBLIC_DOMAINS = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "aol.com", "icloud.com", "mail.com", "protonmail.com", "zoho.com", "yandex.com"];

const Login = () => {
  const navigate = useNavigate();
  const [studentEmail, setStudentEmail] = useState("");
  const [studentPass, setStudentPass] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [companyPass, setCompanyPass] = useState("");
  const [studentError, setStudentError] = useState("");
  const [companyError, setCompanyError] = useState("");

  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setStudentError("");
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(studentEmail)) {
      setStudentError("Only @gmail.com emails are allowed");
      return;
    }
    if (studentPass.length < 4) {
      setStudentError("Password is too short");
      return;
    }
    navigate("/dashboard/student");
  };

  const handleCompanyLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setCompanyError("");
    const domain = companyEmail.split("@")[1]?.toLowerCase();
    if (!domain || PUBLIC_DOMAINS.includes(domain)) {
      setCompanyError("Use a company domain email (not gmail, yahoo, etc.)");
      return;
    }
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(companyEmail)) {
      setCompanyError("Invalid email format");
      return;
    }
    if (companyPass.length < 4) {
      setCompanyError("Password is too short");
      return;
    }
    navigate("/dashboard/company");
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" as const },
    }),
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 flex flex-col items-center pt-12 pb-20 px-4">
        {/* Header */}
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Logo size="md" />
          <h1 className="font-display text-2xl font-bold neon-text">InternX</h1>
        </motion.div>

        {/* Login Cards */}
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
          {/* Student Login */}
          <motion.div
            className="flex-1 glass rounded-xl p-8 neon-border"
            custom={0}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-neon" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground">Student Login</h2>
                <p className="text-sm text-muted-foreground">@gmail.com only</p>
              </div>
            </div>
            <form onSubmit={handleStudentLogin} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="name@gmail.com"
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all font-body"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="password"
                  placeholder="Password"
                  value={studentPass}
                  onChange={(e) => setStudentPass(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all font-body"
                />
              </div>
              {studentError && (
                <motion.p
                  className="text-destructive text-sm font-body"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {studentError}
                </motion.p>
              )}
              <button
                type="submit"
                className="w-full neon-button rounded-lg py-2.5 font-display text-sm tracking-wider flex items-center justify-center gap-2"
              >
                Login as Student <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

          {/* Company Login */}
          <motion.div
            className="flex-1 glass rounded-xl p-8 neon-border"
            custom={1}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-neon" />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground">Company Login</h2>
                <p className="text-sm text-muted-foreground">Company domain only</p>
              </div>
            </div>
            <form onSubmit={handleCompanyLogin} className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={companyEmail}
                  onChange={(e) => setCompanyEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all font-body"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <input
                  type="password"
                  placeholder="Password"
                  value={companyPass}
                  onChange={(e) => setCompanyPass(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all font-body"
                />
              </div>
              {companyError && (
                <motion.p
                  className="text-destructive text-sm font-body"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {companyError}
                </motion.p>
              )}
              <button
                type="submit"
                className="w-full neon-button rounded-lg py-2.5 font-display text-sm tracking-wider flex items-center justify-center gap-2"
              >
                Login as Company <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
