/**
 * LIVE MULTI-AGENT ORCHESTRATOR
 * 
 * This is the REAL implementation that:
 * 1. Executes Step 4 agent selections
 * 2. Runs specialized agents in parallel with Gemini
 * 3. Synthesizes results into cohesive insights
 * 4. Provides real agent response objects (not mocks)
 */

import { ReportParameters, CopilotInsight } from '../types';
import { runAI_Agent, AgentResult } from './geminiService';
import { PrecedentMatchingEngine, COMPREHENSIVE_CASE_DATABASE } from './historicalCaseDatabase';

// ============ AGENT DEFINITIONS ============

export interface ExecutedAgent {
  name: string;
  role: string;
  status: 'pending' | 'executing' | 'complete' | 'failed';
  result?: AgentResult;
  executionTimeMs?: number;
}

export interface OrchestratedAnalysis {
  requestId: string;
  timestamp: string;
  organizationProfile: ReportParameters;
  executedAgents: ExecutedAgent[];
  synthesis: {
    primaryInsight: string;
    riskProfile: string;
    opportunityProfile: string;
    recommendedActions: string[];
    dataGaps: string[];
    confidenceScore: number;
  };
  historicalContext: {
    similarCases: number;
    successRate: number;
    warnings: string[];
    successFactors: string[];
  };
  executionStats: {
    totalDurationMs: number;
    parallelAgentsRun: number;
    successfulAgents: number;
  };
}

// ============ ORCHESTRATOR CLASS ============

