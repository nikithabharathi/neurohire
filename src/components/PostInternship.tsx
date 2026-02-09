import { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Send } from "lucide-react";

const PostInternship = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ role: "", skills: "", duration: "", location: "", stipend: "" });

  const update = (key: string, val: string) => setForm((p) => ({ ...p, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(form).every((v) => v.trim())) setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8 space-y-4">
        <div className="w-16 h-16 rounded-full bg-neon/10 mx-auto flex items-center justify-center">
          <PlusCircle className="w-8 h-8 text-neon" />
        </div>
        <h2 className="font-display text-xl font-bold text-foreground">Internship Posted!</h2>
        <p className="text-muted-foreground font-body text-sm">Your internship listing is now live.</p>
        <button onClick={() => { setSubmitted(false); setForm({ role: "", skills: "", duration: "", location: "", stipend: "" }); }} className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider">
          Post Another
        </button>
      </motion.div>
    );
  }

  const fields = [
    { key: "role", label: "Role / Title", placeholder: "e.g. Frontend Developer Intern" },
    { key: "skills", label: "Required Skills", placeholder: "e.g. React, TypeScript, Git" },
    { key: "duration", label: "Duration", placeholder: "e.g. 3 months" },
    { key: "location", label: "Location", placeholder: "e.g. Remote / Mumbai" },
    { key: "stipend", label: "Stipend / Salary", placeholder: "e.g. ₹15,000/month" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-3">
        <PlusCircle className="w-5 h-5 text-neon" />
        <h2 className="font-display text-lg font-semibold text-foreground">Post Internship / Job</h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="text-sm text-muted-foreground font-body mb-1 block">{f.label}</label>
            <input
              value={form[f.key as keyof typeof form]}
              onChange={(e) => update(f.key, e.target.value)}
              placeholder={f.placeholder}
              className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon transition-all font-body text-sm"
            />
          </div>
        ))}
        <button type="submit" className="neon-button rounded-lg px-6 py-2.5 font-display text-xs tracking-wider flex items-center gap-2">
          <Send className="w-4 h-4" /> Post Internship
        </button>
      </form>
    </motion.div>
  );
};

export default PostInternship;
