/**
 * CUSTOM ANALYSIS & PREFERENCES SERVICE
 * 
 * Allows users to:
 * 1. Add custom concern areas beyond standard modules
 * 2. Specify regional/contextual concerns
 * 3. Request specific report coverage
 * 4. Set desired report length
 * 5. Integrate everything into final analysis
 */

export interface CustomConcern {
  id: string;
  area: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: 'neural-pathway' | 'risk-sensitivity' | 'coverage-gap';
  addedAt: Date;
}

export interface ReportLengthPreference {
  preference: 'brief' | 'standard' | 'comprehensive' | 'custom';
  pageRange: { min: number; max: number };
  description: string;
}

export interface AnalysisPreferences {
  customConcerns: CustomConcern[];
  reportLength: ReportLengthPreference;
  requestedCoverage: string[];
  regionalFocus: string[];
  copilotNotes: string;
}

export const REPORT_LENGTH_OPTIONS: ReportLengthPreference[] = [
  {
    preference: 'brief',
    pageRange: { min: 2, max: 5 },
    description: 'Quick overview - Executive summary format'
  },
  {
    preference: 'standard',
    pageRange: { min: 6, max: 12 },
    description: 'Balanced - Comprehensive but concise'
  },
  {
    preference: 'comprehensive',
    pageRange: { min: 13, max: 25 },
    description: 'Deep dive - Full analysis with all details'
  },
  {
    preference: 'custom',
    pageRange: { min: 2, max: 50 },
    description: 'Custom range - You set the desired page count'
  }
];

/**
 * Custom Analysis Manager
 * Handles user-defined analysis parameters and preferences
 */
export class CustomAnalysisManager {
  