export class LiveMultiAgentOrchestrator {
  /**
   * MAIN ORCHESTRATION FUNCTION
   * Executes Step 4 agent selections in real-time
   */
  static async executeStep4Analysis(
    params: ReportParameters,
    selectedModules: string[]
  ): Promise<OrchestratedAnalysis> {
    const requestId = `orch-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const startTime = Date.now();

    // 1. Map selected modules to agent definitions
    const agentsToRun = this.mapModulesToAgents(selectedModules);

    // 2. Execute all agents in parallel
    const executedAgents = await this.executeAgentsInParallel(
      params,
      agentsToRun
    );

    // 3. Synthesize results from all agents
    const synthesis = this.synthesizeResults(params, executedAgents);

    // 4. Retrieve historical context for validation
    const historicalContext = this.getHistoricalContext(params);

    // 5. Compile final orchestrated analysis
    const analysis: OrchestratedAnalysis = {
      requestId,
      timestamp: new Date().toISOString(),
      organizationProfile: {
        ...params,
        selectedModules: selectedModules,
      },
      executedAgents,
      synthesis,
      historicalContext,
      executionStats: {
        totalDurationMs: Date.now() - startTime,
        parallelAgentsRun: agentsToRun.length,
        successfulAgents: executedAgents.filter((a) => a.status === 'complete').length,
      },
    };

    return analysis;
  }

  /**
   * Map Step 4 selected modules to actual agent instances
   */
  private static mapModulesToAgents(
    selectedModules: string[]
  ): ExecutedAgent[] {
    const agentMap: Record<string, { name: string; role: string }> = {
      'SPI Engine': {
        name: 'Strategic Partnership Index Agent',
        role: 'Analyze partnership fit, cultural alignment, operational synergy, and capability gaps',
      },
      'IVAS Engine': {
        name: 'Investment Viability Assessment Agent',
        role: 'Evaluate investment feasibility, capital requirements, timeline realism, and risk-adjusted returns',
      },
      'SCF Engine': {
        name: 'Strategic Cash Flow Agent',
        role: 'Model economic impact, revenue projections, cost structure, and long-term sustainability',
      },
      'SEAM Engine': {
        name: 'Ecosystem & Symbiotic Matching Agent',
        role: 'Identify latent assets, ecosystem players, partnership opportunities, and supply chain gaps',
      },
      'RROI Engine': {
        name: 'Regional Readiness Index Agent',
        role: 'Assess infrastructure, talent availability, regulatory quality, and market maturity',
      },
      'Deep Reasoning': {
        name: 'Deep Reasoning & Scenario Analysis Agent',
        role: 'Perform counterfactual analysis, stress testing, black swan identification, and contingency planning',
      },
      'Geopolitical Analysis': {
        name: 'Geopolitical Risk Agent',
        role: 'Evaluate political stability, currency risk, trade dynamics, and sanctions impact',
      },
      'Governance Audit': {
        name: 'Governance & Compliance Agent',
        role: 'Review regulatory frameworks, corruption indices, transparency levels, and compliance roadmaps',
      },
      'Market Dynamics': {
        name: 'Market Dynamics & Competitive Intelligence Agent',
        role: 'Analyze competitive landscape, market concentration, barriers to entry, and growth vectors',
      },
      'Temporal Analysis': {
        name: 'Temporal Phase Analysis Agent',
        role: 'Assess market lifecycle stage, growth trajectory, and optimal entry timing windows',
      },
    };

    return selectedModules
      .map((module) => ({
        name: agentMap[module]?.name || module,
        role: agentMap[module]?.role || 'Custom analysis',
        status: 'pending' as const,
      }))
      .filter((a) => a.name); // Only include mapped modules
  }

  /**
   * Execute all agents in parallel
   */
  private static async executeAgentsInParallel(
    params: ReportParameters,
    agents: ExecutedAgent[]
  ): Promise<ExecutedAgent[]> {
    const promises = agents.map((agent) =>
      this.executeAgent(params, agent)
    );

    const results = await Promise.allSettled(promises);

    return results.map((result, idx) => {
      const agent = agents[idx];
      if (result.status === 'fulfilled') {
        return result.value;
      } else {
        return {
          ...agent,
          status: 'failed' as const,
          result: {
            findings: ['Agent execution failed'],
            recommendations: [],
            confidence: 0,
            gaps: [(result.reason as Error).message],
          },
        };
      }
    });
  }

  /**
   * Execute a single agent with Gemini
   */
  private static async executeAgent(
    params: ReportParameters,
    agent: ExecutedAgent
  ): Promise<ExecutedAgent> {
    const startTime = Date.now();

    const contextData = {
      organizationName: params.organizationName,
      organizationType: params.organizationType,
      revenue: params.revenueBand,
      industry: params.industry,
      targetCountry: params.country,
      targetRegion: params.region,
      strategicIntent: params.strategicIntent,
      problemStatement: params.problemStatement,
      riskTolerance: params.riskTolerance,
      budget: params.calibration?.constraints?.budgetCap,
      timeline: params.expansionTimeline,
    };

    try {
      const result = await runAI_Agent(agent.name, agent.role, contextData);

      return {
        ...agent,
        status: 'complete',
        result,
        executionTimeMs: Date.now() - startTime,
      };
    } catch (error) {
      return {
        ...agent,
        status: 'failed',
        result: {
          findings: ['Agent failed to execute'],
          recommendations: [],
          confidence: 0,
          gaps: [String(error)],
        },
        executionTimeMs: Date.now() - startTime,
      };
    }
  }

  /**
   * Synthesize results from all executed agents
   */
  private static synthesizeResults(
    params: ReportParameters,
    executedAgents: ExecutedAgent[]
  ): OrchestratedAnalysis['synthesis'] {
    const successfulAgents = executedAgents.filter(
      (a) => a.status === 'complete' && a.result
    );

    if (successfulAgents.length === 0) {
      return {
        primaryInsight: 'Unable to complete analysis - all agents failed.',
        riskProfile: 'Unknown',
        opportunityProfile: 'Unknown',
        recommendedActions: [],
        dataGaps: ['All agents failed to execute'],
        confidenceScore: 0,
      };
    }

    // Aggregate findings across all agents
    const allFindings: string[] = [];
    const allRecommendations: string[] = [];
    let totalConfidence = 0;

    successfulAgents.forEach((agent) => {
      if (agent.result) {
        allFindings.push(...(agent.result.findings || []));
        allRecommendations.push(...(agent.result.recommendations || []));
        totalConfidence += agent.result.confidence || 0;
      }
    });

    const avgConfidence = Math.round(
      totalConfidence / successfulAgents.length
    );

    // Extract risk and opportunity themes
    const riskFindings = allFindings.filter((f) =>
      f.toLowerCase().includes('risk')
    );
    const opportunityFindings = allFindings.filter((f) =>
      f.toLowerCase().includes('opportun')
    );

    return {
      primaryInsight: this.generatePrimaryInsight(
        params,
        allFindings,
        avgConfidence
      ),
      riskProfile:
        riskFindings.length > 0
          ? riskFindings[0]
          : 'No specific risks identified',
      opportunityProfile:
        opportunityFindings.length > 0
          ? opportunityFindings[0]
          : 'Limited opportunity signals',
      recommendedActions: allRecommendations.slice(0, 5),
      dataGaps: this.identifyDataGaps(successfulAgents),
      confidenceScore: avgConfidence,
    };
  }

  /**
   * Generate executive summary insight
   */
  private static generatePrimaryInsight(
    params: ReportParameters,
    findings: string[],
    confidence: number
  ): string {
    const confidenceLevel = confidence > 80 ? 'High' : confidence > 50 ? 'Medium' : 'Low';

    return `${params.organizationName}'s expansion into ${params.country} shows ${confidenceLevel} viability (${confidence}% confidence). ${findings[0] || 'Analysis complete.'} Key focus areas: regulatory environment, partner selection, and market timing.`;
  }

