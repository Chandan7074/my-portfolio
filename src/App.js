import React from 'react';
import { motion } from 'framer-motion';

function App() {
  const portfolioData = {
    name: "Chandan Kumar A G",
    role: "Product Developer Associate",
    company: "Wolken Software",
    companyUrl: "https://www.wolkensoftware.com/",
    about: "I am a results-driven Product Developer Associate at Wolken Software, focused on building clean, scalable, and functional web applications using JavaScript and SQL.",
    skills: ["JavaScript", "SQL", "Java", "Git", "React", "Node.js"],
    linkedIn: "https://linkedin.com/in/chandan-kumar-a-g-059439274",
    github: "https://github.com/chandan7074" 
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 scroll-smooth font-sans">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-sm p-5 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold text-blue-600 tracking-tight">CK.</h1>
        <div className="space-x-6 font-medium text-sm md:text-base">
          <a href="#about" className="hover:text-blue-600 transition">About</a>
          <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
          <a href={portfolioData.linkedIn} target="_blank" rel="noreferrer" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition shadow-md">Connect</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-24 px-6 text-center bg-white border-b border-slate-100">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Profile Image - Looks for 'profile-pic.jpg' in your PUBLIC folder */}
          <div className="w-40 h-40 bg-blue-100 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-xl flex items-center justify-center">
             <img 
                src="/profile-pic.jpg" 
                alt={portfolioData.name} 
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = `https://api.dicebear.com/7.x/initials/svg?seed=${portfolioData.name}` }}
             />
          </div>
          
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-slate-900 tracking-tight">
            {portfolioData.name}
          </h2>
          <p className="text-2xl text-blue-600 font-semibold mb-2">{portfolioData.role}</p>
          
          <p className="text-lg text-slate-500 italic">
            Currently @ <a 
              href={portfolioData.companyUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-800 font-bold hover:text-blue-600 hover:underline transition underline-offset-4"
            >
              {portfolioData.company}
            </a>
          </p>
          
          <div className="mt-8 flex justify-center gap-4">
             <a href={portfolioData.github} target="_blank" rel="noreferrer" className="px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition shadow-md font-medium">GitHub</a>
             <a href={portfolioData.linkedIn} target="_blank" rel="noreferrer" className="px-6 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition font-medium">LinkedIn</a>
          </div>
        </motion.div>
      </header>

      {/* About Section */}
      <section id="about" className="max-w-4xl mx-auto py-24 px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold mb-8 inline-block relative">
            About Me
            <div className="h-1 w-full bg-blue-600 absolute -bottom-2 left-0 rounded-full"></div>
          </h3>
          <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {portfolioData.about}
          </p>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-slate-900 py-24 px-6 text-white text-center">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-12">Technical Expertise</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {portfolioData.skills.map((skill) => (
              <motion.div 
                key={skill}
                whileHover={{ scale: 1.05, backgroundColor: "#1e293b" }}
                className="bg-slate-800 border border-slate-700 p-4 rounded-xl shadow-lg transition-colors"
              >
                <span className="text-blue-400 font-bold">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Experience Focus */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto border-l-4 border-blue-600 pl-8">
          <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">Experience</h3>
          <h4 className="text-2xl font-bold mb-1">Product Developer Associate</h4>
          <p className="text-xl text-slate-800 mb-4">{portfolioData.company}</p>
          <p className="text-slate-600 leading-relaxed">
            Focused on the JavaScript and SQL stack to develop efficient backend queries and 
            dynamic frontend interfaces for enterprise products.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-16 text-center border-t border-slate-200">
        <p className="text-slate-400 text-sm mb-4 font-semibold uppercase tracking-widest">Connect with me</p>
        <div className="flex justify-center gap-8 text-lg font-bold">
           <a href={portfolioData.linkedIn} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800 transition">LinkedIn</a>
           <a href={portfolioData.github} target="_blank" rel="noreferrer" className="text-slate-700 hover:text-black transition">GitHub</a>
        </div>
        <p className="text-slate-400 text-sm mt-8">© {new Date().getFullYear()} {portfolioData.name} • {portfolioData.company}</p>
      </footer>
    </div>
  );
}

export default App;