  /**
   * Add a custom concern to the analysis
   */
  static addCustomConcern(
    area: string,
    description: string,
    priority: 'high' | 'medium' | 'low' = 'medium',
    category: 'neural-pathway' | 'risk-sensitivity' | 'coverage-gap' = 'coverage-gap'
  ): CustomConcern {
    return {
      id: `custom_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      area,
      description,
      priority,
      category,
      addedAt: new Date()
    };
  }

  /**
   * Validate custom concern
   */
  static validateConcern(concern: CustomConcern): {
    valid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (!concern.area || concern.area.trim().length === 0) {
      errors.push('Concern area is required');
    }
    if (!concern.description || concern.description.trim().length === 0) {
      errors.push('Description is required');
    }
    if (concern.area && concern.area.length > 100) {
      errors.push('Area should be under 100 characters');
    }
    if (concern.description && concern.description.length > 500) {
      errors.push('Description should be under 500 characters');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Format custom concerns for agent context
   */
  static formatConcernsForContext(concerns: CustomConcern[]): string {
    if (concerns.length === 0) return '';

    const grouped = {
      'neural-pathway': concerns.filter(c => c.category === 'neural-pathway'),
      'risk-sensitivity': concerns.filter(c => c.category === 'risk-sensitivity'),
      'coverage-gap': concerns.filter(c => c.category === 'coverage-gap')
    };

    let context = '\n### USER-DEFINED ANALYSIS FOCUS AREAS:\n\n';

    if (grouped['neural-pathway'].length > 0) {
      context += '**Active Neural Pathway Expansions:**\n';
      grouped['neural-pathway'].forEach(c => {
        context += `- [${c.priority.toUpperCase()}] ${c.area}: ${c.description}\n`;
      });
      context += '\n';
    }

    if (grouped['risk-sensitivity'].length > 0) {
      context += '**Custom Risk Sensitivities:**\n';
      grouped['risk-sensitivity'].forEach(c => {
        context += `- [${c.priority.toUpperCase()}] ${c.area}: ${c.description}\n`;
      });
      context += '\n';
    }

    if (grouped['coverage-gap'].length > 0) {
      context += '**Requested Report Coverage Areas:**\n';
      grouped['coverage-gap'].forEach(c => {
        context += `- [${c.priority.toUpperCase()}] ${c.area}: ${c.description}\n`;
      });
      context += '\n';
    }

    return context;
  }

  /**
   * Generate custom analysis prompt for copilot
   */
  static generateCopilotPrompt(
    concern: CustomConcern,
    context: any
  ): string {
    const basePrompt = `You are analyzing a strategic intelligence request with a custom focus area.

CONCERN AREA: ${concern.area}
DESCRIPTION: ${concern.description}
PRIORITY: ${concern.priority}

CONTEXT:
- Organization: ${context.organizationName}
- Target Market: ${context.country}
- Industry: ${context.industry?.join(', ') || 'Multi-sector'}
- Strategic Intent: ${context.strategicIntent?.join(', ') || 'Not specified'}

Please provide:
1. Analysis specifically addressing this concern
2. How this concern affects the overall strategy
3. Recommended mitigation or exploitation strategies
4. Historical precedents relevant to this concern
5. Data/research needed for deeper investigation

Focus on practical, actionable insights tailored to their specific concern.`;

    return basePrompt;
  }

  /**
   * Calculate report page estimate based on preference and content
   */
  static estimateReportPages(
    preference: ReportLengthPreference,
    contentSections: number,
    customConcernCount: number,
    customPageRequest?: number
  ): { min: number; max: number; recommended: number } {
    let min = preference.pageRange.min;
    let max = preference.pageRange.max;

    // Add pages for custom concerns (0.5-1 page per concern)
    const customConcernPages = Math.ceil(customConcernCount * 0.75);
    min += customConcernPages;
    max += customConcernPages;

    // If custom page request, use that range
    if (preference.preference === 'custom' && customPageRequest) {
      return {
        min: customPageRequest,
        max: customPageRequest,
        recommended: customPageRequest
      };
    }

    // Calculate recommended based on content
    const basePages = Math.ceil((min + max) / 2);
    const contentPages = contentSections * 1.5;
    const recommended = Math.min(max, Math.max(min, Math.ceil(contentPages)));

    return { min, max, recommended };
  }

  /**
   * Generate section recommendations based on custom concerns
   */
  static recommendSectionsForConcerns(concerns: CustomConcern[]): string[] {
    const recommendedSections: Set<string> = new Set();

    concerns.forEach(concern => {
      const lowerArea = concern.area.toLowerCase();

      // Map concerns to report sections
      if (lowerArea.includes('partner') || lowerArea.includes('alliance')) {
        recommendedSections.add('Partnership & Alliance Strategy');
      }
      if (lowerArea.includes('risk') || lowerArea.includes('compliance')) {
        recommendedSections.add('Risk Management & Regulatory Compliance');
      }
      if (lowerArea.includes('market') || lowerArea.includes('competitive')) {
        recommendedSections.add('Market Entry & Competitive Positioning');
      }
      if (lowerArea.includes('talent') || lowerArea.includes('operational') || lowerArea.includes('infrastructure')) {
        recommendedSections.add('Operational Infrastructure & Resource Planning');
      }
      if (lowerArea.includes('growth') || lowerArea.includes('scaling') || lowerArea.includes('value')) {
        recommendedSections.add('Strategic Growth & Long-Term Value Creation');
      }
      if (lowerArea.includes('regulatory') || lowerArea.includes('legal') || lowerArea.includes('compliance')) {
        recommendedSections.add('Risk Management & Regulatory Compliance');
      }
      if (lowerArea.includes('technology') || lowerArea.includes('digital') || lowerArea.includes('innovation')) {
        recommendedSections.add('Digital Transformation & Technology Readiness');
      }
    });

    return Array.from(recommendedSections);
  }

  /**
   * Create integration summary for report
   */
  static createIntegrationSummary(
    concerns: CustomConcern[],
    preferences: ReportLengthPreference,
    copilotNotes?: string
  ): string {
    let summary = `\n### ANALYSIS CUSTOMIZATION SUMMARY\n\n`;

    summary += `**Report Format:** ${preferences.description} (${preferences.pageRange.min}-${preferences.pageRange.max} pages)\n\n`;

    if (concerns.length > 0) {
      summary += `**Custom Focus Areas (${concerns.length}):**\n`;
      concerns.forEach(c => {
        summary += `- [${c.priority.toUpperCase()}] ${c.area}: ${c.description}\n`;
      });
      summary += '\n';
    }

    if (copilotNotes && copilotNotes.trim().length > 0) {
      summary += `**Additional Guidance:**\n${copilotNotes}\n\n`;
    }

    summary += `**Integration:** These custom parameters have been integrated into the live mission profile and will be reflected throughout the final report generation.\n`;

    return summary;
  }

  /**
   * Merge custom concerns into report generation parameters
   */
  static mergeIntoReportParams(
    baseParams: any,
    customConcerns: CustomConcern[],
    preferences: ReportLengthPreference,
    copilotNotes?: string
  ): any {
    return {
      ...baseParams,
      customAnalysis: {
        concerns: customConcerns,
        preferences,
        copilotNotes: copilotNotes || '',
        requestedSections: this.recommendSectionsForConcerns(customConcerns),
        integrationSummary: this.createIntegrationSummary(customConcerns, preferences, copilotNotes)
      }
    };
  }
}

/**
 * Concern Template Library
 * Pre-defined concern templates users can start from
 */
export const CONCERN_TEMPLATES = {
  'neural-pathway': [
    {
      area: 'Supply Chain Resilience',
      description: 'How resilient is the local supply chain? What are alternative sourcing options?',
      category: 'neural-pathway'
    },
    {
      area: 'Digital Infrastructure Readiness',
      description: 'What is the digital maturity of the market? Technology partnership opportunities?',
      category: 'neural-pathway'
    },
    {
      area: 'Talent Market Deep Dive',
      description: 'Detailed analysis of talent availability, costs, skill levels, and retention challenges',
      category: 'neural-pathway'
    },
    {
      area: 'Intellectual Property Protection',
      description: 'How strong is IP protection? What safeguards are needed for our innovations?',
      category: 'neural-pathway'
    },
    {
      area: 'Currency & Foreign Exchange Risk',
      description: 'Deep analysis of currency volatility and hedging strategies for this market',
      category: 'neural-pathway'
    }
  ],
  'risk-sensitivity': [
    {
      area: 'Political Stability & Government Changes',
      description: 'Risk of government changes, policy reversals, or political instability affecting the market',
      category: 'risk-sensitivity'
    },
    {
      area: 'Trade & Tariff Exposure',
      description: 'Sensitivity to trade wars, tariffs, export restrictions, or supply chain disruptions',
      category: 'risk-sensitivity'
    },
    {
      area: 'Geopolitical Tensions',
      description: 'Regional conflicts, international disputes, or geopolitical hotspots affecting the market',
      category: 'risk-sensitivity'
    },
    {
      area: 'Regulatory & Compliance Uncertainty',
      description: 'Rapidly changing regulations, compliance costs, and approval timeline risks',
      category: 'risk-sensitivity'
    },
    {
      area: 'Economic Downturn Scenario',
      description: 'How would our strategy perform in a recession? What is our downside protection?',
      category: 'risk-sensitivity'
    },
    {
      area: 'Competitor Response & Market Disruption',
      description: 'How will competitors react to our entry? What is the market disruption risk?',
      category: 'risk-sensitivity'
    }
  ],
  'coverage-gap': [
    {
      area: 'Environmental, Social, Governance (ESG) Considerations',
      description: 'ESG risks, sustainability requirements, and social impact expectations in the market',
      category: 'coverage-gap'
    },
    {
      area: 'Customer Segmentation & Market Sizing',
      description: 'Detailed analysis of customer segments, market size validation, and addressable markets',
      category: 'coverage-gap'
    },
    {
      area: 'Pricing Strategy & Market Entry Price',
      description: 'Recommended pricing strategy, price sensitivity analysis, and competitive positioning',
      category: 'coverage-gap'
    },
    {
      area: 'Marketing & Brand Localization',
      description: 'Brand adaptation needs, marketing channel effectiveness, and customer acquisition strategy',
      category: 'coverage-gap'
    },
    {
      area: 'Ecosystem & Industry Maturity',
      description: 'Industry maturity level, ecosystem players, and complementary service opportunities',
      category: 'coverage-gap'
    },
    {
      area: 'Exit Strategy & Value Realization',
      description: 'Long-term exit options, acquisition targets, IPO feasibility, or strategic buyer landscape',
      category: 'coverage-gap'
    }
  ]
};
