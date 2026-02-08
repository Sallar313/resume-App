
import React, { useState } from 'react';
import { ResumeData } from '../types';

interface HeaderProps {
  progress: number;
  onSave: () => void;
  onDownload: () => void;
  history: ResumeData[];
  onLoadResume: (r: ResumeData) => void;
}

const Header: React.FC<HeaderProps> = ({ progress, onSave, onDownload, history, onLoadResume }) => {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <header className="h-16 bg-white border-b px-6 flex items-center justify-between z-20 shadow-sm">
      <div className="flex items-center space-x-4">
        <div className="bg-blue-600 text-white p-2 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800">ProResume</h1>
          <div className="w-48 bg-gray-200 h-1.5 rounded-full overflow-hidden mt-1">
            <div 
              className="bg-blue-600 h-full transition-all duration-500" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="relative">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 flex items-center"
          >
            History
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
          </button>
          
          {showHistory && (
            <div className="absolute top-full right-0 mt-2 w-64 bg-white border rounded-lg shadow-xl py-2 z-30">
              <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase">Recent Resumes</div>
              {history.length === 0 ? (
                <div className="px-4 py-3 text-sm text-gray-500">No saved resumes</div>
              ) : (
                history.map(r => (
                  <button
                    key={r.id}
                    onClick={() => { onLoadResume(r); setShowHistory(false); }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-blue-50 transition-colors"
                  >
                    <div className="font-medium text-gray-800">{r.personalInfo.fullName || 'Untitled'}</div>
                    <div className="text-xs text-gray-500">{r.personalInfo.jobTitle}</div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <button 
          onClick={onSave}
          className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Save Changes
        </button>
        <button 
          onClick={onDownload}
          className="px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 shadow-md hover:shadow-lg transition-all"
        >
          Download PDF
        </button>
      </div>
    </header>
  );
};

export default Header;
