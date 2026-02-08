
import React from 'react';
import { ResumeData, Education, Experience, Project } from '../types';
import { SECTIONS } from '../constants';

interface ResumeFormProps {
  data: ResumeData;
  updateData: (newData: Partial<ResumeData>) => void;
  activeStep: number;
  setActiveStep: (step: number) => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ data, updateData, activeStep, setActiveStep }) => {
  const currentSection = SECTIONS[activeStep].id;

  const handlePersonalInfo = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    updateData({ personalInfo: { ...data.personalInfo, [e.target.name]: e.target.value } });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateData({ personalInfo: { ...data.personalInfo, photo: reader.result as string } });
      };
      reader.readAsDataURL(file);
    }
  };

  const addItem = (section: 'education' | 'experience' | 'projects') => {
    if (section === 'education') {
      const newItem: Education = { id: Date.now().toString(), school: '', degree: '', start: '', end: '', description: '' };
      updateData({ education: [...data.education, newItem] });
    } else if (section === 'experience') {
      const newItem: Experience = { id: Date.now().toString(), company: '', position: '', start: '', end: '', description: '' };
      updateData({ experience: [...data.experience, newItem] });
    } else if (section === 'projects') {
      const newItem: Project = { id: Date.now().toString(), name: '', link: '', description: '' };
      updateData({ projects: [...data.projects, newItem] });
    }
  };

  const removeItem = (section: 'education' | 'experience' | 'projects', id: string) => {
    // @ts-ignore
    updateData({ [section]: data[section].filter(item => item.id !== id) });
  };

  const updateItem = (section: 'education' | 'experience' | 'projects', id: string, field: string, value: string) => {
    // @ts-ignore
    const newList = data[section].map(item => item.id === id ? { ...item, [field]: value } : item);
    updateData({ [section]: newList });
  };

  const renderStep = () => {
    switch (currentSection) {
      case 'personal':
        return (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center space-x-6 mb-6">
              <div className="relative group">
                <div className="w-24 h-24 rounded-xl border-2 border-dashed border-gray-300 overflow-hidden bg-gray-50 flex items-center justify-center">
                  {data.personalInfo.photo ? (
                    <img src={data.personalInfo.photo} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-gray-400 text-xs">Photo</span>
                  )}
                </div>
                <input type="file" onChange={handlePhotoUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input name="fullName" value={data.personalInfo.fullName} onChange={handlePersonalInfo} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="e.g. John Doe" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Job Title</label>
                <input name="jobTitle" value={data.personalInfo.jobTitle} onChange={handlePersonalInfo} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="e.g. Software Engineer" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input name="email" value={data.personalInfo.email} onChange={handlePersonalInfo} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Phone</label>
                <input name="phone" value={data.personalInfo.phone} onChange={handlePersonalInfo} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Location</label>
                <input name="address" value={data.personalInfo.address} onChange={handlePersonalInfo} className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
              </div>
            </div>
          </div>
        );
      case 'summary':
        return (
          <div className="space-y-2 animate-fadeIn">
            <label className="block text-sm font-semibold text-gray-700">Tell us about yourself</label>
            <textarea 
              className="w-full h-48 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              placeholder="A brief summary of your professional background..."
              value={data.summary}
              onChange={(e) => updateData({ summary: e.target.value })}
            />
          </div>
        );
      case 'experience':
        return (
          <div className="space-y-6 animate-fadeIn">
            {data.experience.map((exp) => (
              <div key={exp.id} className="p-4 border rounded-xl bg-gray-50 relative group">
                <button onClick={() => removeItem('experience', exp.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input placeholder="Company" value={exp.company} onChange={(e) => updateItem('experience', exp.id, 'company', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  <input placeholder="Position" value={exp.position} onChange={(e) => updateItem('experience', exp.id, 'position', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  <input placeholder="Start Date" value={exp.start} onChange={(e) => updateItem('experience', exp.id, 'start', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  <input placeholder="End Date" value={exp.end} onChange={(e) => updateItem('experience', exp.id, 'end', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                </div>
                <textarea placeholder="Description" value={exp.description} onChange={(e) => updateItem('experience', exp.id, 'description', e.target.value)} className="w-full h-24 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white resize-none" />
              </div>
            ))}
            <button onClick={() => addItem('experience')} className="w-full py-3 border-2 border-dashed rounded-xl text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center font-medium">
              + Add Experience
            </button>
          </div>
        );
      case 'education':
        return (
          <div className="space-y-6 animate-fadeIn">
            {data.education.map((edu) => (
              <div key={edu.id} className="p-4 border rounded-xl bg-gray-50 relative group">
                <button onClick={() => removeItem('education', edu.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input placeholder="School" value={edu.school} onChange={(e) => updateItem('education', edu.id, 'school', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  <input placeholder="Degree" value={edu.degree} onChange={(e) => updateItem('education', edu.id, 'degree', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  <input placeholder="Start Year" value={edu.start} onChange={(e) => updateItem('education', edu.id, 'start', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  <input placeholder="End Year" value={edu.end} onChange={(e) => updateItem('education', edu.id, 'end', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                </div>
                <textarea placeholder="Relevant coursework, achievements..." value={edu.description} onChange={(e) => updateItem('education', edu.id, 'description', e.target.value)} className="w-full h-24 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white resize-none" />
              </div>
            ))}
            <button onClick={() => addItem('education')} className="w-full py-3 border-2 border-dashed rounded-xl text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center font-medium">
              + Add Education
            </button>
          </div>
        );
      case 'skills':
        return (
          <div className="space-y-4 animate-fadeIn">
            <label className="block text-sm font-semibold text-gray-700">Skills (separate by comma)</label>
            <textarea 
              className="w-full h-32 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              placeholder="React, TypeScript, UI/UX Design..."
              value={data.skills.join(', ')}
              onChange={(e) => updateData({ skills: e.target.value.split(',').map(s => s.trim()).filter(s => s !== '') })}
            />
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium border border-blue-100">{skill}</span>
              ))}
            </div>
          </div>
        );
      case 'projects':
        return (
          <div className="space-y-6 animate-fadeIn">
            {data.projects.map((proj) => (
              <div key={proj.id} className="p-4 border rounded-xl bg-gray-50 relative group">
                <button onClick={() => removeItem('projects', proj.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input placeholder="Project Name" value={proj.name} onChange={(e) => updateItem('projects', proj.id, 'name', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  <input placeholder="Link" value={proj.link} onChange={(e) => updateItem('projects', proj.id, 'link', e.target.value)} className="px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                </div>
                <textarea placeholder="Description" value={proj.description} onChange={(e) => updateItem('projects', proj.id, 'description', e.target.value)} className="w-full h-24 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white resize-none" />
              </div>
            ))}
            <button onClick={() => addItem('projects')} className="w-full py-3 border-2 border-dashed rounded-xl text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center font-medium">
              + Add Project
            </button>
          </div>
        );
      case 'certifications':
      case 'languages':
      case 'references':
        return (
          <div className="space-y-2 animate-fadeIn">
            <label className="block text-sm font-semibold text-gray-700 capitalize">{currentSection} (one per line)</label>
            <textarea 
              className="w-full h-48 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              placeholder={`Enter your ${currentSection} here...`}
              // @ts-ignore
              value={data[currentSection].join('\n')}
              // @ts-ignore
              onChange={(e) => updateData({ [currentSection]: e.target.value.split('\n').filter(s => s.trim() !== '') })}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">{SECTIONS[activeStep].label}</h2>
          <span className="text-sm font-semibold text-gray-400">Step {activeStep + 1} of {SECTIONS.length}</span>
        </div>
        <div className="flex space-x-1">
          {SECTIONS.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= activeStep ? 'bg-blue-600' : 'bg-gray-200'}`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1">
        {renderStep()}
      </div>

      <div className="mt-12 flex justify-between border-t pt-6 sticky bottom-0 bg-white">
        <button
          disabled={activeStep === 0}
          onClick={() => setActiveStep(activeStep - 1)}
          className={`px-6 py-2 rounded-lg font-semibold transition-all ${activeStep === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          Previous
        </button>
        <button
          onClick={() => activeStep < SECTIONS.length - 1 ? setActiveStep(activeStep + 1) : null}
          className={`px-8 py-2 bg-blue-600 text-white rounded-lg font-bold shadow-md hover:bg-blue-700 transition-all ${activeStep === SECTIONS.length - 1 ? 'opacity-0 pointer-events-none' : ''}`}
        >
          Next Section
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;
