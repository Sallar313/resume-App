
import React, { useState, useEffect, useRef } from 'react';
import { ResumeData, TemplateType } from './types';
import { SECTIONS, TEMPLATES, COLORS, FONTS } from './constants';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const DEFAULT_RESUME: ResumeData = {
  id: Date.now().toString(),
  personalInfo: {
    fullName: 'John Doe',
    jobTitle: 'Senior Software Engineer',
    email: 'john.doe@example.com',
    phone: '+1 (555) 000-0000',
    address: 'San Francisco, CA',
    photo: '',
  },
  summary: 'Dedicated and innovative software engineer with 5+ years of experience building scalable web applications. Expert in React, Node.js, and cloud architecture.',
  education: [
    { id: '1', school: 'University of Technology', degree: 'B.S. Computer Science', start: '2015', end: '2019', description: 'Focused on algorithms and systems.' }
  ],
  experience: [
    { id: '1', company: 'Tech Solutions Inc.', position: 'Software Engineer', start: '2019', end: 'Present', description: 'Led development of major enterprise projects.' }
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
  projects: [
    { id: '1', name: 'Portfolio Website', link: 'github.com/johndoe', description: 'A personal portfolio built with React and Tailwind.' }
  ],
  certifications: ['AWS Certified Solutions Architect'],
  languages: ['English (Native)', 'Spanish (Fluent)'],
  references: ['Available upon request'],
  theme: {
    accentColor: '#2563eb',
    fontFamily: 'Inter, sans-serif',
    fontSize: 'base',
  },
  template: 'modern',
  sectionOrder: SECTIONS.map(s => s.id),
  hiddenSections: [],
};

const App: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('pro_resume_active');
    return saved ? JSON.parse(saved) : DEFAULT_RESUME;
  });
  const [history, setHistory] = useState<ResumeData[]>(() => {
    const saved = localStorage.getItem('pro_resume_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pro_resume_active', JSON.stringify(resumeData));
  }, [resumeData]);

  const updateResumeData = (newData: Partial<ResumeData>) => {
    setResumeData(prev => ({ ...prev, ...newData }));
  };

  const handleSave = () => {
    const newHistory = [resumeData, ...history.filter(r => r.id !== resumeData.id)].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem('pro_resume_history', JSON.stringify(newHistory));
    alert('Resume saved to history!');
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById('resume-preview-root');
    if (!element) return;
    const opt = {
      margin: 0,
      filename: `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    // @ts-ignore
    html2pdf().from(element).set(opt).save();
  };

  const calculateProgress = () => {
    let filled = 0;
    if (resumeData.personalInfo.fullName) filled++;
    if (resumeData.personalInfo.email) filled++;
    if (resumeData.summary) filled++;
    if (resumeData.experience.length > 0) filled++;
    if (resumeData.education.length > 0) filled++;
    if (resumeData.skills.length > 0) filled++;
    return Math.min(Math.round((filled / 6) * 100), 100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header 
        progress={calculateProgress()} 
        onSave={handleSave} 
        onDownload={handleDownloadPDF}
        history={history}
        onLoadResume={(r) => setResumeData(r)}
      />
      
      <main className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
        {/* Left Side: Wizard */}
        <div className="w-full lg:w-1/2 flex flex-col border-r bg-white shadow-sm overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6">
            <ResumeForm 
              data={resumeData} 
              updateData={updateResumeData} 
              activeStep={activeStep}
              setActiveStep={setActiveStep}
            />
          </div>
        </div>

        {/* Right Side: Preview & Controls */}
        <div className="w-full lg:w-1/2 flex flex-col bg-slate-100 overflow-hidden relative">
          <div className="p-4 bg-white border-b flex items-center justify-between sticky top-0 z-10 shadow-sm overflow-x-auto">
             <div className="flex space-x-2">
               {TEMPLATES.map(t => (
                 <button
                   key={t.id}
                   onClick={() => updateResumeData({ template: t.id as TemplateType })}
                   className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all border ${
                     resumeData.template === t.id 
                     ? 'bg-blue-600 text-white border-blue-600' 
                     : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400'
                   }`}
                 >
                   {t.name}
                 </button>
               ))}
             </div>
             <div className="flex items-center space-x-4 ml-4">
                <div className="flex items-center space-x-1">
                  {COLORS.map(c => (
                    <button
                      key={c}
                      onClick={() => updateResumeData({ theme: { ...resumeData.theme, accentColor: c }})}
                      className={`w-6 h-6 rounded-full border-2 ${resumeData.theme.accentColor === c ? 'border-gray-800' : 'border-transparent'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <select 
                  className="text-xs border rounded p-1 outline-none"
                  value={resumeData.theme.fontFamily}
                  onChange={(e) => updateResumeData({ theme: { ...resumeData.theme, fontFamily: e.target.value }})}
                >
                  {FONTS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
                </select>
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center">
            <div className="w-full max-w-[816px] bg-white shadow-2xl min-h-[1056px] origin-top transition-all duration-300">
              <ResumePreview data={resumeData} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