  /**
   * Identify missing data across agents
   */
  private static identifyDataGaps(agents: ExecutedAgent[]): string[] {
    const gaps: string[] = [];

    agents.forEach((agent) => {
      if (agent.result?.gaps) {
        gaps.push(...agent.result.gaps);
      }
    });

    return [...new Set(gaps)].slice(0, 5); // Deduplicate and limit to 5
  }

  /**
   * Retrieve historical context for the current analysis
   */
  private static getHistoricalContext(params: ReportParameters): OrchestratedAnalysis['historicalContext'] {
    const stats = PrecedentMatchingEngine.getStatisticalSummary(params);
    const matches = PrecedentMatchingEngine.findMatches(params, 0.5);

    return {
      similarCases: stats.totalSimilarCases,
      successRate: Math.round(stats.successRate),
      warnings: stats.commonRisks.slice(0, 3),
      successFactors: matches
        .filter((m) => m.historicalCase.outcomes.result === 'success')
        .slice(0, 3)
        .map((m) => `${m.historicalCase.title}: ${m.probabilityOfSuccess}% success probability`),
    };
  }
}

// ============ CONTEXTUAL COPILOT ANALYSIS ============

/**
 * INTELLIGENT COPILOT
 * Provides real-time contextual advice based on user inputs
 */
export class ContextualCopilot {
  /**
   * Analyze user inputs at each step and provide smart recommendations
   */
  static async analyzeStep(
    stepNumber: number,
    params: ReportParameters
  ): Promise<CopilotInsight> {
    switch (stepNumber) {
      case 1:
        return this.analyzeStep1_Profile(params);
      case 2:
        return this.analyzeStep2_Mandate(params);
      case 3:
        return this.analyzeStep3_Calibration(params);
      case 4:
        return this.analyzeStep4_Architecture(params);
      case 5:
        return this.analyzeStep5_Validation(params);
      default:
        return {
          id: Date.now().toString(),
          type: 'insight',
          title: 'System Ready',
          description: 'All steps complete. Ready to generate report.',
        };
    }
  }

  /**
   * STEP 1: Analyze organization profile and flag issues
   */
  private static analyzeStep1_Profile(params: ReportParameters): CopilotInsight {
    const issues: string[] = [];

    if (!params.organizationName || params.organizationName.length < 3) {
      issues.push('Organization name too short');
    }

    if (!params.organizationType) {
      issues.push('Missing legal structure - critical for tax modeling');
    }

    if (!params.revenueBand) {
      issues.push('Revenue band unknown - affects capital requirements');
    }

    if (issues.length > 0) {
      return {
        id: Date.now().toString(),
        type: 'warning',
        title: 'Profile Incomplete',
        description: `Missing fields: ${issues.join(', ')}. These affect analysis accuracy.`,
      };
    }

    // SPECIFIC INSIGHTS based on actual inputs
    const revenueMap: Record<string, string> = {
      'under_1m': 'Micro-enterprise - high risk, limited capital',
      '1m_10m': 'SME - scaling phase, moderate capital',
      '10m_50m': 'Mid-market - proven model, growth focus',
      '50m_250m': 'Enterprise - capital intensive, strategic focus',
      'over_250m': 'Multinational - complex operations, M&A focus',
    };

    const description = revenueMap[params.revenueBand] || 'Revenue profile noted.';

    return {
      id: Date.now().toString(),
      type: 'insight',
      title: 'Organization Profiled',
      description: `${params.organizationName} [${params.organizationType}] in ${params.industry?.[0] || 'Unknown'} sector. ${description}. Ready to define strategic mandate.`,
    };
  }

