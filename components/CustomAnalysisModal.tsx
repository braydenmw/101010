import React, { useState } from 'react';
import { X, Plus, Trash2, Lightbulb, AlertCircle, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { CustomConcern, CustomAnalysisManager, CONCERN_TEMPLATES, REPORT_LENGTH_OPTIONS } from '../services/customAnalysisManager';

interface CustomAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (concerns: CustomConcern[], lengthPref: string, customPages?: number, notes?: string) => void;
  organizationName: string;
  country: string;
  currentConcerns?: CustomConcern[];
}

export const CustomAnalysisModal: React.FC<CustomAnalysisModalProps> = ({
  isOpen,
  onClose,
  onSave,
  organizationName,
  country,
  currentConcerns = []
}) => {
  const [concerns, setConcerns] = useState<CustomConcern[]>(currentConcerns);
  const [reportLength, setReportLength] = useState<string>('standard');
  const [customPages, setCustomPages] = useState<number>(10);
  const [copilotNotes, setCopilotNotes] = useState<string>('');
  const [newArea, setNewArea] = useState<string>('');
  const [newDesc, setNewDesc] = useState<string>('');
  const [newPriority, setNewPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [newCategory, setNewCategory] = useState<'neural-pathway' | 'risk-sensitivity' | 'coverage-gap'>('coverage-gap');
  const [expandedTemplate, setExpandedTemplate] = useState<string | null>(null);
  const [showTemplates, setShowTemplates] = useState(false);

  if (!isOpen) return null;

  const handleAddConcern = () => {
    if (newArea.trim() && newDesc.trim()) {
      const newConcern = CustomAnalysisManager.addCustomConcern(
        newArea,
        newDesc,
        newPriority,
        newCategory
      );
      setConcerns([...concerns, newConcern]);
      setNewArea('');
      setNewDesc('');
      setNewPriority('medium');
      setNewCategory('coverage-gap');
    }
  };

  const handleAddFromTemplate = (templateArea: string, templateDesc: string, templateCategory: any) => {
    const newConcern = CustomAnalysisManager.addCustomConcern(
      templateArea,
      templateDesc,
      'medium',
      templateCategory
    );
    setConcerns([...concerns, newConcern]);
  };

  const handleRemoveConcern = (id: string) => {
    setConcerns(concerns.filter(c => c.id !== id));
  };

  const handleSave = () => {
    onSave(concerns, reportLength, reportLength === 'custom' ? customPages : undefined, copilotNotes);
  };

  const selectedLengthOption = REPORT_LENGTH_OPTIONS.find(o => o.preference === reportLength);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-stone-200 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-serif font-bold text-stone-900">Custom Analysis & Preferences</h2>
            <p className="text-sm text-stone-500 mt-1">Expand modules, define concerns, and set report preferences for {organizationName}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-stone-400" />
          </button>
        </div>

        <div className="p-6 space-y-8">

          {/* SECTION 1: Report Length Preference */}
          <div className="border border-stone-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-stone-900">Report Length Preference</h3>
            </div>
            <p className="text-sm text-stone-600 mb-4">Choose how detailed you want your final report to be.</p>
            
            <div className="space-y-3">
              {REPORT_LENGTH_OPTIONS.map(option => (
                <label key={option.preference} className="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-stone-50 transition-colors"
                  style={{ borderColor: reportLength === option.preference ? '#3b82f6' : '#e7e5e4' }}>
                  <input
                    type="radio"
                    name="reportLength"
                    value={option.preference}
                    checked={reportLength === option.preference}
                    onChange={(e) => setReportLength(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <p className="font-bold text-sm text-stone-900">{option.description}</p>
                    <p className="text-xs text-stone-500 mt-1">{option.pageRange.min}-{option.pageRange.max} pages</p>
                  </div>
                </label>
              ))}
            </div>

            {reportLength === 'custom' && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <label className="block text-sm font-bold text-stone-900 mb-2">Desired Page Count</label>
                <input
                  type="number"
                  min="2"
                  max="50"
                  value={customPages}
                  onChange={(e) => setCustomPages(Math.max(2, Math.min(50, parseInt(e.target.value) || 10)))}
                  className="w-full p-2 border border-stone-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-stone-500 mt-2">Your report will be tailored to approximately {customPages} pages</p>
              </div>
            )}
          </div>

          {/* SECTION 2: Custom Concerns */}
          <div className="border border-stone-200 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-5 h-5 text-purple-600" />
              <div className="flex-1">
                <h3 className="font-bold text-stone-900">Custom Concerns & Focus Areas</h3>
                <p className="text-xs text-stone-500 mt-1">Define specific areas you want the analysis to emphasize</p>
              </div>
              <span className="text-xs font-bold bg-purple-100 text-purple-900 px-2 py-1 rounded">{concerns.length} Areas</span>
            </div>

            {/* Add New Concern */}
            <div className="bg-stone-50 p-4 rounded-lg mb-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Concern Area</label>
                  <input
                    type="text"
                    placeholder="e.g., Supply Chain Risk, Talent Market..."
                    value={newArea}
                    onChange={(e) => setNewArea(e.target.value)}
                    className="w-full p-2 border border-stone-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-2 border border-stone-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="neural-pathway">Expand Neural Pathway</option>
                    <option value="risk-sensitivity">Risk Sensitivity</option>
                    <option value="coverage-gap">Report Coverage Gap</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Description</label>
                <textarea
                  placeholder="Describe what you want analyzed, why it matters, and what you need to understand..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={2}
                  className="w-full p-2 border border-stone-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="text-xs font-bold text-stone-700 block mb-1">Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full p-2 border border-stone-300 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="high">High Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="low">Low Priority</option>
                  </select>
                </div>
                <button
                  onClick={handleAddConcern}
                  disabled={!newArea.trim() || !newDesc.trim()}
                  className="mt-5 flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors disabled:bg-stone-300 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" /> Add Concern
                </button>
              </div>
            </div>

            {/* Template Library */}
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="w-full text-left p-3 bg-blue-50 border border-blue-200 rounded-lg font-bold text-sm text-blue-900 flex items-center justify-between hover:bg-blue-100 transition-colors mb-4"
            >
              <span className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4" /> Use Concern Templates
              </span>
              {showTemplates ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showTemplates && (
              <div className="bg-stone-50 p-4 rounded-lg mb-4 space-y-3 border border-stone-200">
                {Object.entries(CONCERN_TEMPLATES).map(([category, templates]) => (
                  <div key={category}>
                    <button
                      onClick={() => setExpandedTemplate(expandedTemplate === category ? null : category)}
                      className="w-full text-left font-bold text-sm text-stone-900 p-2 hover:bg-stone-200 rounded flex items-center justify-between"
                    >
                      {category === 'neural-pathway' && 'Expand Neural Pathways'}
                      {category === 'risk-sensitivity' && 'Risk Sensitivities'}
                      {category === 'coverage-gap' && 'Coverage Gaps'}
                      {expandedTemplate === category ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {expandedTemplate === category && (
                      <div className="space-y-2 mt-2 pl-2">
                        {templates.map((template, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleAddFromTemplate(template.area, template.description, template.category)}
                            className="w-full text-left p-2 bg-white border border-stone-200 rounded hover:border-blue-400 hover:bg-blue-50 transition-colors text-xs"
                          >
                            <p className="font-bold text-stone-900">{template.area}</p>
                            <p className="text-stone-600 text-[11px] mt-1">{template.description}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* List of Added Concerns */}
            {concerns.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-stone-600 mb-2">Added Focus Areas:</p>
                {concerns.map((concern) => (
                  <div key={concern.id} className="flex items-start gap-3 p-3 bg-white border border-stone-200 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-bold px-2 py-1 rounded ${
                          concern.priority === 'high' ? 'bg-red-100 text-red-900' :
                          concern.priority === 'medium' ? 'bg-yellow-100 text-yellow-900' :
                          'bg-green-100 text-green-900'
                        }`}>
                          {concern.priority.toUpperCase()}
                        </span>
                        <span className="text-xs text-stone-500 bg-stone-100 px-2 py-1 rounded">
                          {concern.category === 'neural-pathway' ? 'Neural Pathway' :
                           concern.category === 'risk-sensitivity' ? 'Risk Sensitivity' :
                           'Coverage Gap'}
                        </span>
                      </div>
                      <p className="font-bold text-sm text-stone-900">{concern.area}</p>
                      <p className="text-xs text-stone-600 mt-1">{concern.description}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveConcern(concern.id)}
                      className="p-2 hover:bg-red-100 rounded transition-colors text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION 3: Copilot Notes */}
          <div className="border border-stone-200 rounded-xl p-6">
            <h3 className="font-bold text-stone-900 mb-2">AI Copilot Guidance (Optional)</h3>
            <p className="text-sm text-stone-600 mb-4">Ask the AI copilot to focus on specific aspects, provide additional context, or request specialized analysis.</p>
            <textarea
              placeholder="E.g., 'Focus on regulatory compliance challenges', 'Compare with similar markets', 'Emphasize talent market risks', etc."
              value={copilotNotes}
              onChange={(e) => setCopilotNotes(e.target.value)}
              rows={3}
              className="w-full p-3 border border-stone-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <p className="text-xs text-stone-500 mt-2">{copilotNotes.length}/500 characters</p>
          </div>

          {/* Summary */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <span className="font-bold">Summary:</span> Your final report will be <strong>{selectedLengthOption?.description}</strong> ({selectedLengthOption?.pageRange.min}-{selectedLengthOption?.pageRange.max} pages)
              {concerns.length > 0 && <>, with focus on <strong>{concerns.length} custom concern{concerns.length !== 1 ? 's' : ''}</strong></>}
              {copilotNotes.trim() && <>, plus additional AI guidance</>}.
            </p>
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
            onClick={handleSave}
            className="px-6 py-2 text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Save Preferences & Continue
          </button>
        </div>
      </div>
    </div>
  );
};
