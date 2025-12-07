import React, { useState } from 'react';
import { X, FileText, BookOpen, Mail, ChevronRight } from 'lucide-react';

interface ReportFormatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFormat: (format: 'single' | 'multi' | 'letter', recipientType?: string) => void;
  organizationName: string;
  country: string;
  recommendation: 'single' | 'multi';
  rationale: string;
}

export const ReportFormatModal: React.FC<ReportFormatModalProps> = ({
  isOpen,
  onClose,
  onSelectFormat,
  organizationName,
  country,
  recommendation,
  rationale
}) => {
  const [selectedFormat, setSelectedFormat] = useState<'single' | 'multi' | 'letter' | null>(null);
  const [letterRecipient, setLetterRecipient] = useState<string>('partner');

  if (!isOpen) return null;

  const handleSelectFormat = () => {
    if (selectedFormat === 'letter') {
      onSelectFormat(selectedFormat, letterRecipient);
    } else if (selectedFormat) {
      onSelectFormat(selectedFormat);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-stone-200 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-serif font-bold text-stone-900">Select Report Format</h2>
            <p className="text-sm text-stone-500 mt-1">Choose how you want to receive your strategic intelligence for {organizationName}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-stone-400" />
          </button>
        </div>

        {/* Recommendation Section */}
        <div className="p-6 bg-blue-50 border-b border-blue-100 mx-6 mt-4 rounded-xl">
          <p className="text-sm font-bold text-blue-900 mb-2">💡 SYSTEM RECOMMENDATION</p>
          <p className="text-sm text-blue-800">{rationale}</p>
          <p className="text-xs text-blue-700 mt-2 font-medium">Suggested Format: <span className="font-bold uppercase">{recommendation === 'single' ? 'Executive Summary Report' : 'Multi-Report Bundle'}</span></p>
        </div>

        {/* Format Options */}
        <div className="p-6 space-y-4">
          
          {/* Option 1: Single Integrated Report */}
          <div
            onClick={() => setSelectedFormat('single')}
            className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
              selectedFormat === 'single'
                ? 'border-blue-600 bg-blue-50'
                : 'border-stone-200 bg-white hover:border-stone-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${selectedFormat === 'single' ? 'bg-blue-100' : 'bg-stone-100'}`}>
                <FileText className={`w-6 h-6 ${selectedFormat === 'single' ? 'text-blue-600' : 'text-stone-600'}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-stone-900 text-lg mb-1">Executive Summary Report</h3>
                <p className="text-sm text-stone-600 mb-3">
                  All sections woven into a single cohesive document covering your complete strategic intelligence analysis.
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><span className="font-bold text-stone-700">Pages:</span> <span className="text-stone-600">2-15</span></div>
                  <div><span className="font-bold text-stone-700">Format:</span> <span className="text-stone-600">Single Document</span></div>
                  <div><span className="font-bold text-stone-700">Best For:</span> <span className="text-stone-600">Quick overview, board presentations</span></div>
                  <div><span className="font-bold text-stone-700">Sections:</span> <span className="text-stone-600">9 integrated sections</span></div>
                </div>
              </div>
              {selectedFormat === 'single' && <ChevronRight className="w-5 h-5 text-blue-600 mt-1" />}
            </div>
          </div>

          {/* Option 2: Multi-Report Bundle */}
          <div
            onClick={() => setSelectedFormat('multi')}
            className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
              selectedFormat === 'multi'
                ? 'border-purple-600 bg-purple-50'
                : 'border-stone-200 bg-white hover:border-stone-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${selectedFormat === 'multi' ? 'bg-purple-100' : 'bg-stone-100'}`}>
                <BookOpen className={`w-6 h-6 ${selectedFormat === 'multi' ? 'text-purple-600' : 'text-stone-600'}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-stone-900 text-lg mb-1">Deep Dive Analysis Bundle</h3>
                <p className="text-sm text-stone-600 mb-3">
                  Five specialized reports, each focusing on a specific strategic dimension with comprehensive depth and detail.
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div><span className="font-bold text-stone-700">Pages:</span> <span className="text-stone-600">15-25 total</span></div>
                  <div><span className="font-bold text-stone-700">Format:</span> <span className="text-stone-600">5 Reports</span></div>
                  <div><span className="font-bold text-stone-700">Best For:</span> <span className="text-stone-600">Detailed exploration, team distribution</span></div>
                  <div><span className="font-bold text-stone-700">Reports:</span> <span className="text-stone-600">Specialized by domain</span></div>
                </div>
                <div className="text-xs text-stone-600 font-medium">
                  Includes: Market Entry Strategy • Risk & Compliance • Partnerships • Operations • Growth Trajectory
                </div>
              </div>
              {selectedFormat === 'multi' && <ChevronRight className="w-5 h-5 text-purple-600 mt-1" />}
            </div>
          </div>

          {/* Option 3: Strategic Letter */}
          <div
            onClick={() => setSelectedFormat('letter')}
            className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
              selectedFormat === 'letter'
                ? 'border-amber-600 bg-amber-50'
                : 'border-stone-200 bg-white hover:border-stone-300'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${selectedFormat === 'letter' ? 'bg-amber-100' : 'bg-stone-100'}`}>
                <Mail className={`w-6 h-6 ${selectedFormat === 'letter' ? 'text-amber-600' : 'text-stone-600'}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-stone-900 text-lg mb-1">Strategic Outreach Letter</h3>
                <p className="text-sm text-stone-600 mb-3">
                  Professional correspondence presenting your strategic vision with identified opportunities and areas for deeper exploration.
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div><span className="font-bold text-stone-700">Pages:</span> <span className="text-stone-600">2-4</span></div>
                  <div><span className="font-bold text-stone-700">Format:</span> <span className="text-stone-600">Letter</span></div>
                  <div><span className="font-bold text-stone-700">Best For:</span> <span className="text-stone-600">Partner outreach, investor communication</span></div>
                  <div><span className="font-bold text-stone-700">Includes:</span> <span className="text-stone-600">Gaps & next steps</span></div>
                </div>
                
                {selectedFormat === 'letter' && (
                  <div className="mt-4 p-3 bg-white rounded border border-stone-200">
                    <p className="text-xs font-bold text-stone-700 mb-2">Who is this letter for?</p>
                    <select
                      value={letterRecipient}
                      onChange={(e) => setLetterRecipient(e.target.value)}
                      className="w-full p-2 text-xs border border-stone-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="partner">Strategic Partner</option>
                      <option value="government">Government/Regulatory Agency</option>
                      <option value="investor">Investor/Financial Stakeholder</option>
                      <option value="customer">Key Customer</option>
                    </select>
                  </div>
                )}
              </div>
              {selectedFormat === 'letter' && <ChevronRight className="w-5 h-5 text-amber-600 mt-1" />}
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="px-6 py-4 bg-stone-50 border-t border-stone-200">
          <p className="text-xs font-bold text-stone-700 mb-3 uppercase tracking-wide">Quick Comparison</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-stone-200">
                  <th className="text-left font-bold text-stone-700 pb-2">Feature</th>
                  <th className="text-center font-bold text-stone-700 pb-2">Executive Summary</th>
                  <th className="text-center font-bold text-stone-700 pb-2">Deep Dive Bundle</th>
                  <th className="text-center font-bold text-stone-700 pb-2">Strategic Letter</th>
                </tr>
              </thead>
              <tbody className="space-y-2">
                <tr className="border-b border-stone-100">
                  <td className="py-2 text-stone-700 font-medium">Total Length</td>
                  <td className="text-center text-stone-600">2-15 pages</td>
                  <td className="text-center text-stone-600">15-25 pages</td>
                  <td className="text-center text-stone-600">2-4 pages</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="py-2 text-stone-700 font-medium">Depth per Topic</td>
                  <td className="text-center text-stone-600">Moderate</td>
                  <td className="text-center text-stone-600">High</td>
                  <td className="text-center text-stone-600">Overview</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="py-2 text-stone-700 font-medium">Narrative Flow</td>
                  <td className="text-center text-stone-600">Integrated</td>
                  <td className="text-center text-stone-600">Modular</td>
                  <td className="text-center text-stone-600">Professional</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="py-2 text-stone-700 font-medium">Audience</td>
                  <td className="text-center text-stone-600">Leadership</td>
                  <td className="text-center text-stone-600">Multi-stakeholder</td>
                  <td className="text-center text-stone-600">External parties</td>
                </tr>
                <tr>
                  <td className="py-2 text-stone-700 font-medium">Identified Gaps</td>
                  <td className="text-center text-stone-600">Noted</td>
                  <td className="text-center text-stone-600">Noted</td>
                  <td className="text-center text-stone-600">Detailed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-white border-t border-stone-200 p-6 flex justify-between items-center gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-bold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSelectFormat}
            disabled={!selectedFormat}
            className={`px-6 py-2 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
              selectedFormat
                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                : 'bg-stone-100 text-stone-400 cursor-not-allowed'
            }`}
          >
            Generate {selectedFormat === 'single' ? 'Executive Report' : selectedFormat === 'multi' ? 'Report Bundle' : 'Letter'}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