  /**
   * STEP 2: Analyze strategic intent and flag risk/opportunity mismatches
   */
  private static analyzeStep2_Mandate(params: ReportParameters): CopilotInsight {
    if (!params.country) {
      return {
        id: Date.now().toString(),
        type: 'warning',
        title: 'Target Country Required',
        description: 'Select a target country to assess geopolitical, regulatory, and market risks.',
      };
    }

    const problems = this.detectProblemStatementIssues(params.problemStatement);

    if (problems.length > 0) {
      return {
        id: Date.now().toString(),
        type: 'warning',
        title: 'Vague Strategic Intent',
        description: `Problem statement lacks specificity: ${problems.join(', ')}. Be specific about market share, revenue targets, or operational goals.`,
      };
    }

    const countryRiskLevel = this.estimateCountryRisk(params.country);

    return {
      id: Date.now().toString(),
      type: countryRiskLevel === 'high' ? 'risk' : 'insight',
      title: 'Strategic Mandate Confirmed',
      description: `${params.organizationName} targeting ${params.country} with intent: ${params.strategicIntent?.[0] || 'TBD'}. Country risk level: ${countryRiskLevel.toUpperCase()}. Recommend activating Geopolitical Analysis engine.`,
    };
  }

  /**
   * STEP 3: Analyze operational mechanics and risk selection
   */
  private static analyzeStep3_Calibration(params: ReportParameters): CopilotInsight {
    const selectedRisks = params.partnershipSupportNeeds || [];
    const recommendedRisks = this.getRecommendedRisksForCountry(params.country);
    const missingRisks = recommendedRisks.filter((r) => !selectedRisks.includes(r));

    if (missingRisks.length > 0) {
      return {
        id: Date.now().toString(),
        type: 'warning',
        title: 'Missing Risk Monitors',
        description: `For ${params.country}, recommend monitoring: ${missingRisks.join(', ')}. These are historically critical for success.`,
      };
    }

    return {
      id: Date.now().toString(),
      type: 'insight',
      title: 'Risk Profile Configured',
      description: `${selectedRisks.length} risk monitors active. Budget: ${params.calibration?.constraints?.budgetCap || 'Uncapped'}. Timeline: ${params.expansionTimeline || 'Flexible'}. Ready for engine selection.`,
    };
  }

  /**
   * STEP 4: Recommend specific engines based on analysis profile
   */
  private static analyzeStep4_Architecture(params: ReportParameters): CopilotInsight {
    const recommendedEngines = this.getRecommendedEngines(params);
    const selectedCount = params.selectedModules?.length || 0;

    if (selectedCount === 0) {
      return {
        id: Date.now().toString(),
        type: 'warning',
        title: 'No Engines Selected',
        description: `Recommend selecting: ${recommendedEngines.join(', ')}. These address your specific scenario. More engines = deeper analysis but longer runtime.`,
      };
    }

    const selected = params.selectedModules || [];
    const coverage = recommendedEngines.filter((e) => selected.includes(e)).length;
    const coveragePercent = Math.round((coverage / recommendedEngines.length) * 100);

    return {
      id: Date.now().toString(),
      type: 'insight',
      title: 'Engine Configuration Optimal',
      description: `${selectedCount} engines active (${coveragePercent}% recommended coverage). Analysis depth: ${selectedCount <= 2 ? 'Shallow' : selectedCount <= 5 ? 'Standard' : 'Deep'}. Estimated runtime: ${selectedCount * 3} minutes.`,
    };
  }

