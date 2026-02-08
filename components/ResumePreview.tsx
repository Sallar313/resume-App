
import React from 'react';
import { ResumeData } from '../types';

interface ResumePreviewProps {
  data: ResumeData;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data }) => {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, references, theme, template } = data;

  const style = {
    fontFamily: theme.fontFamily,
    fontSize: theme.fontSize === 'sm' ? '12px' : theme.fontSize === 'base' ? '14px' : '16px',
    color: template === 'dark' ? '#f1f5f9' : '#1e293b',
    '--accent': theme.accentColor,
  } as React.CSSProperties;

  const renderSection = (id: string, customTitleStyle?: React.CSSProperties) => {
    const titleStyle = customTitleStyle || { borderColor: 'var(--accent)', color: 'var(--accent)' };
    
    switch (id) {
      case 'summary':
        return summary && (
          <section className="mb-6">
            <h3 className="text-lg font-bold mb-2 uppercase tracking-wide border-b-2" style={titleStyle}>Summary</h3>
            <p className="leading-relaxed opacity-90">{summary}</p>
          </section>
        );
      case 'experience':
        return experience.length > 0 && (
          <section className="mb-6">
            <h3 className="text-lg font-bold mb-3 uppercase tracking-wide border-b-2" style={titleStyle}>Experience</h3>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold text-base">
                    <span>{exp.position}</span>
                    <span className="opacity-70 text-sm font-normal">{exp.start} — {exp.end}</span>
                  </div>
                  <div className="font-semibold text-sm mb-1 italic opacity-80">{exp.company}</div>
                  <p className="text-sm whitespace-pre-line leading-relaxed opacity-90">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        );
      case 'education':
        return education.length > 0 && (
          <section className="mb-6">
            <h3 className="text-lg font-bold mb-3 uppercase tracking-wide border-b-2" style={titleStyle}>Education</h3>
            <div className="space-y-3">
              {education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between font-bold">
                    <span>{edu.school}</span>
                    <span className="opacity-70 text-sm font-normal">{edu.start} — {edu.end}</span>
                  </div>
                  <div className="text-sm font-medium">{edu.degree}</div>
                  {edu.description && <p className="text-sm opacity-80 mt-1">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>
        );
      case 'skills':
        return skills.length > 0 && (
          <section className="mb-6">
            <h3 className="text-lg font-bold mb-3 uppercase tracking-wide border-b-2" style={titleStyle}>Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <span key={i} className="px-2 py-0.5 border rounded text-sm font-medium" style={{ borderColor: 'var(--accent)', color: (template === 'dark' || template === 'geometric') ? 'inherit' : 'inherit' }}>{skill}</span>
              ))}
            </div>
          </section>
        );
      case 'projects':
        return projects.length > 0 && (
          <section className="mb-6">
            <h3 className="text-lg font-bold mb-3 uppercase tracking-wide border-b-2" style={titleStyle}>Projects</h3>
            <div className="space-y-3">
              {projects.map(proj => (
                <div key={proj.id}>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold">{proj.name}</span>
                    {proj.link && <span className="text-xs opacity-50 underline truncate max-w-[200px]">{proj.link}</span>}
                  </div>
                  <p className="text-sm opacity-90 leading-snug">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        );
      default:
        // @ts-ignore
        const list = data[id];
        if (Array.isArray(list) && list.length > 0) {
          return (
            <section className="mb-6">
              <h3 className="text-lg font-bold mb-2 uppercase tracking-wide border-b-2" style={titleStyle}>{id}</h3>
              <ul className="list-disc list-inside space-y-1">
                {list.map((item, i) => <li key={i} className="text-sm opacity-90">{item}</li>)}
              </ul>
            </section>
          )
        }
        return null;
    }
  };

  const Templates = {
    modern: (
      <div className="flex h-full min-h-[1056px]">
        <div className="w-1/3 p-8 border-r bg-slate-50 flex flex-col items-center text-center">
          {personalInfo.photo && <img src={personalInfo.photo} className="w-32 h-32 rounded-full border-4 border-white shadow-lg mb-4 object-cover" />}
          <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--accent)' }}>{personalInfo.fullName}</h1>
          <p className="text-sm font-medium opacity-70 mb-6 uppercase tracking-widest">{personalInfo.jobTitle}</p>
          
          <div className="w-full space-y-3 text-sm text-left mt-4 break-all">
             {personalInfo.email && <div className="flex items-center space-x-2"><span className="font-bold">@</span><span>{personalInfo.email}</span></div>}
             {personalInfo.phone && <div className="flex items-center space-x-2"><span className="font-bold">#</span><span>{personalInfo.phone}</span></div>}
             {personalInfo.address && <div className="flex items-center space-x-2"><span className="font-bold">L</span><span>{personalInfo.address}</span></div>}
          </div>

          <div className="w-full mt-10">
             {renderSection('skills')}
             {renderSection('languages')}
          </div>
        </div>
        <div className="w-2/3 p-8">
           {renderSection('summary')}
           {renderSection('experience')}
           {renderSection('education')}
           {renderSection('projects')}
           {renderSection('certifications')}
        </div>
      </div>
    ),
    classic: (
      <div className="p-12 min-h-[1056px]">
        <div className="text-center border-b-2 pb-6 mb-8" style={{ borderColor: 'var(--accent)' }}>
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--accent)' }}>{personalInfo.fullName}</h1>
          <p className="text-lg font-medium opacity-80 mb-4">{personalInfo.jobTitle}</p>
          <div className="flex justify-center space-x-4 text-sm opacity-70">
            <span>{personalInfo.email}</span>
            <span>•</span>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span>{personalInfo.address}</span>
          </div>
        </div>
        {renderSection('summary')}
        {renderSection('experience')}
        {renderSection('education')}
        <div className="grid grid-cols-2 gap-8">
          {renderSection('skills')}
          {renderSection('projects')}
        </div>
      </div>
    ),
    creative: (
      <div className="p-10 bg-slate-50 min-h-[1056px]">
        <div className="flex items-start justify-between mb-10">
           <div className="flex-1">
             <h1 className="text-5xl font-black mb-2 leading-none uppercase" style={{ color: 'var(--accent)' }}>{personalInfo.fullName}</h1>
             <p className="text-xl font-bold bg-gray-900 text-white inline-block px-3 py-1">{personalInfo.jobTitle}</p>
           </div>
           {personalInfo.photo && <img src={personalInfo.photo} className="w-28 h-28 object-cover rounded-2xl shadow-xl transform rotate-3" />}
        </div>
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8">
             {renderSection('summary')}
             {renderSection('experience')}
             {renderSection('projects')}
          </div>
          <div className="col-span-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
             <div className="mb-6">
                <h4 className="font-black text-sm uppercase mb-3 text-gray-400">Contact</h4>
                <div className="text-sm space-y-1 break-all">
                  <p>{personalInfo.email}</p>
                  <p>{personalInfo.phone}</p>
                  <p>{personalInfo.address}</p>
                </div>
             </div>
             {renderSection('skills')}
             {renderSection('education')}
          </div>
        </div>
      </div>
    ),
    minimal: (
      <div className="p-16 max-w-2xl mx-auto min-h-[1056px]">
        <header className="mb-12">
          <h1 className="text-3xl font-light mb-1" style={{ color: 'var(--accent)' }}>{personalInfo.fullName}</h1>
          <p className="text-sm uppercase tracking-[0.2em] font-medium opacity-50 mb-6">{personalInfo.jobTitle}</p>
          <p className="text-sm opacity-60">{personalInfo.email} / {personalInfo.phone} / {personalInfo.address}</p>
        </header>
        <div className="space-y-10">
          {renderSection('summary')}
          {renderSection('experience')}
          {renderSection('education')}
          <div className="pt-6 border-t">
            {renderSection('skills')}
          </div>
        </div>
      </div>
    ),
    ats: (
      <div className="p-12 text-black bg-white min-h-[1056px]" style={{ fontFamily: 'Times New Roman, serif', color: '#000' }}>
         <div className="text-center mb-6">
           <h1 className="text-2xl font-bold">{personalInfo.fullName.toUpperCase()}</h1>
           <div className="text-sm">
             {personalInfo.address} | {personalInfo.phone} | {personalInfo.email}
           </div>
         </div>
         {renderSection('summary', { borderBottom: '1px solid #000', marginBottom: '8px' })}
         {renderSection('experience', { borderBottom: '1px solid #000', marginBottom: '8px' })}
         {renderSection('education', { borderBottom: '1px solid #000', marginBottom: '8px' })}
         {renderSection('skills', { borderBottom: '1px solid #000', marginBottom: '8px' })}
         {renderSection('projects', { borderBottom: '1px solid #000', marginBottom: '8px' })}
      </div>
    ),
    dark: (
      <div className="p-12 bg-gray-900 min-h-[1056px]" style={{ color: '#f1f5f9' }}>
         <div className="flex justify-between items-center mb-12 border-b border-gray-800 pb-8">
           <div>
             <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--accent)' }}>{personalInfo.fullName}</h1>
             <p className="text-xl text-gray-400">{personalInfo.jobTitle}</p>
           </div>
           <div className="text-right text-sm text-gray-500">
             <p>{personalInfo.email}</p>
             <p>{personalInfo.phone}</p>
             <p>{personalInfo.address}</p>
           </div>
         </div>
         <div className="grid grid-cols-3 gap-12">
           <div className="col-span-2">
             {renderSection('summary')}
             {renderSection('experience')}
             {renderSection('projects')}
           </div>
           <div className="col-span-1 space-y-8">
             {renderSection('skills')}
             {renderSection('education')}
             {renderSection('languages')}
           </div>
         </div>
      </div>
    ),
    executive: (
      <div className="p-16 min-h-[1056px]" style={{ fontFamily: 'Playfair Display, serif' }}>
        <div className="border-t-8 mb-10" style={{ borderColor: 'var(--accent)' }}></div>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold uppercase tracking-widest mb-2">{personalInfo.fullName}</h1>
          <p className="text-xl italic opacity-70 mb-4">{personalInfo.jobTitle}</p>
          <div className="flex justify-center items-center space-x-6 text-xs uppercase tracking-tighter opacity-60 font-sans">
             <span>{personalInfo.email}</span>
             <span>|</span>
             <span>{personalInfo.phone}</span>
             <span>|</span>
             <span>{personalInfo.address}</span>
          </div>
        </div>
        <div className="space-y-8 font-sans">
           {renderSection('summary', { borderLeft: '4px solid var(--accent)', paddingLeft: '16px', color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.1rem' })}
           {renderSection('experience')}
           {renderSection('education')}
           <div className="grid grid-cols-2 gap-8">
              {renderSection('skills')}
              {renderSection('certifications')}
           </div>
        </div>
      </div>
    ),
    'sidebar-right': (
      <div className="flex flex-row-reverse min-h-[1056px]">
        <div className="w-1/3 p-8 bg-slate-800 text-white flex flex-col">
           {personalInfo.photo && <img src={personalInfo.photo} className="w-full aspect-square rounded-xl shadow-2xl mb-6 object-cover" />}
           <div className="space-y-6">
              <div className="break-all">
                <h4 className="text-xs uppercase text-slate-400 font-bold mb-2">Contact</h4>
                <p className="text-sm">{personalInfo.email}</p>
                <p className="text-sm">{personalInfo.phone}</p>
                <p className="text-sm">{personalInfo.address}</p>
              </div>
              {renderSection('skills', { color: 'white', borderColor: 'rgba(255,255,255,0.2)', marginBottom: '8px' })}
              {renderSection('languages', { color: 'white', borderColor: 'rgba(255,255,255,0.2)', marginBottom: '8px' })}
           </div>
        </div>
        <div className="w-2/3 p-10 bg-white">
           <header className="mb-10">
              <h1 className="text-4xl font-black mb-1" style={{ color: 'var(--accent)' }}>{personalInfo.fullName}</h1>
              <p className="text-xl font-bold opacity-60">{personalInfo.jobTitle}</p>
           </header>
           {renderSection('summary')}
           {renderSection('experience')}
           {renderSection('education')}
           {renderSection('projects')}
        </div>
      </div>
    ),
    geometric: (
      <div className="min-h-[1056px] relative overflow-hidden bg-white">
         <div className="absolute top-0 right-0 w-64 h-64 -mr-20 -mt-20 rounded-full opacity-10" style={{ backgroundColor: 'var(--accent)' }}></div>
         <header className="relative z-10 p-12 pb-6">
            <div className="flex items-center space-x-6">
               {personalInfo.photo && <img src={personalInfo.photo} className="w-24 h-24 rounded-full border-4 shadow-md object-cover" style={{ borderColor: 'var(--accent)' }} />}
               <div>
                  <h1 className="text-5xl font-black tracking-tighter leading-none" style={{ color: 'var(--accent)' }}>{personalInfo.fullName.split(' ')[0]}<br/>{personalInfo.fullName.split(' ').slice(1).join(' ')}</h1>
                  <p className="text-xl font-bold text-gray-400 mt-2">{personalInfo.jobTitle}</p>
               </div>
            </div>
         </header>
         <div className="grid grid-cols-12 gap-0">
            <div className="col-span-4 bg-gray-50 p-10 pt-4 space-y-8">
               <div>
                  <h4 className="font-bold text-sm uppercase mb-3" style={{ color: 'var(--accent)' }}>Connect</h4>
                  <div className="text-sm space-y-2 break-all">
                     <p><b>E:</b> {personalInfo.email}</p>
                     <p><b>P:</b> {personalInfo.phone}</p>
                     <p><b>A:</b> {personalInfo.address}</p>
                  </div>
               </div>
               {renderSection('skills')}
               {renderSection('languages')}
            </div>
            <div className="col-span-8 p-10 pt-4">
               {renderSection('summary', { display: 'none' })}
               <div className="mb-8">
                  <p className="text-lg leading-relaxed italic opacity-75">"{summary}"</p>
               </div>
               {renderSection('experience')}
               {renderSection('education')}
               {renderSection('projects')}
            </div>
         </div>
      </div>
    )
  };

  return (
    <div id="resume-preview-root" className="w-full h-full shadow-lg overflow-hidden" style={style}>
      {Templates[template] || Templates.modern}
    </div>
  );
};

export default ResumePreview;
