import React, { useMemo, useState } from 'react';
import {
  TrendingUp, AlertCircle, CheckCircle2, Clock, Target, Globe,
  Layers, Zap, BookOpen, ChevronDown, ChevronUp, Info,
  BarChart3, Users, DollarSign, Lightbulb, ArrowRight, FileText
} from 'lucide-react';
import { ReportParameters } from '../types';
import { CustomAnalysisManager } from '../services/customAnalysisManager';

interface LiveMissionProfileV2Props {
  params: ReportParameters;
  step: number;
}

export const LiveMissionProfileV2: React.FC<LiveMissionProfileV2Props> = ({ params, step }) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    identity: true,
    readiness: true,
    vector: true,
    analysis: true,
    preliminary: true,
    guidance: true
  });

  // Calculate completion metrics
  const completionMetrics = useMemo(() => {
    let completed = 0;
    let total = 0;

    // Core identity
    if (params.organizationName) completed++;
    if (params.country) completed++;
    if (params.industry?.length) completed++;
    total = 3;

    // Strategy
    if (params.strategicIntent?.length) completed++;
    if (params.strategicObjectives?.length) completed++;
    if (params.dueDiligenceDepth) completed++;
    total += 3;

    // Analysis setup
    if (params.selectedModules?.length) completed++;
    if (params.riskTolerance) completed++;
    if (params.customAnalysis?.concerns?.length) completed++;
    total += 3;

    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { completed, total, percentage };
  }, [params]);

  // Calculate mission readiness score
  const readinessScore = useMemo(() => {
    let score = 0;

    // Identity clarity (0-20)
    if (params.organizationName) score += 5;
    if (params.country) score += 5;
    if (params.industry?.length) score += 5;
    if (params.strategicIntent?.length) score += 5;

    // Strategy definition (0-30)
    if (params.strategicObjectives?.length) score += 10;
    if (params.dueDiligenceDepth) score += 10;
    if (params.riskTolerance) score += 10;

    // Analysis readiness (0-30)
    if (params.selectedModules?.length) score += 10;
    if (params.customAnalysis?.concerns?.length) score += 10;
    if (params.customAnalysis?.reportLength) score += 10;

    // Execution clarity (0-20)
    if (params.relationshipStage) score += 5;
    if (params.partnershipSupportNeeds?.length) score += 5;
    if (params.analysisTimeframe) score += 5;
    if (params.additionalContext) score += 5;

    return Math.min(100, score);
  }, [params]);

  // Get readiness color
  const getReadinessColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getReadinessBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-50 border-green-200';
    if (score >= 60) return 'bg-blue-50 border-blue-200';
    if (score >= 40) return 'bg-yellow-50 border-yellow-200';
    return 'bg-orange-50 border-orange-200';
  };

  // Generate preliminary report snippets based on current data
  const preliminaryReport = useMemo(() => {
    const sections: { title: string; content: string; confidence: number }[] = [];

    // Executive Summary
    if (params.organizationName && params.country && params.strategicIntent?.length) {
      sections.push({
        title: 'Executive Summary',
        content: `${params.organizationName} is pursuing strategic expansion into ${params.country} with focus on ${params.strategicIntent.join(', ')}. Current analysis completeness: ${completionMetrics.percentage}%.`,
        confidence: completionMetrics.percentage
      });
    }

    // Market Context
    if (params.country && params.industry?.length) {
      sections.push({
        title: 'Market Context',
        content: `Target market: ${params.country} (Region: ${params.region || 'Global'}). Focus sectors: ${params.industry.join(', ')}. Analysis methodologies active: ${params.selectedModules?.length || 0} modules.`,
        confidence: Math.min(100, (params.selectedModules?.length || 0) * 15)
      });
    }

    // Strategic Positioning
    if (params.strategicObjectives?.length) {
      sections.push({
        title: 'Strategic Objectives',
        content: `Key objectives: ${params.strategicObjectives.join(', ')}. Risk tolerance: ${params.riskTolerance || 'Pending'}. Timeline: ${params.analysisTimeframe || 'Pending'}.`,
        confidence: 70
      });
    }

    // Custom Analysis Status
    if (params.customAnalysis?.concerns?.length) {
      const concerns = params.customAnalysis.concerns;
      const highPriority = concerns.filter((c: any) => c.priority === 'high');
      sections.push({
        title: 'Custom Analysis Areas',
        content: `${concerns.length} custom analysis areas identified: ${highPriority.length} high-priority, focus on ${concerns.slice(0, 2).map((c: any) => c.area).join(', ')}.`,
        confidence: 85
      });
    }

    return sections;
  }, [params, completionMetrics]);

  // AI Guidance based on current step and completeness
  const generateGuidance = () => {
    const insights: { type: 'info' | 'warning' | 'success' | 'suggestion'; message: string }[] = [];

    if (step === 1 || step === 2) {
      if (!params.organizationName) {
        insights.push({
          type: 'warning',
          message: 'Define your organizational identity first - this anchors all analysis decisions.'
        });
      }
      if (!params.country) {
        insights.push({
          type: 'warning',
          message: 'Select target country to enable geopolitical and regulatory risk assessment.'
        });
      }
      if (params.country && params.industry?.length) {
        insights.push({
          type: 'success',
          message: `✓ Excellent: You've defined market context (${params.country}, ${params.industry.join(', ')}).`
        });
      }
    }

    if (step === 3) {
      if (!params.strategicIntent?.length) {
        insights.push({
          type: 'warning',
          message: 'Clarify strategic intent - this determines which analysis modules matter most.'
        });
      }
      if (!params.dueDiligenceDepth) {
        insights.push({
          type: 'suggestion',
          message: 'Set due diligence depth to calibrate report depth and analysis rigor.'
        });
      }
    }

    if (step === 4) {
      if (!params.selectedModules?.length) {
        insights.push({
          type: 'warning',
          message: 'Select analysis modules to activate specific intelligence pathways.'
        });
      }
      if (!params.customAnalysis?.concerns?.length) {
        insights.push({
          type: 'suggestion',
          message: 'Consider adding custom analysis concerns to address specific strategic questions.'
        });
      }
      if (params.customAnalysis?.concerns?.length) {
        insights.push({
          type: 'success',
          message: `✓ ${params.customAnalysis.concerns.length} custom concerns added - these will be prioritized in final report.`
        });
      }
    }

    if (readinessScore >= 70) {
      insights.push({
        type: 'success',
        message: `✓ Mission is ${readinessScore >= 80 ? 'ready for' : 'approaching'} report generation. You have ~70% of preliminary analysis available.`
      });
    }

    return insights;
  };

  const guidance = generateGuidance();
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="space-y-4 h-full overflow-y-auto pr-4">
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4 z-10">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-bold text-blue-900 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              LIVE MISSION PROFILE
            </h3>
            <p className="text-xs text-blue-700 mt-1">
              Dynamic report preview • Real-time guidance • Step {step}/6
            </p>
          </div>
          <div className="text-right">
            <div className={`text-xl font-bold ${getReadinessColor(readinessScore)}`}>
              {readinessScore}%
            </div>
            <p className="text-xs text-stone-600">Mission Readiness</p>
          </div>
        </div>
      </div>

      {/* Principal Identity Section */}
      <div
        className={`border rounded-lg overflow-hidden transition-all ${
          params.organizationName
            ? 'border-green-200 bg-green-50'
            : 'border-stone-200 bg-stone-50'
        }`}
      >
        <button
          onClick={() => toggleSection('identity')}
          className="w-full p-3 flex items-center justify-between hover:bg-stone-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-stone-600" />
            <span className="font-semibold text-sm text-stone-900">Principal Identity</span>
          </div>
          {expandedSections.identity ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        {expandedSections.identity && (
          <div className="px-3 pb-3 space-y-2 border-t border-stone-200 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-600">Organization:</span>
              <span className="font-semibold">{params.organizationName || 'Pending'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Type:</span>
              <span className="font-semibold">{params.organizationType || 'Undefined'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Scale:</span>
              <span className="font-semibold">{params.headcountBand || 'Unknown'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Mission Readiness Score */}
      <div
        className={`border rounded-lg overflow-hidden ${
          getReadinessBgColor(readinessScore)
        }`}
      >
        <button
          onClick={() => toggleSection('readiness')}
          className="w-full p-3 flex items-center justify-between hover:bg-opacity-75 transition-colors"
        >
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-stone-600" />
            <span className="font-semibold text-sm text-stone-900">Mission Readiness</span>
          </div>
          {expandedSections.readiness ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        {expandedSections.readiness && (
          <div className="px-3 pb-3 border-t border-current border-opacity-20 space-y-2">
            {/* Progress bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-stone-700">Profile Completion</span>
                <span className="font-semibold">{completionMetrics.percentage}%</span>
              </div>
              <div className="w-full h-2 bg-white bg-opacity-40 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    readinessScore >= 80
                      ? 'bg-green-500'
                      : readinessScore >= 60
                      ? 'bg-blue-500'
                      : readinessScore >= 40
                      ? 'bg-yellow-500'
                      : 'bg-orange-500'
                  }`}
                  style={{ width: `${readinessScore}%` }}
                />
              </div>
            </div>

            {/* Readiness factors */}
            <div className="space-y-1 text-xs mt-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-3.5 h-3.5 ${params.organizationName ? 'text-green-600' : 'text-stone-400'}`} />
                <span className={params.organizationName ? 'text-stone-700' : 'text-stone-500'}>
                  Identity Defined
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-3.5 h-3.5 ${params.country ? 'text-green-600' : 'text-stone-400'}`} />
                <span className={params.country ? 'text-stone-700' : 'text-stone-500'}>
                  Market Selected
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-3.5 h-3.5 ${params.strategicIntent?.length ? 'text-green-600' : 'text-stone-400'}`} />
                <span className={params.strategicIntent?.length ? 'text-stone-700' : 'text-stone-500'}>
                  Strategy Outlined
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-3.5 h-3.5 ${params.selectedModules?.length ? 'text-green-600' : 'text-stone-400'}`} />
                <span className={params.selectedModules?.length ? 'text-stone-700' : 'text-stone-500'}>
                  {params.selectedModules?.length || '0'} Analysis Modules Active
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mission Vector */}
      <div className="border border-stone-200 rounded-lg overflow-hidden bg-white">
        <button
          onClick={() => toggleSection('vector')}
          className="w-full p-3 flex items-center justify-between hover:bg-stone-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-stone-600" />
            <span className="font-semibold text-sm text-stone-900">Mission Vector</span>
          </div>
          {expandedSections.vector ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
        {expandedSections.vector && (
          <div className="px-3 pb-3 space-y-2 border-t border-stone-200 text-xs">
            <div className="flex justify-between">
              <span className="text-stone-600">Target:</span>
              <span className="font-semibold">{params.country || 'Global'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Sector(s):</span>
              <span className="font-semibold">{params.industry?.join(', ') || 'Undefined'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Intent:</span>
              <span className="font-semibold text-xs">
                {params.strategicIntent?.slice(0, 2).join(', ') || 'Pending'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-600">Risk Appetite:</span>
              <span className="font-semibold">{params.riskTolerance || 'Pending'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Custom Analysis Status */}
      {params.customAnalysis?.concerns?.length > 0 && (
        <div className="border border-indigo-200 rounded-lg overflow-hidden bg-indigo-50">
          <button
            onClick={() => toggleSection('analysis')}
            className="w-full p-3 flex items-center justify-between hover:bg-indigo-100 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-indigo-600" />
              <span className="font-semibold text-sm text-indigo-900">
                Custom Analysis ({params.customAnalysis.concerns.length})
              </span>
            </div>
            {expandedSections.analysis ? (
              <ChevronUp className="w-4 h-4 text-indigo-600" />
            ) : (
              <ChevronDown className="w-4 h-4 text-indigo-600" />
            )}
          </button>
          {expandedSections.analysis && (
            <div className="px-3 pb-3 space-y-2 border-t border-indigo-200 text-xs">
              {params.customAnalysis.concerns.slice(0, 3).map((concern: any) => (
                <div key={concern.id} className="flex items-start gap-2 pb-2 border-b border-indigo-100 last:border-b-0">
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                    concern.priority === 'high'
                      ? 'bg-red-100 text-red-700'
                      : concern.priority === 'medium'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {concern.priority.toUpperCase()}
                  </span>
                  <div>
                    <div className="font-semibold text-indigo-900">{concern.area}</div>
                    <div className="text-indigo-700 text-xs mt-0.5">{concern.description}</div>
                  </div>
                </div>
              ))}
              {params.customAnalysis.concerns.length > 3 && (
                <div className="text-indigo-700 font-semibold pt-1">
                  +{params.customAnalysis.concerns.length - 3} more areas
                </div>
              )}
              {params.customAnalysis.reportLength && (
                <div className="pt-2 mt-2 border-t border-indigo-200">
                  <span className="text-stone-600">Report Length: </span>
                  <span className="font-semibold capitalize">{params.customAnalysis.reportLength}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Preliminary Report Preview */}
      <div className="border border-blue-200 rounded-lg overflow-hidden bg-blue-50">
        <button
          onClick={() => toggleSection('preliminary')}
          className="w-full p-3 flex items-center justify-between hover:bg-blue-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span className="font-semibold text-sm text-blue-900">
              Preliminary Report (70% Complete)
            </span>
          </div>
          {expandedSections.preliminary ? (
            <ChevronUp className="w-4 h-4 text-blue-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-blue-600" />
          )}
        </button>
        {expandedSections.preliminary && (
          <div className="px-3 pb-3 space-y-3 border-t border-blue-200">
            {preliminaryReport.length > 0 ? (
              preliminaryReport.map((section, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-xs text-blue-900">{section.title}</h4>
                    <div className="flex items-center gap-1">
                      <div className="h-1.5 w-16 bg-stone-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${section.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs text-stone-600">{section.confidence}%</span>
                    </div>
                  </div>
                  <p className="text-xs text-blue-900 leading-relaxed italic">
                    {section.content}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-xs text-blue-700">
                Report will populate as you complete profile inputs...
              </p>
            )}
          </div>
        )}
      </div>

      {/* AI Guidance Section */}
      <div className="border border-amber-200 rounded-lg overflow-hidden bg-amber-50">
        <button
          onClick={() => toggleSection('guidance')}
          className="w-full p-3 flex items-center justify-between hover:bg-amber-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-600" />
            <span className="font-semibold text-sm text-amber-900">Consultant Guidance</span>
          </div>
          {expandedSections.guidance ? (
            <ChevronUp className="w-4 h-4 text-amber-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-amber-600" />
          )}
        </button>
        {expandedSections.guidance && (
          <div className="px-3 pb-3 space-y-2 border-t border-amber-200">
            {guidance.length > 0 ? (
              guidance.map((insight, idx) => (
                <div key={idx} className={`p-2 rounded text-xs flex gap-2 ${
                  insight.type === 'success'
                    ? 'bg-green-100 text-green-800 border border-green-200'
                    : insight.type === 'warning'
                    ? 'bg-red-100 text-red-800 border border-red-200'
                    : insight.type === 'suggestion'
                    ? 'bg-blue-100 text-blue-800 border border-blue-200'
                    : 'bg-stone-100 text-stone-800 border border-stone-200'
                }`}>
                  <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  <span>{insight.message}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-amber-700">Guidance will appear as you progress...</p>
            )}
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="sticky bottom-0 bg-stone-50 border border-stone-200 rounded-lg p-3 text-xs space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-stone-600">Status:</span>
          <span className="font-semibold">
            {readinessScore >= 70 ? '✓ Ready for Report' : `${completionMetrics.percentage}% Complete`}
          </span>
        </div>
        {readinessScore >= 70 && (
          <div className="text-green-700 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Preliminary analysis shows ~70% of final report is available
          </div>
        )}
      </div>
    </div>
  );
};
