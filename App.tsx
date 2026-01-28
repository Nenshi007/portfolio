
import React, { useState } from 'react';
import { resumeData } from './data';
import { 
  Mail, 
  MapPin, 
  GraduationCap, 
  Code2, 
  Briefcase, 
  Trophy, 
  ExternalLink, 
  Download,
  Github,
  Linkedin
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'react' | 'web'>('all');

  const filteredProjects = activeTab === 'all' 
    ? resumeData.projects 
    : resumeData.projects.filter(p => p.type.toLowerCase() === activeTab);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 pb-20 overflow-x-hidden">
      {/* Decorative Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-indigo-600/10 blur-[120px] rounded-full -translate-y-1/2 -z-10"></div>
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-emerald-600/5 blur-[100px] rounded-full translate-y-1/3 -z-10"></div>
      
      {/* Top Accent Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 z-50"></div>

      {/* Main Container - Center Aligned Column */}
      <div className="max-w-4xl mx-auto px-6 pt-20">
        
        {/* Header - Centered Layout */}
        <header className="text-center mb-16 relative">
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 mb-6 shadow-xl shadow-indigo-500/20">
            <div className="w-24 h-24 rounded-full bg-slate-900 flex items-center justify-center text-white font-black text-3xl border-2 border-slate-950">
              {resumeData.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-3">
            {resumeData.name}
          </h1>
          <p className="text-xl md:text-2xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400 mb-8">
            {resumeData.role}
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-slate-400 font-medium mb-10">
            <a href={`mailto:${resumeData.email}`} className="flex items-center gap-2 hover:text-white transition-colors bg-slate-900/50 backdrop-blur-md px-5 py-2.5 rounded-full border border-slate-800">
              <Mail size={18} className="text-indigo-400" />
              <span>{resumeData.email}</span>
            </a>
            <div className="flex items-center gap-2 bg-slate-900/50 backdrop-blur-md px-5 py-2.5 rounded-full border border-slate-800">
              <MapPin size={18} className="text-emerald-400" />
              <span>{resumeData.location}</span>
            </div>
          </div>

          <div className="flex justify-center gap-4 no-print">
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-900/20 hover:scale-105 active:scale-95"
            >
              <Download size={20} />
              Save as PDF
            </button>
          </div>
        </header>

        {/* Vertical Stack Sections */}
        <div className="space-y-16">
          
          {/* Summary Section */}
          <section className="bg-slate-900/40 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] border border-slate-800 relative overflow-hidden text-center">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                <Briefcase className="text-indigo-500" size={26} />
                About Me
              </h2>
              <p className="text-slate-400 leading-relaxed text-lg md:text-xl font-medium">
                {resumeData.summary}
              </p>
            </div>
          </section>

          {/* Education & Experience Grid (2 Columns on Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Education */}
            <section>
              <div className="flex items-center justify-center md:justify-start gap-3 mb-8">
                <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <GraduationCap size={22} />
                </div>
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Education</h2>
              </div>
              <div className="space-y-8">
                {resumeData.education.map((edu, idx) => (
                  <div key={idx} className="relative pl-6 border-l-2 border-slate-800 group">
                    <div className="absolute top-0 left-[-7px] w-3 h-3 rounded-full bg-slate-900 border-2 border-indigo-500 group-hover:bg-indigo-500 transition-colors shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
                    <p className="text-xs font-bold text-indigo-400 mb-2 uppercase tracking-wider">{edu.period}</p>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors mb-1">{edu.institution}</h3>
                    <p className="text-slate-400 font-medium mb-1">{edu.degree}</p>
                    <div className="inline-flex px-2 py-0.5 bg-slate-800 text-slate-200 text-xs font-bold rounded mt-1 border border-slate-700">
                      {edu.score}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Achievements/Rewards */}
            <section>
              <div className="flex items-center justify-center md:justify-start gap-3 mb-8">
                <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                  <Trophy size={22} />
                </div>
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Achievements</h2>
              </div>
              <div className="space-y-4">
                {resumeData.rewards.map((reward, idx) => (
                  <div key={idx} className="bg-slate-900/50 p-5 rounded-2xl border border-slate-800 group hover:bg-slate-800/50 transition-all hover:translate-x-1">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-black px-2.5 py-1 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20 uppercase tracking-widest">{reward.rank}</span>
                      <span className="text-[10px] font-bold text-slate-500">{reward.date}</span>
                    </div>
                    <h3 className="font-bold text-white group-hover:text-amber-300 transition-colors">{reward.title}</h3>
                    <p className="text-xs text-slate-400 mt-1">{reward.event}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Technical Skills - Centered Multi-category */}
          <section className="text-center">
            <div className="flex items-center justify-center gap-3 mb-10">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                <Code2 size={22} />
              </div>
              <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-500">Toolbox & Skills</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-10">
              {resumeData.skills.map((skillGroup, idx) => (
                <div key={idx} className="max-w-[250px]">
                  <h3 className="text-xs font-black text-slate-500 uppercase mb-4 tracking-[0.3em]">{skillGroup.category}</h3>
                  <div className="flex flex-wrap justify-center gap-2">
                    {skillGroup.items.map((item, i) => (
                      <span key={i} className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-sm font-bold text-slate-300 hover:border-indigo-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(99,102,241,0.15)] transition-all cursor-default">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects - Dynamic Filtering */}
          <section className="relative">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-white mb-6">Crafted Projects</h2>
              <div className="inline-flex p-1.5 bg-slate-900 border border-slate-800 rounded-2xl no-print">
                {['all', 'react', 'web'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-6 py-2 rounded-xl text-sm font-black capitalize transition-all ${
                      activeTab === tab 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                      : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {filteredProjects.map((project, idx) => (
                <div key={idx} className="group bg-slate-900/40 backdrop-blur-md rounded-[2rem] p-8 border border-slate-800 hover:border-indigo-500/30 transition-all flex flex-col hover:-translate-y-2">
                  <div className="flex justify-between items-start mb-6">
                    <div className="px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-500/20">
                      {project.type}
                    </div>
                    <ExternalLink size={20} className="text-slate-600 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-emerald-400 transition-all duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-800/50">
                    {project.tools.map((tool, i) => (
                      <span key={i} className="text-[10px] font-black text-slate-500 uppercase tracking-wider bg-slate-800/50 px-2.5 py-1 rounded-md">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact / Footer - Dark Impact Card */}
          <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[3rem] p-12 text-center shadow-2xl shadow-indigo-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/5 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10 max-w-lg mx-auto">
              <h2 className="text-4xl font-black text-white mb-4">Let's Connect.</h2>
              <p className="text-indigo-100 font-medium text-lg mb-10">I'm currently looking for new opportunities and would love to hear from you.</p>
              
              <div className="flex justify-center gap-4">
                <a href={`mailto:${resumeData.email}`} className="bg-white text-indigo-600 px-8 py-3.5 rounded-2xl font-bold hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                  <Mail size={20} />
                  Say Hello
                </a>
                <div className="flex gap-2">
                  <a href="#" className="p-3.5 bg-indigo-700/50 hover:bg-white/20 rounded-2xl text-white transition-all hover:scale-110">
                    <Github size={24} />
                  </a>
                  <a href="#" className="p-3.5 bg-indigo-700/50 hover:bg-white/20 rounded-2xl text-white transition-all hover:scale-110">
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>
            </div>
          </section>

        </div>

        <footer className="mt-20 text-center text-slate-600 text-xs font-bold tracking-[0.2em] uppercase pb-10">
          Built with React & Tailwind • 2024 • {resumeData.name}
        </footer>
      </div>

      {/* Mobile Glass Action Bar - Dark Theme */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] z-50 no-print">
        <div className="bg-slate-900/80 backdrop-blur-2xl border border-slate-800 shadow-2xl rounded-[2rem] flex items-center justify-around p-4">
          <button className="flex flex-col items-center gap-1 text-indigo-400">
            <Briefcase size={20} />
            <span className="text-[9px] font-black uppercase">About</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-500">
            <Code2 size={20} />
            <span className="text-[9px] font-black uppercase">Work</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-500">
            <Trophy size={20} />
            <span className="text-[9px] font-black uppercase">Wins</span>
          </button>
          <div className="h-8 w-[1px] bg-slate-800"></div>
          <button className="bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-600/30">
            <Mail size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