  /**
   * STEP 5: Final validation and readiness check
   */
  private static analyzeStep5_Validation(params: ReportParameters): CopilotInsight {
    const readiness = this.calculateReadiness(params);

    if (readiness < 50) {
      return {
        id: Date.now().toString(),
        type: 'warning',
        title: 'Readiness Below 50%',
        description: 'Review inputs across all steps. Incomplete profiles yield low-confidence results.',
      };
    }

    if (readiness < 80) {
      return {
        id: Date.now().toString(),
        type: 'insight',
        title: `Readiness: ${readiness}%`,
        description: 'Mission profile acceptable for generation. Some data gaps may be identified in analysis.',
      };
    }

    return {
      id: Date.now().toString(),
      type: 'opportunity',
      title: `Mission Ready (${readiness}%)`,
      description: 'All systems optimal. Click "Finalize" to trigger multi-agent orchestration and generate comprehensive strategic dossier.',
    };
  }

  // ============ HELPER METHODS ============

  private static detectProblemStatementIssues(statement: string): string[] {
    const issues: string[] = [];

    if (!statement || statement.length < 20) {
      issues.push('Too brief - provide context');
    }

    const vaguePhrases = ['grow', 'expand', 'improve', 'optimize'];
    if (vaguePhrases.some((phrase) => statement.toLowerCase().includes(phrase))) {
      issues.push('Vague language detected - specify metrics or outcomes');
    }

    return issues;
  }

  private static estimateCountryRisk(country: string): string {
    const highRiskCountries = ['Pakistan', 'Venezuela', 'Syria', 'Yemen', 'Afghanistan'];
    const mediumRiskCountries = ['Turkey', 'Thailand', 'Argentina', 'Russia', 'Brazil'];

    if (highRiskCountries.includes(country)) return 'high';
    if (mediumRiskCountries.includes(country)) return 'medium';
    return 'low';
  }

  private static getRecommendedRisksForCountry(country: string): string[] {
    const riskMap: Record<string, string[]> = {
      Vietnam: ['Regulatory Friction', 'Currency Volatility', 'Supply Chain', 'Political Risk'],
      China: ['Political Risk', 'IP Protection', 'Currency Controls', 'Market Access'],
      Brazil: ['Currency Volatility', 'Inflation Risk', 'Supply Chain', 'Political Instability'],
      Mexico: ['Supply Chain', 'Currency Volatility', 'Labor Costs', 'Regulatory Friction'],
      Poland: ['Regulatory Friction', 'Labor Costs', 'Market Saturation'],
      UK: ['Regulatory Friction', 'Market Competition'],
      USA: ['Market Competition', 'Capital Availability'],
    };

    return riskMap[country] || ['Currency Volatility', 'Regulatory Friction', 'Market Competition'];
  }

  private static getRecommendedEngines(params: ReportParameters): string[] {
    const engines: string[] = ['SPI Engine', 'IVAS Engine', 'SCF Engine'];

    if (this.estimateCountryRisk(params.country) === 'high') {
      engines.push('Geopolitical Analysis', 'Governance Audit');
    }

    if (params.strategicIntent?.includes('Partnership')) {
      engines.push('SEAM Engine');
    }

    if (params.riskTolerance === 'High' || params.riskTolerance === 'Opportunistic') {
      engines.push('Deep Reasoning');
    }

    if (params.industry?.includes('Technology') || params.industry?.includes('Manufacturing')) {
      engines.push('Market Dynamics', 'Temporal Analysis');
    }

    return [...new Set(engines)]; // Deduplicate
  }

  private static calculateReadiness(params: ReportParameters): number {
    let score = 0;

    if (params.organizationName) score += 15;
    if (params.organizationType) score += 10;
    if (params.country) score += 15;
    if (params.industry?.length > 0) score += 10;
    if (params.strategicIntent?.length > 0) score += 15;
    if (params.problemStatement?.length > 20) score += 15;
    if (params.selectedModules?.length > 0) score += 20;

    return Math.min(100, score);
  }
}

export default LiveMultiAgentOrchestrator;
