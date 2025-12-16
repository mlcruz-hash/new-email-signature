import React, { useState, useEffect, useRef } from 'react';
import { initialData, SignatureData } from './types';
import { generateHtml } from './utils/generator';
import { Copy, Download, RefreshCw, Eye, Code } from 'lucide-react';

const HEADER_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#2b306b;stop-opacity:1" /><stop offset="100%" style="stop-color:#c41e3a;stop-opacity:1" /></linearGradient></defs><circle cx="20" cy="20" r="20" fill="url(#g)" /><text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" fill="white" font-family="sans-serif" font-weight="bold" font-size="24">S</text></svg>`;
const HEADER_ICON_SRC = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(HEADER_ICON_SVG)}`;

const App: React.FC = () => {
  const [data, setData] = useState<SignatureData>(initialData);
  const [htmlOutput, setHtmlOutput] = useState<string>('');
  const [showCode, setShowCode] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHtmlOutput(generateHtml(data));
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = async () => {
    try {
      // We want to copy the rendered HTML, not the source code text.
      // The Clipboard API with text/html Blob achieves this.
      const htmlBlob = new Blob([htmlOutput], { type: 'text/html' });
      
      // Also provide a plain text version (HTML source) as fallback
      const textBlob = new Blob([htmlOutput], { type: 'text/plain' });
      
      const clipboardItem = new ClipboardItem({
        'text/html': htmlBlob,
        'text/plain': textBlob,
      });

      await navigator.clipboard.write([clipboardItem]);
      
      setCopyFeedback('Copied Signature!');
      setTimeout(() => setCopyFeedback(null), 2000);
    } catch (err) {
      console.error('Clipboard API failed', err);
      // Fallback: Select and copy from the preview div if visible
      if (!showCode && previewRef.current) {
         try {
            const range = document.createRange();
            range.selectNode(previewRef.current);
            window.getSelection()?.removeAllRanges();
            window.getSelection()?.addRange(range);
            document.execCommand('copy');
            window.getSelection()?.removeAllRanges();
            setCopyFeedback('Copied Signature!');
            setTimeout(() => setCopyFeedback(null), 2000);
         } catch (fallbackErr) {
            setCopyFeedback('Failed to copy');
         }
      } else {
         setCopyFeedback('Failed to copy');
      }
    }
  };

  const handleDownload = () => {
    const blob = new Blob([htmlOutput], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `signature-${data.name.replace(/\s+/g, '-').toLowerCase()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-800">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <img src={HEADER_ICON_SRC} alt="SuperStaff" className="w-10 h-10 rounded-full shadow-sm" />
            <h1 className="text-xl font-bold text-gray-900">SuperStaff Signature Generator</h1>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setData(initialData)}
              className="text-sm text-gray-500 hover:text-red-700 flex items-center gap-1 px-3 py-1 rounded-md transition-colors"
            >
              <RefreshCw size={14} /> Reset
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Editor Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                Edit Details
              </h2>
            </div>
            <div className="p-6 space-y-4">
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="e.g. Johnny Dimagiba"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Job Title</label>
                  <input
                    type="text"
                    name="jobTitle"
                    value={data.jobTitle}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="e.g. Public Relations Specialist"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Department</label>
                  <input
                    type="text"
                    name="department"
                    value={data.department}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="e.g. Marketing"
                  />
                </div>

                <div className="border-t border-gray-100 my-2"></div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    value={data.phone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="+63 900 000 0000"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={data.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="email@superstaff.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Website</label>
                  <input
                    type="text"
                    name="website"
                    value={data.website}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="superstaff.com"
                  />
                </div>

                 <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={data.address}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="Address Line"
                  />
                </div>

                 <div className="border-t border-gray-100 my-2"></div>

                 <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Profile Photo URL</label>
                  <input
                    type="text"
                    name="profileImage"
                    value={data.profileImage}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all text-xs"
                  />
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Preview Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Actions */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-2">
               <button 
                onClick={() => setShowCode(false)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${!showCode ? 'bg-red-50 text-red-700 ring-1 ring-red-200' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Eye size={16} /> Preview
              </button>
              <button 
                onClick={() => setShowCode(true)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${showCode ? 'bg-red-50 text-red-700 ring-1 ring-red-200' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Code size={16} /> HTML Code
              </button>
            </div>

            <div className="flex gap-2">
               <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all hover:shadow-sm"
              >
                <Download size={16} /> Download
              </button>
              <button 
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-all shadow-sm hover:shadow-md"
              >
                {copyFeedback ? (
                   <span className="flex items-center gap-2">✓ {copyFeedback}</span>
                ) : (
                   <>
                    <Copy size={16} /> Copy Signature
                   </>
                )}
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-8 min-h-[400px] overflow-auto">
            {showCode ? (
              <pre className="text-xs font-mono text-gray-600 whitespace-pre-wrap break-all bg-gray-50 p-4 rounded-lg border border-gray-200 h-full overflow-y-auto max-h-[600px]">
                {htmlOutput}
              </pre>
            ) : (
              // Use w-fit and mx-auto to center content when it fits, but allow scrolling to the start (left) when it overflows.
              // min-w-full ensures the container is at least as wide as the parent, helping with centering.
              <div className="w-fit min-w-full mx-auto flex justify-center">
                 <div ref={previewRef} dangerouslySetInnerHTML={{ __html: htmlOutput }} />
              </div>
            )}
          </div>
          
          <div className="text-center text-sm text-gray-400">
             Pro tip: Click "Copy Signature" then paste (Ctrl+V) directly into your email settings.
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;