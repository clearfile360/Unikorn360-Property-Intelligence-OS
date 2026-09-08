export type Language = 'en' | 'ta';

export interface LandingTranslationSchema {
  nav: {
    brandTag: string;
    platform: string;
    howItWorks: string;
    capabilities: string;
    useCases: string;
    architecture: string;
    about: string;
    signIn: string;
    enterWorkspace: string;
    requestPilot: string;
    tngisMode: string;
  };
  hero: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    subtitle: string;
    description: string;
    ctaExplore: string;
    ctaPilot: string;
    demoSimulation: string;
    tngisConnectorsActive: string;
    selectDemoParcel: string;
    cadastralOverlay: string;
    cadastral: string;
    satellite: string;
    zoning: string;
    spatialCoordinates: string;
    administrativeBoundary: string;
    assessmentRecord: string;
    registeredArea: string;
    gisFootprint: string;
    aiAssessmentReview: string;
    aiConfidence: string;
    recommended: string;
    fieldVerification: string;
    launchDossier: string;
    simulationNotice: string;
    demoParcels: {
      p1: {
        name: string;
        usage: string;
        builtUpSqft: string;
        gisFootprintSqft: string;
        variance: string;
        aiStatus: string;
        aiConfidence: string;
        finding: string;
        location: string;
      };
      p2: {
        name: string;
        usage: string;
        builtUpSqft: string;
        gisFootprintSqft: string;
        variance: string;
        aiStatus: string;
        aiConfidence: string;
        finding: string;
        location: string;
      };
      p3: {
        name: string;
        usage: string;
        builtUpSqft: string;
        gisFootprintSqft: string;
        variance: string;
        aiStatus: string;
        aiConfidence: string;
        finding: string;
        location: string;
      };
    };
  };
  trustStrip: {
    statement: string;
    capabilities: {
      tngis: string;
      gisLayers: string;
      spatialAnalysis: string;
      propertyData: string;
      aiReview: string;
      fieldVerification: string;
    };
  };
  problem: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    fragmentedTitle: string;
    disconnected: string;
    propertyRecords: string;
    propertyRecordsDesc: string;
    gisData: string;
    gisDataDesc: string;
    documents: string;
    documentsDesc: string;
    fieldNotes: string;
    fieldNotesDesc: string;
    fragmentedResult: string;
    integratedBadge: string;
    solutionTitle: string;
    connectedBadge: string;
    solutionQuote: string;
    solutionDesc: string;
    benefit1: string;
    benefit2: string;
    benefit3: string;
  };
  workflow: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    continuousLifecycle: string;
    auditableRecord: string;
    configurableAcross: string;
    steps: Array<{
      step: string;
      title: string;
      tag: string;
      desc: string;
      details: string;
    }>;
  };
  property360: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    dossierLabel: string;
    demoTag: string;
    reviewRecommended: string;
    cadastralBuffer: string;
    nearestArterialRoad: string;
    nearestArterialRoadVal: string;
    waterbodyBuffer: string;
    waterbodyBufferVal: string;
    masterPlanZoning: string;
    masterPlanZoningVal: string;
    identityHeading: string;
    wardLabel: string;
    assessmentNoLabel: string;
    surveyRefLabel: string;
    propertyUsageLabel: string;
    propertyUsageVal: string;
    registeredFloorsLabel: string;
    registeredFloorsVal: string;
    registeredBuiltUpArea: string;
    observedSpatialFootprint: string;
    areaVarianceAlert: string;
    aiReviewHeading: string;
    aiReviewFinding: string;
    synthesizedEvidence: string;
    assessorAction: string;
    assessorActionVal: string;
    uiDemoNotice: string;
  };
  gisIntelligence: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    tngisIntegrationNote: string;
    spatialConnector: string;
    tngisCardTitle: string;
    tngisCardDesc: string;
    tngisCardFootnote: string;
    features: Array<{
      title: string;
      desc: string;
    }>;
  };
  propertyData: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    authorizedIngestion: string;
    sources: Array<{
      title: string;
      desc: string;
    }>;
    pipelineTag: string;
    pipelineTitle: string;
    stages: Array<{
      stage: string;
      title: string;
      desc: string;
    }>;
  };
  aiIntelligence: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    statutoryDisclaimer: string;
    principles: Array<{
      title: string;
      desc: string;
    }>;
    cardHeading: string;
    cardSub: string;
    statusBadge: string;
    findingLabel: string;
    findingText: string;
    synthesizedEvidenceLabel: string;
    ev1Title: string;
    ev1Val: string;
    ev2Title: string;
    ev2Val: string;
    ev3Title: string;
    ev3Val: string;
    assessorConfidence: string;
    assessorConfidenceVal: string;
    recommendedAction: string;
    recommendedActionVal: string;
    advisoryNotice: string;
  };
  fieldVerification: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    workflowSteps: Array<{
      label: string;
      desc: string;
    }>;
    capabilities: Array<{
      title: string;
      desc: string;
    }>;
    mobileScreen: {
      taskHeader: string;
      gpsLock: string;
      assignedProperty: string;
      address: string;
      surveyWard: string;
      chk1Label: string;
      chk1Val: string;
      chk2Label: string;
      chk2Val: string;
      chk3Label: string;
      chk3Val: string;
      submitBtn: string;
      officerSign: string;
    };
  };
  streetView: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    disclaimerNote: string;
    card1: {
      tag: string;
      title: string;
      desc: string;
      matchLabel: string;
      matchVal: string;
      streetTypeLabel: string;
      streetTypeVal: string;
    };
    card2: {
      tag: string;
      panTilt: string;
      hudLabel: string;
      heading: string;
      pitch: string;
      subjectStatus: string;
    };
    card3: {
      tag: string;
      title: string;
      desc: string;
      auditStatusLabel: string;
      auditStatusVal: string;
      routeLabel: string;
      routeVal: string;
    };
  };
  analytics: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    dashboardTitle: string;
    circleSub: string;
    demoPreviewTag: string;
    kpis: {
      kpi1Title: string;
      kpi1Sub: string;
      kpi2Title: string;
      kpi2Sub: string;
      kpi3Title: string;
      kpi3Sub: string;
      kpi4Title: string;
      kpi4Sub: string;
    };
    modules: {
      m1Title: string;
      m1Row1: string;
      m1Row2: string;
      m1Row3: string;
      m2Title: string;
      m2Row1: string;
      m2Row2: string;
      m2Row3: string;
      m2Row4: string;
      m3Title: string;
      m3Row1: string;
      m3Row2: string;
      m3Row3: string;
      m3Row4: string;
      m4Title: string;
      m4Row1: string;
      m4Row2: string;
      m4Row3: string;
      m4Row4: string;
    };
  };
  howItWorks: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    phasePrefix: string;
    steps: Array<{
      num: string;
      title: string;
      desc: string;
    }>;
  };
  useCases: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    roleTailored: string;
    operationalModule: string;
    roles: Array<{
      title: string;
      audience: string;
      desc: string;
    }>;
  };
  architecture: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    layers: Array<{
      layerTag: string;
      badge: string;
      cards: Array<{
        title: string;
        desc: string;
      }>;
    }>;
  };
  whyUnikorn360: {
    eyebrow: string;
    headlinePart1: string;
    headlineAccent: string;
    description: string;
    corePrinciple: string;
    pillars: Array<{
      num: string;
      title: string;
      subtitle: string;
      desc: string;
    }>;
  };
  dataDisclaimer: {
    title: string;
    description: string;
    badge: string;
  };
  pilotModal: {
    tag: string;
    title: string;
    subtitle: string;
    demoDisclaimer: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    jurisdictionLabel: string;
    jurisdictionOptions: {
      tnUlb: string;
      gccZone: string;
      otherState: string;
      privateAppraisal: string;
    };
    parcelVolumeLabel: string;
    parcelVolumeOptions: {
      under10k: string;
      from10kTo50k: string;
      from50kTo200k: string;
      above200k: string;
    };
    notesLabel: string;
    notesPlaceholder: string;
    privacyNote: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successDesc: string;
    successJur: string;
    successVol: string;
    successPlatform: string;
    returnBtn: string;
  };
  footer: {
    bannerTag: string;
    bannerTitle: string;
    bannerSubtitle: string;
    requestPilotBtn: string;
    exploreDemoBtn: string;
    brandTagline: string;
    colPlatform: string;
    colUseCases: string;
    colAccessSecurity: string;
    linkPlatform: string;
    linkMethodology: string;
    linkCapabilities: string;
    linkArchitecture: string;
    linkInteractiveWorkspace: string;
    linkUlb: string;
    linkAssessment: string;
    linkRevenue: string;
    linkField: string;
    linkGis: string;
    linkSignIn: string;
    linkRequestPilot: string;
    linkWhyUnikorn: string;
    linkSecurityNotice: string;
    rightsReserved: string;
    location: string;
    backToTop: string;
  };
}

export const landingTranslations: Record<Language, LandingTranslationSchema> = {
  en: {
    nav: {
      brandTag: 'GeoProperty',
      platform: 'Platform',
      howItWorks: 'How It Works',
      capabilities: 'Capabilities',
      useCases: 'Use Cases',
      architecture: 'Architecture',
      about: 'About',
      signIn: 'Sign In',
      enterWorkspace: 'Enter Workspace',
      requestPilot: 'Request a Pilot',
      tngisMode: 'TNGIS Ready',
    },
    hero: {
      eyebrow: 'UNIKORN360 AI SOLUTIONS',
      headlinePart1: 'Where Property Data Meets',
      headlineAccent: 'Geospatial Intelligence.',
      subtitle: 'AI-powered property assessment intelligence for modern Urban Local Bodies.',
      description: 'GeoProperty connects property records with available geospatial intelligence to understand location context, identify potential inconsistencies, prioritize verification and support data-driven assessment workflows.',
      ctaExplore: 'Explore GeoProperty',
      ctaPilot: 'Request a Pilot',
      demoSimulation: '[SAMPLE SIMULATION]',
      tngisConnectorsActive: 'TNGIS Connectors Active',
      selectDemoParcel: 'Select Demo Assessment Parcel:',
      cadastralOverlay: 'Cadastral Overlay: Ward 12',
      cadastral: 'Cadastral',
      satellite: 'Satellite',
      zoning: 'Zoning',
      spatialCoordinates: 'Spatial Coordinates:',
      administrativeBoundary: 'Administrative Boundary:',
      assessmentRecord: 'Assessment Record',
      registeredArea: 'Registered Area',
      gisFootprint: 'GIS Footprint',
      aiAssessmentReview: 'AI Assessment Review',
      aiConfidence: 'AI Confidence:',
      recommended: 'Recommended:',
      fieldVerification: 'Field Verification',
      launchDossier: 'Launch Interactive Property Dossier',
      simulationNotice: 'Demonstration simulation based on authorized spatial schema structure',
      demoParcels: {
        p1: {
          name: 'Sri Krishna Plaza (Commercial)',
          usage: 'Commercial / Retail Complex',
          builtUpSqft: '14,200 sq.ft',
          gisFootprintSqft: '19,850 sq.ft',
          variance: '+39.8% Spatial Footprint',
          aiStatus: 'Review Recommended',
          aiConfidence: 'High',
          finding: 'Spatial footprint exceeds registered municipal floor record by ~5,650 sq.ft across 3 floors.',
          location: 'Ward 12, Zone 9 (Mylapore), Chennai'
        },
        p2: {
          name: 'Greenwoods Residency Block B',
          usage: 'Residential Multi-Unit',
          builtUpSqft: '8,400 sq.ft',
          gisFootprintSqft: '8,650 sq.ft',
          variance: '+2.9% (Within Tolerance)',
          aiStatus: 'Consistent Context',
          aiConfidence: 'High',
          finding: 'Recorded floor area and GIS parcel geometry align within standard municipal tolerance threshold.',
          location: 'Ward 174, Zone 13 (Adyar), Chennai'
        },
        p3: {
          name: 'Industrial Logistics Shed 4',
          usage: 'Industrial Warehousing',
          builtUpSqft: '22,000 sq.ft',
          gisFootprintSqft: '31,400 sq.ft',
          variance: '+42.7% Expansion Detected',
          aiStatus: 'Field Action Required',
          aiConfidence: 'Medium',
          finding: 'Unassessed roof extension encroaching setback buffer identified via multi-spectral boundary analysis.',
          location: 'Industrial Estate, Ambattur'
        }
      }
    },
    trustStrip: {
      statement: 'Built to work alongside existing geospatial and property-data infrastructure.',
      capabilities: {
        tngis: 'TNGIS Integration',
        gisLayers: 'GIS Layers',
        spatialAnalysis: 'Spatial Analysis',
        propertyData: 'Property Data',
        aiReview: 'AI-assisted Review',
        fieldVerification: 'Field Verification'
      }
    },
    problem: {
      eyebrow: 'The Fundamental Challenge',
      headlinePart1: 'Property assessment is a',
      headlineAccent: 'location problem.',
      description: 'In modern Urban Local Bodies, property information typically exists across disconnected systems. When data lacks spatial context, identifying discrepancies and prioritizing field visits becomes slow and resource-intensive.',
      fragmentedTitle: 'Fragmented Information Silos',
      disconnected: 'Disconnected',
      propertyRecords: 'Property Records',
      propertyRecordsDesc: 'Legacy tax ledgers, door numbers & paper files',
      gisData: 'GIS Data',
      gisDataDesc: 'Separated cadastral maps & administrative layers',
      documents: 'Documents',
      documentsDesc: 'Approved building plans & survey references',
      fieldNotes: 'Field Notes',
      fieldNotesDesc: 'Unsynchronized ground verification reports',
      fragmentedResult: 'Result: Uncoordinated Reviews & Data Inconsistencies',
      integratedBadge: 'Integrated',
      solutionTitle: 'GeoProperty Unified Context',
      connectedBadge: 'Connected',
      solutionQuote: '"GeoProperty brings the context together."',
      solutionDesc: 'By connecting registered property records directly to available geospatial layers, the platform establishes instant location context, highlights potential discrepancies, and arms field inspectors with precise spatial evidence.',
      benefit1: 'Single unified geospatial dossier for every property',
      benefit2: 'Cross-matching registered records against cadastral footprints',
      benefit3: 'Objective, AI-assisted risk scoring for targeted field verifications'
    },
    workflow: {
      eyebrow: 'End-to-End Operational Lifecycle',
      headlinePart1: 'One intelligent view of the',
      headlineAccent: 'property.',
      description: 'GeoProperty transforms fragmented property assessments into an 8-stage, data-driven intelligence workflow from spatial coordinate matching through to field validation and statutory reporting.',
      continuousLifecycle: 'Continuous Lifecycle',
      auditableRecord: 'Auditable Record Output',
      configurableAcross: 'Configurable across municipal ward boundaries, revenue zones, and jurisdictional structures',
      steps: [
        {
          step: '01',
          title: 'Locate Property',
          tag: 'Address & Coordinates',
          desc: 'Pinpoint parcel coordinates using Door Number, Survey Reference, Assessment ID, or GPS positioning.',
          details: 'Resolves municipal property identifiers to precise spatial coordinates across ward and revenue block grids.'
        },
        {
          step: '02',
          title: 'Establish GIS Context',
          tag: 'Administrative & Spatial',
          desc: 'Overlay available cadastral polygons, ward divisions, revenue boundaries, and configured GIS infrastructure.',
          details: 'Integrates available TNGIS layer connectors and administrative spatial datasets to frame geographic context.'
        },
        {
          step: '03',
          title: 'Analyze Spatial Relationships',
          tag: 'Proximity & Buffers',
          desc: 'Evaluate proximity to arterial roads, waterbodies, setback corridors, public amenities, and zoning zones.',
          details: 'Computes nearest feature distances, frontage road widths, and environmental setback constraints.'
        },
        {
          step: '04',
          title: 'Reconcile Available Data',
          tag: 'Footprint Comparison',
          desc: 'Cross-match registered municipal built-up area and usage records against observable spatial parcel boundaries.',
          details: 'Calculates spatial area variance percentages and flags footprint mismatches for municipal verification.'
        },
        {
          step: '05',
          title: 'AI-assisted Review',
          tag: 'Evidence Synthesis',
          desc: 'Synthesize property records, GIS attributes, and spatial evidence into an explainable assessment summary.',
          details: 'Generates structured observations, confidence ratings, and review recommendations without altering legal records.'
        },
        {
          step: '06',
          title: 'Prioritize Verification',
          tag: 'Risk-Based Triage',
          desc: 'Rank properties by potential inconsistency significance, revenue impact, and verification priority score.',
          details: 'Enables municipal assessment teams to focus ground resources on high-discrepancy and high-yield parcels.'
        },
        {
          step: '07',
          title: 'Field Verification',
          tag: 'Mobile Ground Survey',
          desc: 'Deploy field inspection tasks with mobile GPS logging, geotagged photographs, and offline measurement forms.',
          details: 'Empowers field officers with on-ground validation tools to verify actual usage, floor count, and occupancy.'
        },
        {
          step: '08',
          title: 'Generate Reports',
          tag: 'Auditable Dossiers',
          desc: 'Produce comprehensive, timestamped spatial assessment audit dossiers for statutory review and records update.',
          details: 'Exports standardized PDF dossiers with complete spatial history, field photos, and assessor determinations.'
        }
      ]
    },
    property360: {
      eyebrow: 'Unified Property Dossier',
      title: 'Property 360',
      subtitle: 'Understand a property beyond its record.',
      description: 'GeoProperty synthesizes municipal tax records, cadastral boundaries, road buffer proximity, and AI review observations into a single interactive workspace.',
      dossierLabel: 'Property Intelligence Dossier: UK360-TN-CHN-MYL-W12-00482',
      demoTag: '[SAMPLE DEMO DATA]',
      reviewRecommended: 'Review Recommended',
      cadastralBuffer: 'Cadastral + Buffer Analysis',
      nearestArterialRoad: 'Nearest Arterial Road:',
      nearestArterialRoadVal: 'Luz Church Road (48m Frontage)',
      waterbodyBuffer: 'Waterbody Buffer Zone:',
      waterbodyBufferVal: 'Compliant (180m to Canal Buffer)',
      masterPlanZoning: 'Master Plan Zoning:',
      masterPlanZoningVal: 'Mixed Commercial & Retail Corridor',
      identityHeading: 'Property Identity & Assessment',
      wardLabel: 'Ward 12 • Mylapore',
      assessmentNoLabel: 'Assessment Number',
      surveyRefLabel: 'Survey Reference',
      propertyUsageLabel: 'Property Usage',
      propertyUsageVal: 'Commercial / Retail Plaza',
      registeredFloorsLabel: 'Registered Floors',
      registeredFloorsVal: 'G + 2 Floors',
      registeredBuiltUpArea: 'Registered Built-Up Area:',
      observedSpatialFootprint: 'Observed Spatial Footprint:',
      areaVarianceAlert: 'Area Variance: +39.8% potential discrepancy detected',
      aiReviewHeading: 'AI-Assisted Assessment Review',
      aiReviewFinding: '"Potential inconsistency detected: Observable spatial footprint across G+2 floors exceeds registered municipal tax ledger records by approximately 5,650 sq.ft. Additional on-ground verification may be required."',
      synthesizedEvidence: 'Evidence: Cadastral Polygon + Tax Ledger',
      assessorAction: 'Assessor Action:',
      assessorActionVal: 'Field Task',
      uiDemoNotice: 'UI Demonstration only. Sample data used for illustration.'
    },
    gisIntelligence: {
      eyebrow: 'Geospatial Depth',
      headlinePart1: 'See every property in its',
      headlineAccent: 'geographic context.',
      description: "GeoProperty can use configured geospatial services to enrich a property's location context and support spatial analysis.",
      tngisIntegrationNote: 'Designed to integrate with available TNGIS geospatial services where configured.',
      spatialConnector: 'Spatial Connector',
      tngisCardTitle: 'TNGIS Connectors Architecture',
      tngisCardDesc: 'Connects with available Tamil Nadu State GIS endpoints to support boundary lookups, revenue village context, and available administrative coordinates.',
      tngisCardFootnote: '* Subject to endpoint availability & authorized access',
      features: [
        {
          title: 'Administrative Context',
          desc: 'Locate properties precisely within state, district, taluk, village, municipal zone, and ward administrative boundaries.'
        },
        {
          title: 'GIS Feature Attributes',
          desc: 'Access available spatial attributes including survey numbers, sub-division boundaries, and land-use classifications.'
        },
        {
          title: 'Boundary Analysis',
          desc: 'Evaluate observable property perimeter geometry against registered survey parcel extents to assess spatial alignment.'
        },
        {
          title: 'Nearby Feature Analysis',
          desc: 'Identify surrounding infrastructure such as arterial road corridors, public transit nodes, and utility lines.'
        },
        {
          title: 'Nearest Feature Analysis',
          desc: 'Calculate exact radial and road-network distances to waterbodies, reserved forests, setback corridors, and civic facilities.'
        },
        {
          title: 'Spatial Search & Radius Queries',
          desc: 'Search properties by geographic radius, revenue survey reference, street corridor, or administrative cluster.'
        },
        {
          title: 'Configured GIS Layers',
          desc: 'Toggle customized overlay themes including master plan zoning, environmental buffers, and flood vulnerability zones.'
        }
      ]
    },
    propertyData: {
      eyebrow: 'Ingestion & Interoperability',
      headlinePart1: 'Connect property records to the',
      headlineAccent: 'map.',
      description: 'GeoProperty ingests municipal property records through authorized APIs, structured files, or enterprise databases, standardizing records and linking them to geographic parcel coordinates.',
      authorizedIngestion: 'Authorized Ingestion',
      sources: [
        {
          title: 'Authorized API Integrations',
          desc: 'Secure REST & webhook connectors with existing municipal enterprise ERPs, billing portals, and property databases.'
        },
        {
          title: 'CSV & Excel Imports',
          desc: 'High-speed ingestion of municipal assessment rolls, ward tax registers, and surveyor data spreadsheets.'
        },
        {
          title: 'Structured Spatial Datasets',
          desc: 'Support for GeoJSON, Shapefiles, and spatial database tables containing parcel boundaries and ward geometries.'
        },
        {
          title: 'Government System Integrations',
          desc: 'Designed for future extensible connectors with state registration departments and urban development authorities.'
        }
      ],
      pipelineTag: 'Core Data Pipeline',
      pipelineTitle: 'From Raw Records to Spatial Intelligence',
      stages: [
        {
          stage: 'Stage 01',
          title: 'Property Dataset',
          desc: 'Tax records, door numbers, registered built-up area & historic usage'
        },
        {
          stage: 'Stage 02',
          title: 'Data Normalization',
          desc: 'Standardizing address tokens, revenue survey tags & owner identities'
        },
        {
          stage: 'Stage 03',
          title: 'GIS Matching',
          desc: 'Spatial geocoding, cadastral parcel linking & administrative ward mapping'
        },
        {
          stage: 'Stage 04',
          title: 'Property Intelligence',
          desc: 'Unified spatial dossier, discrepancy scoring & AI review synthesis'
        }
      ]
    },
    aiIntelligence: {
      eyebrow: 'Explainable Decision Support',
      headlinePart1: 'AI that assists decisions —',
      headlineAccent: 'not replaces them.',
      description: 'GeoProperty uses AI to help summarize available evidence, identify potential inconsistencies, prioritize cases and support assessment workflows.',
      statutoryDisclaimer: 'Human assessors and municipal officials retain 100% statutory decision-making authority.',
      principles: [
        {
          title: 'Multi-Evidence Spatial Synthesis',
          desc: 'Rather than treating data points in isolation, the AI model cross-references registered area, cadastral parcel geometry, road access frontage, and historical usage changes into a coherent narrative.'
        },
        {
          title: 'Explainable Inconsistency Detection',
          desc: 'Every AI observation is accompanied by verifiable spatial evidence, citing exact differences between registered records and spatial footprints with transparent confidence ratings.'
        },
        {
          title: 'Targeted Field Task Generation',
          desc: 'Automatically formulates focused questionnaires for field officers, detailing exact parameters (e.g., floor count verification or commercial usage inspection) to check on-site.'
        }
      ],
      cardHeading: 'AI ASSESSMENT REVIEW',
      cardSub: 'Dossier #UK360-TN-CHN-MYL-W12-00482',
      statusBadge: 'Review Recommended',
      findingLabel: 'Finding:',
      findingText: 'Property information may require additional verification. Observable parcel built-up area shows a ~39.8% expansion compared to the active tax assessment roll.',
      synthesizedEvidenceLabel: 'Synthesized Evidence:',
      ev1Title: '1. Property Record',
      ev1Val: '14,200 sq.ft (Reg)',
      ev2Title: '2. GIS Context',
      ev2Val: '19,850 sq.ft (Cadastral)',
      ev3Title: '3. Spatial Access',
      ev3Val: '48m Arterial Road',
      assessorConfidence: 'Assessor Confidence',
      assessorConfidenceVal: 'Medium (0.82)',
      recommendedAction: 'Recommended Action',
      recommendedActionVal: 'Field Verification Task',
      advisoryNotice: 'AI analysis acts strictly as an advisory triage mechanism for human revenue officers.'
    },
    fieldVerification: {
      eyebrow: 'Ground-Truth Validation',
      headlinePart1: 'Turn digital intelligence into',
      headlineAccent: 'field action.',
      description: 'Close the loop between spatial discrepancies and revenue confirmation with mobile-optimized field surveys, offline data collection, geotagged evidence, and immutable audit logs.',
      workflowSteps: [
        { label: 'AI Flag', desc: 'Identified discrepancy' },
        { label: 'Assign Officer', desc: 'Assigned to Ward Inspector' },
        { label: 'Field Visit', desc: 'On-site mobile routing' },
        { label: 'GPS / Photos', desc: 'Geotagged ground proof' },
        { label: 'Verification', desc: 'Parameter validation' },
        { label: 'Record Update', desc: 'Municipal sync' },
        { label: 'Audit Trail', desc: 'Timestamped dossier' }
      ],
      capabilities: [
        {
          title: 'Geotagged Photo Verification',
          desc: 'Captures high-resolution facade, setback, and floor photographs with encrypted GPS coordinates and timestamp watermarking.'
        },
        {
          title: 'Offline-First Field Resilience',
          desc: 'Officers can conduct full surveys in dense or low-connectivity wards; data auto-syncs securely once connectivity resumes.'
        },
        {
          title: 'Immutable Digital Audit Trail',
          desc: 'Every field submission creates a non-repudiable log documenting the inspecting officer ID, date, time, coordinates, and notes.'
        }
      ],
      mobileScreen: {
        taskHeader: 'FIELD TASK #8492',
        gpsLock: 'GPS LOCK: ±2.4m',
        assignedProperty: 'Assigned Property',
        address: 'Door 14/B, Luz Church Rd, Mylapore',
        surveyWard: 'Survey No. 408/2A • Ward 12',
        chk1Label: '1. Verify Current Usage',
        chk1Val: 'Commercial Plaza',
        chk2Label: '2. Count Observable Floors',
        chk2Val: 'G + 3 Floors',
        chk3Label: '3. Geotagged Facade Photo',
        chk3Val: '2 Photos Captured',
        submitBtn: 'Submit Verification Report',
        officerSign: 'Signed by Officer K. Ramanathan (ID: TN-GCC-092)'
      }
    },
    streetView: {
      eyebrow: 'Visual Ground Context',
      headlinePart1: 'Review before you',
      headlineAccent: 'visit.',
      description: 'Where available, street-level imagery can provide additional visual context before field verification.',
      disclaimerNote: 'Street View provides preliminary visual context and does not verify legal ownership or property boundaries.',
      card1: {
        tag: '1. GIS Coordinates',
        title: 'Luz Church Road Corridor',
        desc: 'Lat: 13.0338° N, Long: 80.2678° E. Identified on Zone 9 cadastral grid facing 48m road frontage with dual entry points.',
        matchLabel: 'Cadastral Match:',
        matchVal: 'Confirmed (99.4%)',
        streetTypeLabel: 'Street Classification:',
        streetTypeVal: 'Commercial Major'
      },
      card2: {
        tag: '2. Street View Context',
        panTilt: 'Pan & Tilt 360°',
        hudLabel: 'Commercial Retail Showroom Visible',
        heading: 'Heading: 274° W',
        pitch: 'Pitch: +4.2°',
        subjectStatus: 'Subject Available'
      },
      card3: {
        tag: '3. Pre-Visit Triage',
        title: 'Ground Triage Summary',
        desc: 'Visual context confirms active 3-story retail complex on-site, corroborating spatial discrepancy flag before officer deployment.',
        auditStatusLabel: 'Pre-Audit Status:',
        auditStatusVal: 'Flagged',
        routeLabel: 'Inspector Route:',
        routeVal: 'Assigned #Ward12'
      }
    },
    analytics: {
      eyebrow: 'Municipal Portfolio Overview',
      headlinePart1: 'From individual properties to',
      headlineAccent: 'portfolio intelligence.',
      description: 'Aggregate insights across entire urban local bodies, ward zones, and revenue circles to monitor assessment coverage, spatial reconciliation rates, and pending field verifications.',
      dashboardTitle: 'Municipal Assessment & Spatial Coverage Dashboard',
      circleSub: 'Greater Chennai Corporation • Zone 9 (Mylapore) Revenue Circle',
      demoPreviewTag: '[DEMO DATA PREVIEW]',
      kpis: {
        kpi1Title: 'Properties Reviewed',
        kpi1Sub: '+18.4% month-over-month',
        kpi2Title: 'GIS Matches',
        kpi2Sub: '94.5% spatial match confidence',
        kpi3Title: 'Review Recommended',
        kpi3Sub: '17.1% discrepancy candidate rate',
        kpi4Title: 'Field Verification Pending',
        kpi4Sub: 'Assigned across 6 ward teams'
      },
      modules: {
        m1Title: 'Assessment Status',
        m1Row1: 'Active Registered',
        m1Row2: 'Pending Revision',
        m1Row3: 'Under Field Survey',
        m2Title: 'Verification Status',
        m2Row1: 'Verified & Validated',
        m2Row2: 'Assigned to Field',
        m2Row3: 'Evidence Reconciled',
        m2Row4: 'Closed & Archived',
        m3Title: 'GIS Coverage',
        m3Row1: 'Cadastral Match',
        m3Row2: 'Road Frontage Mapped',
        m3Row3: 'Zoning Layer Mapped',
        m3Row4: 'Waterbody Buffers',
        m4Title: 'Review Priority',
        m4Row1: 'High Priority (>30% Delta)',
        m4Row2: 'Medium Priority (10-30%)',
        m4Row3: 'Low Priority (<10% Delta)',
        m4Row4: 'No Discrepancy Found'
      }
    },
    howItWorks: {
      eyebrow: 'Methodology',
      headlinePart1: 'How GeoProperty',
      headlineAccent: 'works.',
      description: 'A clear 5-step operational pipeline connecting municipal records to geographic reality and on-ground field execution.',
      phasePrefix: 'Phase',
      steps: [
        {
          num: '01',
          title: 'Connect Data',
          desc: 'Ingest property tax assessment registers, door numbers, and survey references via secure API or batch upload.'
        },
        {
          num: '02',
          title: 'Map Properties',
          desc: 'Match properties to spatial coordinates, cadastral survey boundaries, and administrative revenue blocks.'
        },
        {
          num: '03',
          title: 'Analyze GIS Context',
          desc: 'Evaluate observable parcel footprints, setback alignments, road frontage, and zoning constraints.'
        },
        {
          num: '04',
          title: 'AI-assisted Review',
          desc: 'Synthesize evidence, identify potential discrepancies between records and spatial reality, and calculate risk scores.'
        },
        {
          num: '05',
          title: 'Verify & Act',
          desc: 'Deploy mobile ground verification tasks, collect geotagged proof, and update statutory assessment rolls.'
        }
      ]
    },
    useCases: {
      eyebrow: 'Stakeholder Value',
      headlinePart1: 'Built for the entire',
      headlineAccent: 'urban ecosystem.',
      description: 'Empowering municipal leadership, revenue teams, GIS specialists, and field surveyors with role-tailored intelligence and seamless collaborative workflows.',
      roleTailored: 'Role-Tailored',
      operationalModule: 'Operational Module',
      roles: [
        {
          title: 'Urban Local Bodies (ULBs)',
          audience: 'Municipal Corporations & Municipalities',
          desc: 'Support property tax administration across city zones with unified GIS intelligence, spatial review workflows, and systematic consistency checks.'
        },
        {
          title: 'Property Assessment Teams',
          audience: 'Valuation Officers & Tax Assessors',
          desc: 'Prioritize assessments using data-driven spatial discrepancy flags rather than random audits, ensuring defensible, evidence-backed reviews.'
        },
        {
          title: 'Revenue & Tax Departments',
          audience: 'Municipal Finance & Revenue Commissioners',
          desc: 'Identify potential spatial footprint inconsistencies, usage variations, and unregistered records to support municipal assessment rolls.'
        },
        {
          title: 'GIS & Geospatial Teams',
          audience: 'City GIS Engineers & Cartographers',
          desc: 'Bridge the gap between GIS cadastral layers and live municipal database registers, enriching spatial layers with verified assessment context.'
        },
        {
          title: 'Field Verification Teams',
          audience: 'Ward Surveyors & Ground Inspectors',
          desc: 'Equip on-ground officers with mobile verification tools, GPS-locked location validation, and geotagged photographic audit capture.'
        },
        {
          title: 'Planning & Infrastructure Teams',
          audience: 'Town Planners & Development Authorities',
          desc: 'Evaluate urban density, setback alignment, waterbody buffer protections, and infrastructure demand against actual built environments.'
        }
      ]
    },
    architecture: {
      eyebrow: 'System Topology & Security',
      headlinePart1: 'An intelligence layer that works alongside',
      headlineAccent: 'existing systems.',
      description: 'Engineered as a non-disruptive, highly interoperable SaaS intelligence layer that integrates with municipal databases and GIS endpoints without requiring a forklift replacement of legacy systems.',
      layers: [
        {
          layerTag: 'Layer 01 • Authorized Data Ingestion & Spatial Connectors',
          badge: 'Multi-Source Adapters',
          cards: [
            {
              title: 'Municipal Property Records',
              desc: 'Tax ledgers, assessment numbers, floor areas, registered owners'
            },
            {
              title: 'TNGIS & Spatial Services',
              desc: 'Cadastral boundaries, revenue blocks, ward polygons & road vectors'
            },
            {
              title: 'Authorized City Datasets',
              desc: 'Master plan zoning, environmental buffers & utility corridors'
            }
          ]
        },
        {
          layerTag: 'Layer 02 • Normalization & Geospatial Intelligence Core',
          badge: 'Spatial Compute',
          cards: [
            {
              title: 'Data Normalization & Resolution',
              desc: 'Standardizes address tokens, resolves survey identifiers & geocodes parcels'
            },
            {
              title: 'Spatial Relationship Analysis',
              desc: 'Calculates polygon overlaps, setbacks, arterial frontage & buffer compliance'
            }
          ]
        },
        {
          layerTag: 'Layer 03 • AI Discrepancy Synthesis & Priority Scoring',
          badge: 'Explainable AI',
          cards: [
            {
              title: 'Multi-Factor Anomaly Evaluation',
              desc: 'Cross-examines area delta, floor variations, usage mismatches & zoning flags'
            },
            {
              title: 'Confidence Scoring & Triage',
              desc: 'Ranks cases for ground inspection with transparent evidence summaries'
            }
          ]
        },
        {
          layerTag: 'Layer 04 • Field Operations, Statutory Reporting & Governance',
          badge: 'Human-in-the-Loop',
          cards: [
            {
              title: 'Mobile Field Validation',
              desc: 'GPS locked ground surveys, photo proof & offline sync'
            },
            {
              title: 'Portfolio Analytics & Tax Roll',
              desc: 'Executive dashboards, ward KPI monitoring & ledger reconciliation'
            },
            {
              title: 'Enterprise Security & RBAC',
              desc: 'Role-based access control, encrypted at rest & full audit trails'
            }
          ]
        }
      ]
    },
    whyUnikorn360: {
      eyebrow: 'Our Core Philosophy',
      headlinePart1: 'Built as an intelligence layer —',
      headlineAccent: 'not another isolated system.',
      description: 'Unikorn360 AI Solutions created GeoProperty to solve the fundamental divide between municipal records and spatial ground reality.',
      corePrinciple: 'Core Principle',
      pillars: [
        {
          num: '01',
          title: 'GIS-Native',
          subtitle: 'Spatial Context is Foundational',
          desc: 'Property intelligence cannot exist without spatial context. GeoProperty treats geographic location, cadastral polygons, road corridors, and environmental boundaries as primary data dimensions rather than secondary metadata.'
        },
        {
          num: '02',
          title: 'AI-Assisted',
          subtitle: 'Evidence Synthesis, Not Black Boxes',
          desc: 'Our AI models synthesize complex multi-source evidence to highlight potential discrepancies, calculate objective risk scores, and prioritize field resources. Every observation is transparently cited and explainable.'
        },
        {
          num: '03',
          title: 'Human-in-the-Loop',
          subtitle: 'Statutory Authority Stays with Officials',
          desc: 'We believe government revenue and property decisions require human accountability. GeoProperty empowers municipal assessors, revenue officers, and field inspectors with intelligence while keeping human judgment at the center.'
        }
      ]
    },
    dataDisclaimer: {
      title: 'Data Availability & Regulatory Governance Notice',
      description: 'Data availability depends on the source, jurisdiction, configured GIS layers and authorized integrations. GeoProperty is designed to work with varying levels of data availability. All municipal tax valuations, assessments, and statutory actions remain exclusively within the legal jurisdiction of authorized revenue officers.',
      badge: 'Multi-Tier Data Ingestion Ready'
    },
    pilotModal: {
      tag: 'Municipal & Enterprise Onboarding',
      title: 'Request a GeoProperty Pilot',
      subtitle: "Experience spatial property intelligence with your city's sample ward data.",
      demoDisclaimer: '* Note: This demonstration request form is a prototype submission simulation.',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g., S. Vignesh',
      emailLabel: 'Official / Work Email *',
      emailPlaceholder: 'vignesh@municipality.gov.in',
      phoneLabel: 'Phone / Mobile *',
      phonePlaceholder: '+91 98400 00000',
      orgLabel: 'Urban Local Body / Organization *',
      orgPlaceholder: 'e.g. Tambaram City Municipal Corporation',
      jurisdictionLabel: 'Jurisdiction / Region',
      jurisdictionOptions: {
        tnUlb: 'Tamil Nadu (Urban Local Body)',
        gccZone: 'Greater Chennai Corporation Zone',
        otherState: 'Other State Municipal Body',
        privateAppraisal: 'Private Property Appraisal Firm'
      },
      parcelVolumeLabel: 'Estimated Property Volume',
      parcelVolumeOptions: {
        under10k: 'Under 10,000 Parcels (Pilot Ward)',
        from10kTo50k: '10,000 - 50,000 Parcels',
        from50kTo200k: '50,000 - 200,000 Parcels',
        above200k: '200,000+ Parcels (City-Wide Rollout)'
      },
      notesLabel: 'Specific Assessment Goals / GIS Layers (Optional)',
      notesPlaceholder: 'Mention specific wards, commercial corridors, or existing TNGIS integration requirements...',
      privacyNote: 'Prototype simulation • Enterprise privacy compliant',
      submitBtn: 'Submit Pilot Request',
      submittingBtn: 'Processing Request...',
      successTitle: 'Pilot Request Simulation Received',
      successDesc: 'Thank you for your interest. In a production environment, our GovTech Solutions specialist would contact your team within 1 business day.',
      successJur: 'Jurisdiction:',
      successVol: 'Estimated Volume:',
      successPlatform: 'Platform: Unikorn360 GeoProperty Enterprise Edition (Prototype Demo)',
      returnBtn: 'Return to Website'
    },
    footer: {
      bannerTag: 'Transform Your Assessment Operations',
      bannerTitle: 'Build a more intelligent property assessment workflow.',
      bannerSubtitle: 'Join leading municipal teams and urban authorities leveraging spatial reconciliation and AI-assisted triage.',
      requestPilotBtn: 'Request a Pilot',
      exploreDemoBtn: 'Explore Live Demo',
      brandTagline: 'Where Property Data Meets Geospatial Intelligence. AI-powered property assessment intelligence for modern Urban Local Bodies.',
      colPlatform: 'Platform',
      colUseCases: 'Use Cases',
      colAccessSecurity: 'Access & Security',
      linkPlatform: 'Platform Overview',
      linkMethodology: '5-Step Methodology',
      linkCapabilities: 'GIS Capabilities',
      linkArchitecture: 'System Architecture',
      linkInteractiveWorkspace: 'Interactive Workspace',
      linkUlb: 'Urban Local Bodies (ULBs)',
      linkAssessment: 'Property Assessment Teams',
      linkRevenue: 'Revenue & Tax Authorities',
      linkField: 'Field Verification Units',
      linkGis: 'GIS & Cartography Wings',
      linkSignIn: 'Sign In (Supabase / Google)',
      linkRequestPilot: 'Request Pilot Demonstration',
      linkWhyUnikorn: 'Why Unikorn360',
      linkSecurityNotice: 'Enterprise RBAC & Encryption',
      rightsReserved: 'All rights reserved. Unikorn360 GeoProperty.',
      location: 'Chennai, Tamil Nadu, India',
      backToTop: 'Top'
    }
  },

  ta: {
    nav: {
      brandTag: 'GeoProperty',
      platform: 'கட்டமைப்பு',
      howItWorks: 'செயல்படும் முறை',
      capabilities: 'GIS திறன்கள்',
      useCases: 'பயன்பாடுகள்',
      architecture: 'தொழில்நுட்பக் கட்டமைப்பு',
      about: 'எங்களை பற்றி',
      signIn: 'உள்நுழைக',
      enterWorkspace: 'பணித்தளத்திற்கு செல்க',
      requestPilot: 'பைலட் செயல்முறை கோரிக்கை',
      tngisMode: 'TNGIS தயார் நிலை',
    },
    hero: {
      eyebrow: 'யுனிகார்ன்360 AI தீர்வுகள்',
      headlinePart1: 'சொத்துத் தரவுகள் புவியியல் நுண்ணறிவுடன்',
      headlineAccent: 'இணையும் தளம்.',
      subtitle: 'நவீன நகர்ப்புற உள்ளாட்சி அமைப்புகளுக்கான AI-சார்ந்த சொத்து மதிப்பீட்டு நுண்ணறிவுத் தளம்.',
      description: 'GeoProperty சொத்து பதிவேடுகளைக் கிடைக்கக்கூடிய புவியியல் தரவுகளுடன் (GIS) இணைத்து, இருப்பிட சூழலை ஆழமாகப் புரிந்து கொள்ளவும், சாத்தியமான முரண்பாடுகளை அடையாளம் காணவும், கள சரிபார்ப்பை முன்னுரிமைப்படுத்தவும் உதவுகிறது.',
      ctaExplore: 'GeoProperty-ஐ ஆராய்க',
      ctaPilot: 'பைலட் திட்ட கோரிக்கை',
      demoSimulation: '[மாதிரி உருவகப்படுத்துதல்]',
      tngisConnectorsActive: 'TNGIS இணைப்புகள் செயல்பாட்டில் உள்ளன',
      selectDemoParcel: 'மாதிரி மதிப்பீட்டுப் பார்சலைத் தேர்ந்தெடுக்கவும்:',
      cadastralOverlay: 'கிராம நில வரைபட அடுக்கு: வார்டு 12',
      cadastral: 'நில வரைபடம்',
      satellite: 'செயற்கைக்கோள்',
      zoning: 'மண்டலப் பிரிவு',
      spatialCoordinates: 'புவியியல் ஆயத்தொலைவுகள்:',
      administrativeBoundary: 'நிர்வாக எல்லை:',
      assessmentRecord: 'சொத்து வரி மதிப்பீட்டு எண்',
      registeredArea: 'பதிவு செய்யப்பட்ட பரப்பளவு',
      gisFootprint: 'GIS கணக்கீட்டுப் பரப்பளவு',
      aiAssessmentReview: 'AI மதிப்பீட்டு மறுஆய்வு',
      aiConfidence: 'AI நம்பகத்தன்மை:',
      recommended: 'பரிந்துரை:',
      fieldVerification: 'கள சரிபார்ப்பு தேவை',
      launchDossier: 'முழுமையான சொத்து ஆவணத்தைத் திறக்கவும்',
      simulationNotice: 'அங்கீகரிக்கப்பட்ட இடஞ்சார்ந்த கட்டமைப்பு அடிப்படையிலான செயல்முறை மாதிரி',
      demoParcels: {
        p1: {
          name: 'ஸ்ரீ கிருஷ்ணா பிளாசா (வணிக வளாகம்)',
          usage: 'வணிக / சில்லறை வணிக வளாகம்',
          builtUpSqft: '14,200 ச.அடி',
          gisFootprintSqft: '19,850 ச.அடி',
          variance: '+39.8% இடஞ்சார்ந்த பரப்பளவு வேறுபாடு',
          aiStatus: 'மறுஆய்வு பரிந்துரைக்கப்படுகிறது',
          aiConfidence: 'உயர் நிலை (High)',
          finding: 'நகராட்சி பதிவேட்டில் உள்ள பரப்பளவை விட GIS வரைபடத்தில் ~5,650 ச.அடி கூடுதல் பரப்பளவு கண்டறியப்பட்டுள்ளது.',
          location: 'வார்டு 12, மண்டலம் 9 (மயிலாப்பூர்), சென்னை'
        },
        p2: {
          name: 'கிரீன்வுட்ஸ் ரெசிடென்சி பிளாக் பி',
          usage: 'குடியிருப்பு அடுக்குமாடி வளாகம்',
          builtUpSqft: '8,400 ச.அடி',
          gisFootprintSqft: '8,650 ச.அடி',
          variance: '+2.9% (அனுமதிக்கப்பட்ட வரம்பிற்குள்)',
          aiStatus: 'சீரான நிலை (Consistent)',
          aiConfidence: 'உயர் நிலை (High)',
          finding: 'பதிவு செய்யப்பட்ட பரப்பளவும் GIS நில அளவை வரைபடமும் நகராட்சி விதிமுறைகளின்படி ஒத்துப் போகின்றன.',
          location: 'வார்டு 174, மண்டலம் 13 (அடையாறு), சென்னை'
        },
        p3: {
          name: 'தொழில்துறை சரக்கு சேமிப்புக் கிடங்கு 4',
          usage: 'தொழில்துறை சேமிப்புக் கிடங்கு',
          builtUpSqft: '22,000 ச.அடி',
          gisFootprintSqft: '31,400 ச.அடி',
          variance: '+42.7% கூடுதல் பரப்பளவு',
          aiStatus: 'கள நடவடிக்கை தேவை',
          aiConfidence: 'நடுத்தர நிலை (Medium)',
          finding: 'எல்லை இடைவெளி பகுதியில் பதிவு செய்யப்படாத மேற்கூரை விரிவாக்கம் GIS ஆய்வில் கண்டறியப்பட்டுள்ளது.',
          location: 'தொழிற்பேட்டை, அம்பத்தூர்'
        }
      }
    },
    trustStrip: {
      statement: 'தற்போதுள்ள புவியியல் தகவல் கட்டமைப்பு மற்றும் சொத்துத் தரவுகளுடன் தடையின்றி இணைந்து செயல்பட வடிவமைக்கப்பட்டது.',
      capabilities: {
        tngis: 'TNGIS ஒருங்கிணைப்பு',
        gisLayers: 'GIS அடுக்குகள்',
        spatialAnalysis: 'இடஞ்சார்ந்த பகுப்பாய்வு',
        propertyData: 'சொத்துத் தரவுகள்',
        aiReview: 'AI-உதவி மறுஆய்வு',
        fieldVerification: 'கள சரிபார்ப்பு'
      }
    },
    problem: {
      eyebrow: 'அடிப்படை சவால்',
      headlinePart1: 'சொத்து மதிப்பீடு என்பது அடிப்படையில் ஒரு',
      headlineAccent: 'இருப்பிடம் சார்ந்த பிரச்சனை.',
      description: 'நகர்ப்புற உள்ளாட்சி அமைப்புகளில் சொத்து விவரங்கள் வெவ்வேறு தனித்தனி அமைப்புகளில் பிரிக்கப்பட்டுள்ளன. இடஞ்சார்ந்த புவியியல் சூழல் இல்லாதபோது முரண்பாடுகளைக் கண்டறிவதும் கள ஆய்வுகளைத் திட்டமிடுவதும் அதிக நேரத்தை எடுத்துக்கொள்கிறது.',
      fragmentedTitle: 'தனிமைப்படுத்தப்பட்ட தரவுத் தொகுப்புகள்',
      disconnected: 'இணைக்கப்படாதவை',
      propertyRecords: 'சொத்துப் பதிவேடுகள்',
      propertyRecordsDesc: 'பழைய வரி பதிவேடுகள், கதவு எண்கள் மற்றும் காகிதக் கோப்புகள்',
      gisData: 'GIS தரவுகள்',
      gisDataDesc: 'பிரிக்கப்பட்ட நில அளவை வரைபடங்கள் மற்றும் நிர்வாக அடுக்குகள்',
      documents: 'அங்கீகார ஆவணங்கள்',
      documentsDesc: 'அனுமதிக்கப்பட்ட கட்டட வரைபடங்கள் & பத்திர பதிவுகள்',
      fieldNotes: 'களக் குறிப்புகள்',
      fieldNotesDesc: 'ஒருங்கிணைக்கப்படாத தரைமட்ட ஆய்வுக் குறிப்புகள்',
      fragmentedResult: 'விளைவு: தாமதமான மறுஆய்வு மற்றும் தரவு முரண்பாடுகள்',
      integratedBadge: 'ஒருங்கிணைக்கப்பட்டது',
      solutionTitle: 'GeoProperty ஒருங்கிணைந்த சூழல்',
      connectedBadge: 'இணைக்கப்பட்டது',
      solutionQuote: '"GeoProperty அனைத்து சூழல்களையும் ஒன்றாக இணைக்கிறது."',
      solutionDesc: 'பதிவு செய்யப்பட்ட சொத்துப் பதிவேடுகளைக் கிடைக்கக்கூடிய GIS அடுக்குகளுடன் நேரடியாக இணைப்பதன் மூலம், துல்லியமான இருப்பிட சூழலை உருவாக்கி, சாத்தியமான முரண்பாடுகளை வெளிச்சத்திற்குக் கொண்டுவருகிறது.',
      benefit1: 'ஒவ்வொரு சொத்திற்கும் ஒரே ஒருங்கிணைந்த புவியியல் ஆவணம்',
      benefit2: 'பதிவு செய்யப்பட்ட தரவுகளுடன் நில அளவை வரைபட ஒப்பீடு',
      benefit3: 'துல்லியமான கள ஆய்வுக்கு முன்னுரிமை அளிக்கும் AI பகுப்பாய்வு'
    },
    workflow: {
      eyebrow: 'முழுமையான செயல்பாட்டு சுழற்சி',
      headlinePart1: 'சொத்திற்கான ஒரே ஒருங்கிணைந்த',
      headlineAccent: 'புலனாய்வுப் பார்வை.',
      description: 'GeoProperty துண்டு துண்டான சொத்து மதிப்பீடுகளை 8-படிநிலைகள் கொண்ட துல்லியமான தரவு சார்ந்த செயல்முறையாக மாற்றுகிறது.',
      continuousLifecycle: 'தொடர்ச்சியான சுழற்சி',
      auditableRecord: 'தணிக்கை செய்யக்கூடிய அறிக்கை',
      configurableAcross: 'நகராட்சி வார்டு எல்லைகள் மற்றும் வருவாய் மண்டலங்களுக்கு ஏற்ப கட்டமைக்கக்கூடியது',
      steps: [
        {
          step: '01',
          title: 'சொத்தை கண்டறிதல்',
          tag: 'முகவரி & ஆயத்தொலைவுகள்',
          desc: 'கதவு எண், புல எண் (Survey No), மதிப்பீட்டு எண் அல்லது GPS மூலம் சொத்தின் இருப்பிடத்தைக் கண்டறிதல்.',
          details: 'நகராட்சி அடையாள எண்களை வார்டு வரைபடத்தின் துல்லியமான புவியியல் புள்ளிகளுடன் இணைக்கிறது.'
        },
        {
          step: '02',
          title: 'GIS சூழலை அமைத்தல்',
          tag: 'நிர்வாக & வரைபட எல்லை',
          desc: 'கிடைக்கக்கூடிய புல வரைபடப் பலகோணங்கள் (Polygons), வார்டு எல்லைகள் மற்றும் GIS தகவல்களை இணைத்தல்.',
          details: 'TNGIS அடுக்கு இணைப்பிகள் மற்றும் நிர்வாக இடஞ்சார்ந்த தரவுகளை ஒருங்கிணைக்கிறது.'
        },
        {
          step: '03',
          title: 'இடஞ்சார்ந்த பகுப்பாய்வு',
          tag: 'அருகாமை & இடைவெளி',
          desc: 'முக்கிய சாலைகள், நீர்நிலைகள், கட்டிட இடைவெளி தூரம் மற்றும் மண்டல பயன்பாட்டு விதிமுறைகளை ஆய்வு செய்தல்.',
          details: 'சாலை அகலம், நீர்நிலை பாதுகாப்பு மண்டல தூரம் போன்றவற்றை கணக்கிடுகிறது.'
        },
        {
          step: '04',
          title: 'தரவுகளை ஒப்பிடுதல்',
          tag: 'பரப்பளவு ஒப்பீடு',
          desc: 'பதிவு செய்யப்பட்ட கட்டடப் பரப்பளவை GIS வரைபடத்தின் உண்மையான பரப்பளவுடன் ஒப்பிட்டு சரிபார்த்தல்.',
          details: 'பரப்பளவு வேறுபாடுகளை சதவீதத்தில் கணக்கிட்டு முரண்பாடுகளைக் குறிக்கிறது.'
        },
        {
          step: '05',
          title: 'AI-உதவி மறுஆய்வு',
          tag: 'ஆதாரங்களின் தொகுப்பு',
          desc: 'சொத்துப் பதிவேடுகள், GIS வரைபடக் கூறுகள் மற்றும் ஆதாரங்களை ஒருங்கிணைத்து தெளிவான மதிப்பீட்டு சுருக்கத்தை உருவாக்குதல்.',
          details: 'சட்டப்பூர்வ பதிவுகளை மாற்றாமல் தெளிவான அவதானிப்புகள் மற்றும் பரிந்துரைகளை வழங்குகிறது.'
        },
        {
          step: '06',
          title: 'சரிபார்ப்பை முன்னுரிமைப்படுத்தல்',
          tag: 'இடர் அடிப்படையிலான வரிசைப்படுத்தல்',
          desc: 'முரண்பாடுகளின் முக்கியத்துவம் மற்றும் வருவாய் தாக்கத்தின் அடிப்படையில் சொத்துக்களை வரிசைப்படுத்துதல்.',
          details: 'அதிக முரண்பாடு உள்ள சொத்துக்களுக்கு கள ஆய்வு அதிகாரிகளை உடனடியாக அனுப்ப உதவுகிறது.'
        },
        {
          step: '07',
          title: 'கள சரிபார்ப்பு',
          tag: 'மொபைல் தரைமட்ட ஆய்வு',
          desc: 'மொபைல் GPS பதிவு, புவி-குறிச்சொல் (Geo-tagged) புகைப்படங்கள் மற்றும் அளவீட்டுப் படிவங்கள் மூலம் ஆய்வு செய்தல்.',
          details: 'கள ஆய்வாளர்கள் தளத்தில் உண்மையான பயன்பாடு மற்றும் தளங்களின் எண்ணிக்கையை சரிபார்க்க உதவுகிறது.'
        },
        {
          step: '08',
          title: 'அறிக்கை உருவாக்குதல்',
          tag: 'தணிக்கை ஆவணங்கள்',
          desc: 'சட்டரீதியான ஆய்வு மற்றும் பதிவேடு புதுப்பித்தலுக்குத் தேவையான கால முத்திரையிடப்பட்ட விரிவான தணிக்கை ஆவணங்களை உருவாக்குதல்.',
          details: 'இடஞ்சார்ந்த வரலாறு, கள புகைப்படங்கள் மற்றும் அலுவலர் குறிப்புகளுடன் PDF அறிக்கைகளை வழங்குகிறது.'
        }
      ]
    },
    property360: {
      eyebrow: 'ஒருங்கிணைந்த சொத்து ஆவணம்',
      title: 'Property 360',
      subtitle: 'பதிவேடுகளுக்கு அப்பால் சொத்தின் முழுமையான நிலவரத்தை அறிந்துகொள்ளுங்கள்.',
      description: 'GeoProperty நகராட்சி வரி பதிவேடுகள், வரைபட எல்லைகள், சாலை அணுகல் மற்றும் AI மறுஆய்வு அவதானிப்புகளை ஒரே ஊடாடும் தளத்தில் இணைக்கிறது.',
      dossierLabel: 'சொத்து புலனாய்வு ஆவணம்: UK360-TN-CHN-MYL-W12-00482',
      demoTag: '[மாதிரி டெமோ தரவு]',
      reviewRecommended: 'மறுஆய்வு பரிந்துரைக்கப்படுகிறது',
      cadastralBuffer: 'நில வரைபடம் + இடைவெளி பகுப்பாய்வு',
      nearestArterialRoad: 'அருகிலுள்ள முக்கிய சாலை:',
      nearestArterialRoadVal: 'லஸ் சர்ச் சாலை (48மீ முன்பக்க அணுகல்)',
      waterbodyBuffer: 'நீர்நிலை பாதுகாப்பு மண்டலம்:',
      waterbodyBufferVal: 'விதிமுறைகளுக்கு உட்பட்டது (கால்வாயிலிருந்து 180மீ)',
      masterPlanZoning: 'முக்கிய திட்ட மண்டலப் பிரிவு:',
      masterPlanZoningVal: 'வணிக மற்றும் சில்லறை வர்த்தக மண்டலம்',
      identityHeading: 'சொத்து அடையாளம் & மதிப்பீடு',
      wardLabel: 'வார்டு 12 • மயிலாப்பூர்',
      assessmentNoLabel: 'சொத்து வரி மதிப்பீட்டு எண்',
      surveyRefLabel: 'புல எண் (Survey No)',
      propertyUsageLabel: 'சொத்தின் பயன்பாடு',
      propertyUsageVal: 'வணிக வளாகம் / கடைகள்',
      registeredFloorsLabel: 'பதிவு செய்யப்பட்ட தளங்கள்',
      registeredFloorsVal: 'தரைத்தளம் + 2 தளங்கள்',
      registeredBuiltUpArea: 'பதிவு செய்யப்பட்ட கட்டடப் பரப்பு:',
      observedSpatialFootprint: 'GIS வரைபடக் கட்டடப் பரப்பு:',
      areaVarianceAlert: 'பரப்பளவு வேறுபாடு: +39.8% சாத்தியமான முரண்பாடு கண்டறியப்பட்டுள்ளது',
      aiReviewHeading: 'AI-உதவி மதிப்பீட்டு மறுஆய்வு',
      aiReviewFinding: '"சாத்தியமான முரண்பாடு கண்டறியப்பட்டுள்ளது: தரைத்தளம்+2 தளங்களில் உள்ள வரைபடக் கட்டடப் பரப்பு பதிவு செய்யப்பட்ட நகராட்சி வரி பதிவேட்டை விட தோராயமாக 5,650 ச.அடி அதிகமாக உள்ளது. கூடுதல் தரைமட்ட சரிபார்ப்பு தேவைப்படலாம்."',
      synthesizedEvidence: 'ஆதாரம்: புல வரைபடப் பலகோணம் + வரிப் பதிவேடு',
      assessorAction: 'மதிப்பீட்டாளர் நடவடிக்கை:',
      assessorActionVal: 'கள ஆய்வுப் பணி',
      uiDemoNotice: 'பயனர் இடைமுக செயல்முறை விளக்கம் மட்டுமே. விளக்கத்திற்காக மாதிரி தரவுகள் பயன்படுத்தப்பட்டுள்ளன.'
    },
    gisIntelligence: {
      eyebrow: 'புவியியல் தகவல் ஆழம்',
      headlinePart1: 'ஒவ்வொரு சொத்தையும் அதன்',
      headlineAccent: 'புவியியல் சூழலில் காண்க.',
      description: 'GeoProperty சொத்தின் இருப்பிட சூழலை மேம்படுத்தவும் இடஞ்சார்ந்த பகுப்பாய்வை ஆதரிக்கவும் கட்டமைக்கப்பட்ட புவியியல் தகவல் சேவைகளைப் பயன்படுத்துகிறது.',
      tngisIntegrationNote: 'கட்டமைக்கப்பட்டுள்ள இடங்களில் கிடைக்கக்கூடிய TNGIS புவியியல் தகவல் சேவைகளுடன் ஒருங்கிணைக்க வடிவமைக்கப்பட்டுள்ளது.',
      spatialConnector: 'இடஞ்சார்ந்த இணைப்பு',
      tngisCardTitle: 'TNGIS இணைப்பு கட்டமைப்பு',
      tngisCardDesc: 'எல்லை விபரங்கள், வருவாய் கிராம சூழல் மற்றும் நிர்வாக ஒருங்கிணைப்புகளைப் பெற கிடைக்கக்கூடிய தமிழ்நாடு TNGIS சேவைகளுடன் இணைகிறது.',
      tngisCardFootnote: '* சேவைகளின் இருப்பு மற்றும் அங்கீகரிக்கப்பட்ட அணுகலுக்கு உட்பட்டது',
      features: [
        {
          title: 'நிர்வாக எல்லை சூழல்',
          desc: 'மாநிலம், மாவட்டம், தாலுகா, கிராமம், நகராட்சி மண்டலம் மற்றும் வார்டு எல்லைகளுக்குள் சொத்துக்களை துல்லியமாக நிலைநிறுத்துதல்.'
        },
        {
          title: 'GIS பண்புக்கூறுகள்',
          desc: 'புல எண்கள் (Survey Numbers), உட்பிரிவு எல்லைகள் மற்றும் நிலப் பயன்பாட்டு வகைப்பாடுகளை அணுகுதல்.'
        },
        {
          title: 'எல்லை பகுப்பாய்வு',
          desc: 'சொத்தின் நடைமுறை சுற்றளவை பதிவு செய்யப்பட்ட புல வரைபட எல்லைகளுடன் ஒப்பிட்டு இடஞ்சார்ந்த சீரமைப்பை ஆய்வு செய்தல்.'
        },
        {
          title: 'சுற்றுப்புற உள்கட்டமைப்பு பகுப்பாய்வு',
          desc: 'முக்கிய சாலைகள், பொதுப் போக்குவரத்து முனையங்கள் மற்றும் பயன்பாட்டு இணைப்புகளை அடையாளம் காணுதல்.'
        },
        {
          title: 'அருகாமை தூரக் கணக்கீடு',
          desc: 'நீர்நிலைகள், பாதுகாக்கப்பட்ட காடுகள் மற்றும் பொது வசதிகளுக்கான துல்லியமான தூரத்தைக் கணக்கிடுதல்.'
        },
        {
          title: 'இடஞ்சார்ந்த தேடல் & ஆரம் சார்ந்த வினவல்கள்',
          desc: 'புவியியல் ஆரம் (Radius), வருவாய் புல எண், தெரு அல்லது நிர்வாக வார்டு வாரியாக சொத்துக்களைத் தேடுதல்.'
        },
        {
          title: 'கட்டமைக்கப்பட்ட GIS அடுக்குகள்',
          desc: 'மண்டலப் பிரிவுகள், சுற்றுச்சூழல் பாதுகாப்பு மண்டலங்கள் மற்றும் வெள்ள பாதிப்பு அடுக்குகளைத் தேர்வு செய்து பார்த்தல்.'
        }
      ]
    },
    propertyData: {
      eyebrow: 'தரவு ஒருங்கிணைப்பு & ஏற்புத்திறன்',
      headlinePart1: 'சொத்துப் பதிவேடுகளை வரைபடத்துடன்',
      headlineAccent: 'இணைக்கவும்.',
      description: 'GeoProperty நகராட்சி சொத்துப் பதிவேடுகளை அங்கீகரிக்கப்பட்ட API-கள், அட்டவணை கோப்புகள் அல்லது தரவுத்தளங்கள் வழியாகப் பெற்று, தரவுகளை முறைப்படுத்தி புவியியல் வரைபடத்துடன் இணைக்கிறது.',
      authorizedIngestion: 'அங்கீகரிக்கப்பட்ட ஒருங்கிணைப்பு',
      sources: [
        {
          title: 'அங்கீகரிக்கப்பட்ட API ஒருங்கிணைப்புகள்',
          desc: 'நகராட்சி ERP அமைப்புகள், பில்லிங் தளங்கள் மற்றும் சொத்துத் தரவுத்தளங்களுடன் பாதுகாப்பான REST & Webhook இணைப்பிகள்.'
        },
        {
          title: 'CSV & Excel கோப்பு இறக்குமதி',
          desc: 'நகராட்சி வரிப் பதிவேடுகள், வார்டு பதிவுகள் மற்றும் நில அளவையாளர் விரிதாள்களை அதிவேகமாக ஏற்றுதல்.'
        },
        {
          title: 'கட்டமைக்கப்பட்ட இடஞ்சார்ந்த தரவுகள்',
          desc: 'பார்சல் எல்லைகள் மற்றும் வார்டு வடிவங்களைக் கொண்ட GeoJSON, Shapefile கோப்புகளுக்கான ஆதரவு.'
        },
        {
          title: 'அரசு அமைப்பு ஒருங்கிணைப்புகள்',
          desc: 'பத்திரப் பதிவுத் துறை மற்றும் நகரமைப்பு வளர்ச்சி முகமைகளுடன் எதிர்கால இணைப்புக்கான விரிவாக்கக் கட்டமைப்பு.'
        }
      ],
      pipelineTag: 'முக்கிய தரவு செயலாக்கப் பாதை',
      pipelineTitle: 'மூலப் பதிவேடுகளிலிருந்து இடஞ்சார்ந்த நுண்ணறிவு வரை',
      stages: [
        {
          stage: 'படிநிலை 01',
          title: 'சொத்துத் தரவுத்தொகுப்பு',
          desc: 'வரிப் பதிவேடுகள், கதவு எண்கள், பதிவு செய்யப்பட்ட கட்டடப் பரப்பு & முந்தைய பயன்பாடு'
        },
        {
          stage: 'படிநிலை 02',
          title: 'தரவு தரப்படுத்தல்',
          desc: 'முகவரி கூறுகள், வருவாய் புலக் குறியீடுகள் & உரிமையாளர் விபரங்களை சீரமைத்தல்'
        },
        {
          stage: 'படிநிலை 03',
          title: 'GIS பொருத்துதல்',
          desc: 'புவியியல் குறியீட்டு பொருத்தம், புல வரைபட இணைப்பு & வார்டு வரைபட எல்லை பொருத்தம்'
        },
        {
          stage: 'படிநிலை 04',
          title: 'சொத்து நுண்ணறிவு',
          desc: 'ஒருங்கிணைந்த இடஞ்சார்ந்த ஆவணம், முரண்பாடு மதிப்பீடு & AI மறுஆய்வு சுருக்கம்'
        }
      ]
    },
    aiIntelligence: {
      eyebrow: 'விளக்கமளிக்கக்கூடிய முடிவெடுக்கும் ஆதரவு',
      headlinePart1: 'முடிவுகளை ஆதரிக்கும் AI —',
      headlineAccent: 'அவற்றை மாற்றுவதற்கல்ல.',
      description: 'GeoProperty கிடைக்கக்கூடிய ஆதாரங்களைச் சுருக்கவும், சாத்தியமான முரண்பாடுகளை அடையாளம் காணவும், ஆய்வுப் பணிகளை வரிசைப்படுத்தவும் AI-ஐப் பயன்படுத்துகிறது.',
      statutoryDisclaimer: 'சட்டரீதியான இறுதி முடிவெடுக்கும் அதிகாரம் 100% நகராட்சி மற்றும் வருவாய் அதிகாரிகளிடமே இருக்கும்.',
      principles: [
        {
          title: 'பல ஆதார இடஞ்சார்ந்த தொகுப்பு',
          desc: 'தகவல்களைத் தனியாகப் பார்க்காமல், பதிவு செய்யப்பட்ட பரப்பு, புல வரைபடம், சாலை அணுகல் மற்றும் பயன்பாட்டு மாற்றங்களை ஒருங்கிணைத்து ஒரு தெளிவான கண்ணோட்டத்தை AI உருவாக்குகிறது.'
        },
        {
          title: 'விளக்கமளிக்கக்கூடிய முரண்பாடு கண்டறிதல்',
          desc: 'ஒவ்வொரு AI அவதானிப்பும் சரிபார்க்கக்கூடிய இடஞ்சார்ந்த ஆதாரங்கள் மற்றும் வெளிப்படையான நம்பகத்தன்மை நிலைகளுடன் குறிப்பிடப்படுகிறது.'
        },
        {
          title: 'இலக்கு சார்ந்த களப்பணி உருவாக்கம்',
          desc: 'தளத்தில் ஆய்வு செய்ய வேண்டிய துல்லியமான கேள்விகளை (எ.கா. தளங்களின் எண்ணிக்கை அல்லது வணிக பயன்பாடு) கள அதிகாரிகளுக்கு தானாகவே வழங்குகிறது.'
        }
      ],
      cardHeading: 'AI மதிப்பீட்டு மறுஆய்வு',
      cardSub: 'ஆவணம் #UK360-TN-CHN-MYL-W12-00482',
      statusBadge: 'மறுஆய்வு பரிந்துரைக்கப்படுகிறது',
      findingLabel: 'கண்டுபிடிப்பு:',
      findingText: 'சொத்து விபரங்களுக்கு கூடுதல் சரிபார்ப்பு தேவைப்படலாம். நடைமுறையிலுள்ள வரிப் பதிவேட்டை விட வரைபடக் கட்டடப் பரப்பளவில் ~39.8% கூடுதல் விரிவாக்கம் காணப்படுகிறது.',
      synthesizedEvidenceLabel: 'ஒருங்கிணைக்கப்பட்ட ஆதாரங்கள்:',
      ev1Title: '1. சொத்துப் பதிவு',
      ev1Val: '14,200 ச.அடி (பதிவு)',
      ev2Title: '2. GIS வரைபடம்',
      ev2Val: '19,850 ச.அடி (வரைபடம்)',
      ev3Title: '3. சாலை அணுகல்',
      ev3Val: '48மீ முக்கிய சாலை',
      assessorConfidence: 'மதிப்பீட்டாளர் நம்பகத்தன்மை',
      assessorConfidenceVal: 'நடுத்தரம் (0.82)',
      recommendedAction: 'பரிந்துரைக்கப்பட்ட நடவடிக்கை',
      recommendedActionVal: 'கள சரிபார்ப்பு பணி',
      advisoryNotice: 'AI பகுப்பாய்வு என்பது வருவாய் அதிகாரிகளுக்கான ஆலோசனைக் கருவியாக மட்டுமே செயல்படுகிறது.'
    },
    fieldVerification: {
      eyebrow: 'தரைமட்ட உண்மை நிலை சரிபார்ப்பு',
      headlinePart1: 'டிஜிட்டல் நுண்ணறிவை',
      headlineAccent: 'கள நடவடிக்கையாக மாற்றுங்கள்.',
      description: 'மொபைல் கள ஆய்வுகள், இணையமில்லா தரவுச் சேகரிப்பு (Offline), புவி-குறியிடப்பட்ட புகைப்படங்கள் மற்றும் கால முத்திரையிடப்பட்ட தணிக்கை பதிவுகள் மூலம் இடஞ்சார்ந்த முரண்பாடுகளை உறுதிப்படுத்துங்கள்.',
      workflowSteps: [
        { label: 'AI கொடி', desc: 'முரண்பாடு கண்டறிதல்' },
        { label: 'அலுவலர் நியமனம்', desc: 'வார்டு ஆய்வாளருக்கு ஒதுக்கீடு' },
        { label: 'கள ஆய்வு', desc: 'மொபைல் வழிசெலுத்தல்' },
        { label: 'GPS / புகைப்படங்கள்', desc: 'புவி-குறியிடப்பட்ட சான்றுகள்' },
        { label: 'சரிபார்ப்பு', desc: 'அளவீட்டு உறுதிப்படுத்தல்' },
        { label: 'பதிவு புதுப்பித்தல்', desc: 'நகராட்சி ஒத்திசைவு' },
        { label: 'தணிக்கை பதிவு', desc: 'கால முத்திரையிடப்பட்ட ஆவணம்' }
      ],
      capabilities: [
        {
          title: 'புவி-குறியிடப்பட்ட புகைப்பட சரிபார்ப்பு',
          desc: 'குறியாக்கம் செய்யப்பட்ட GPS ஆயத்தொலைவுகள் மற்றும் கால முத்திரையுடன் முகப்பு மற்றும் தள புகைப்படங்களைப் பதிவு செய்தல்.'
        },
        {
          title: 'இணையமில்லா (Offline) களச் செயல்பாடு',
          desc: 'குறைந்த இணைய வசதி உள்ள வார்டுகளிலும் முழு ஆய்வை மேற்கொள்ளலாம்; இணையம் கிடைத்ததும் தானாகவே ஒத்திசையும்.'
        },
        {
          title: 'மாற்ற முடியாத டிஜிட்டல் தணிக்கை பதிவு',
          desc: 'ஒவ்வொரு கள சமர்ப்பிப்பும் ஆய்வாளர் எண், தேதி, நேரம் மற்றும் ஆயத்தொலைவுகளைக் கொண்ட பாதுகாப்பான பதிவை உருவாக்குகிறது.'
        }
      ],
      mobileScreen: {
        taskHeader: 'களப் பணி எண் #8492',
        gpsLock: 'GPS பூட்டு: ±2.4மீ',
        assignedProperty: 'ஒதுக்கப்பட்ட சொத்து',
        address: 'கதவு 14/B, லஸ் சர்ச் சாலை, மயிலாப்பூர்',
        surveyWard: 'புல எண் 408/2A • வார்டு 12',
        chk1Label: '1. தற்போதைய பயன்பாட்டை சரிபார்க்கவும்',
        chk1Val: 'வணிக வளாகம்',
        chk2Label: '2. தளங்களின் எண்ணிக்கையைக் கணக்கிடவும்',
        chk2Val: 'தரைத்தளம் + 3 தளங்கள்',
        chk3Label: '3. புவி-குறிச்சொல் முகப்பு புகைப்படம்',
        chk3Val: '2 புகைப்படங்கள் எடுக்கப்பட்டன',
        submitBtn: 'சரிபார்ப்பு அறிக்கையை சமர்ப்பிக்கவும்',
        officerSign: 'ஆய்வாளர் கே. ரமநாதன் (ID: TN-GCC-092) அவர்களால் கையொப்பமிடப்பட்டது'
      }
    },
    streetView: {
      eyebrow: 'காட்சி தரைமட்ட சூழல்',
      headlinePart1: 'தளத்திற்குச் செல்லும் முன்',
      headlineAccent: 'முன்னோட்டம் இடுங்கள்.',
      description: 'கிடைக்கக்கூடிய இடங்களில், கள ஆய்வுக்குச் செல்வதற்கு முன் தெருக் காட்சிப் படங்கள் கூடுதல் காட்சிப் பின்னணியை வழங்க முடியும்.',
      disclaimerNote: 'தெருக் காட்சி (Street View) என்பது ஆரம்ப காட்சிப் பின்னணியை மட்டுமே வழங்குகிறது; சட்டப்பூர்வ உரிமை அல்லது எல்லைகளை இது உறுதிப்படுத்தாது.',
      card1: {
        tag: '1. GIS ஆயத்தொலைவுகள்',
        title: 'லஸ் சர்ச் சாலை பகுதி',
        desc: 'அட்சரேகை: 13.0338° N, தீர்க்கரேகை: 80.2678° E. மண்டலம் 9 வரைபடத்தில் 48மீ சாலை முன்பக்கத்துடன் இரு நுழைவாயில்களுடன் கண்டறியப்பட்டது.',
        matchLabel: 'வரைபடப் பொருத்தம்:',
        matchVal: 'உறுதி செய்யப்பட்டது (99.4%)',
        streetTypeLabel: 'தெரு வகைப்பாடு:',
        streetTypeVal: 'முக்கிய வணிகச் சாலை'
      },
      card2: {
        tag: '2. தெருக் காட்சி சூழல்',
        panTilt: '360° சுழற்சி மற்றும் கோணம்',
        hudLabel: 'வணிக சில்லறை காட்சியகம் தெரிகிறது',
        heading: 'திசை: 274° மேற்கு',
        pitch: 'சாய்வு: +4.2°',
        subjectStatus: 'பார்வை கிடைக்கிறது'
      },
      card3: {
        tag: '3. வருகைக்கு முந்தைய மதிப்பீடு',
        title: 'முன்னோட்ட சுருக்கம்',
        desc: '3 அடுக்கு வணிக வளாகம் தளத்தில் இயங்குவதைக் காட்சி சூழல் உறுதிப்படுத்துகிறது, கள ஆய்வுக்கு முன்னரே முரண்பாட்டை சரிபார்க்க உதவுகிறது.',
        auditStatusLabel: 'முன்னோட்ட நிலை:',
        auditStatusVal: 'கொடியிடப்பட்டது',
        routeLabel: 'ஆய்வாளர் வழித்தடம்:',
        routeVal: 'வார்டு 12-க்கு ஒதுக்கப்பட்டது'
      }
    },
    analytics: {
      eyebrow: 'நகராட்சி சொத்துத் தொகுப்பு மேலோட்டம்',
      headlinePart1: 'தனிப்பட்ட சொத்துக்களிலிருந்து',
      headlineAccent: 'முழுமையான போர்ட்ஃபோலியோ நுண்ணறிவு வரை.',
      description: 'நகர்ப்புற உள்ளாட்சி அமைப்புகள், வார்டுகள் மற்றும் வருவாய் வட்டங்கள் முழுவதும் மதிப்பீட்டு அளவு, வரைபட பொருத்தம் மற்றும் நிலுவையில் உள்ள கள ஆய்வுகளைக் கண்காணிக்கலாம்.',
      dashboardTitle: 'நகராட்சி மதிப்பீடு மற்றும் இடஞ்சார்ந்த மேலோட்டக் கட்டுப்பாட்டு பலகம்',
      circleSub: 'பெருநகர சென்னை மாநகராட்சி • மண்டலம் 9 (மயிலாப்பூர்) வருவாய் வட்டம்',
      demoPreviewTag: '[டெமோ மாதிரி முன்னோட்டம்]',
      kpis: {
        kpi1Title: 'மறுஆய்வு செய்யப்பட்ட சொத்துக்கள்',
        kpi1Sub: '+18.4% முந்தைய மாதத்தை விட',
        kpi2Title: 'GIS வரைபட பொருத்தங்கள்',
        kpi2Sub: '94.5% இடஞ்சார்ந்த பொருத்தம்',
        kpi3Title: 'மறுஆய்வு பரிந்துரைக்கப்பட்டவை',
        kpi3Sub: '17.1% முரண்பாடு வாய்ப்பு வீதம்',
        kpi4Title: 'நிலுவையில் உள்ள கள ஆய்வுகள்',
        kpi4Sub: '6 வார்டு குழுக்களுக்கு ஒதுக்கப்பட்டுள்ளது'
      },
      modules: {
        m1Title: 'மதிப்பீட்டு நிலை',
        m1Row1: 'செயல்பாட்டில் உள்ள பதிவுகள்',
        m1Row2: 'திருத்த நிலுவையில் உள்ளவை',
        m1Row3: 'கள ஆய்வில் உள்ளவை',
        m2Title: 'சரிபார்ப்பு நிலை',
        m2Row1: 'சரிபார்க்கப்பட்டு உறுதி செய்யப்பட்டது',
        m2Row2: 'கள ஆய்வுக்கு ஒதுக்கப்பட்டது',
        m2Row3: 'ஆதாரங்கள் ஒப்பிடப்பட்டன',
        m2Row4: 'முடிக்கப்பட்டு காப்பகப்படுத்தப்பட்டது',
        m3Title: 'GIS பாதுகாப்பு எல்லை',
        m3Row1: 'புல வரைபடப் பொருத்தம்',
        m3Row2: 'சாலை அணுகல் வரைபடம்',
        m3Row3: 'மண்டலப் பிரிவு வரைபடம்',
        m3Row4: 'நீர்நிலை பாதுகாப்பு இடைவெளிகள்',
        m4Title: 'மறுஆய்வு முன்னுரிமை',
        m4Row1: 'உயர் முன்னுரிமை (>30% வேறுபாடு)',
        m4Row2: 'நடுத்தர முன்னுரிமை (10-30%)',
        m4Row3: 'குறைந்த முன்னுரிமை (<10% வேறுபாடு)',
        m4Row4: 'முரண்பாடுகள் இல்லை'
      }
    },
    howItWorks: {
      eyebrow: 'செயல்முறை நெறிமுறை',
      headlinePart1: 'GeoProperty எவ்வாறு',
      headlineAccent: 'செயல்படுகிறது.',
      description: 'நகராட்சி பதிவேடுகளை புவியியல் உண்மை நிலை மற்றும் கள ஆய்வுகளுடன் இணைக்கும் 5-படிநிலை செயல்பாட்டு முறை.',
      phasePrefix: 'படிநிலை',
      steps: [
        {
          num: '01',
          title: 'தரவுகளை இணைத்தல்',
          desc: 'சொத்து வரி பதிவேடுகள், கதவு எண்கள் மற்றும் புல எண்களை பாதுகாப்பான API அல்லது கோப்பு மூலம் பதிவேற்றுதல்.'
        },
        {
          num: '02',
          title: 'சொத்துக்களை வரைபடத்தில் பொருத்துதல்',
          desc: 'சொத்துக்களை புவியியல் ஆயத்தொலைவுகள், நில அளவை எல்லைகள் மற்றும் வருவாய் தொகுதிகளுடன் பொருத்துதல்.'
        },
        {
          num: '03',
          title: 'GIS சூழலை ஆய்வு செய்தல்',
          desc: 'கட்டடப் பரப்பளவு, எல்லை இடைவெளிகள், சாலை அணுகல் மற்றும் மண்டல கட்டுப்பாடுகளை மதிப்பீடு செய்தல்.'
        },
        {
          num: '04',
          title: 'AI-உதவி மறுஆய்வு',
          desc: 'ஆதாரங்களை ஒருங்கிணைத்து, பதிவேடுகளுக்கும் நில அமைப்பிற்கும் இடையிலான முரண்பாடுகளைக் கண்டறிந்து இடர் மதிப்பீடு செய்தல்.'
        },
        {
          num: '05',
          title: 'சரிபார்த்து நடவடிக்கை எடுத்தல்',
          desc: 'மொபைல் கள ஆய்வுகளை அனுப்பி, புவி-குறியிடப்பட்ட சான்றுகளைச் சேகரித்து சட்டப்பூர்வ பதிவேடுகளைப் புதுப்பித்தல்.'
        }
      ]
    },
    useCases: {
      eyebrow: 'பயனாளர் மதிப்பு',
      headlinePart1: 'முழுமையான நகர்ப்புற சுற்றுச்சூழல் அமைப்பிற்காக',
      headlineAccent: 'உருவாக்கப்பட்டது.',
      description: 'நகராட்சித் தலைமை, வருவாய்த் துறைகள், GIS வல்லுநர்கள் மற்றும் கள ஆய்வாளர்களுக்கு ஏற்ற நுண்ணறிவு மற்றும் பணிப்பாய்வுகளை வழங்குகிறது.',
      roleTailored: 'பணிக்கு ஏற்றவாறு அமைந்தது',
      operationalModule: 'செயல்பாட்டு தொகுதி',
      roles: [
        {
          title: 'நகர்ப்புற உள்ளாட்சி அமைப்புகள் (ULBs)',
          audience: 'மாநகராட்சிகள் & நகராட்சிகள்',
          desc: 'ஒருங்கிணைந்த GIS நுண்ணறிவு, இடஞ்சார்ந்த மறுஆய்வு மற்றும் சீரான சரிபார்ப்புகளுடன் சொத்து வரி நிர்வாகத்தை ஆதரிக்கிறது.'
        },
        {
          title: 'சொத்து மதிப்பீட்டுக் குழுக்கள்',
          audience: 'மதிப்பீட்டு அலுவலர்கள் & வரி ஆய்வாளர்கள்',
          desc: 'சீரற்ற தணிக்கைகளுக்குப் பதிலாக, இடஞ்சார்ந்த முரண்பாடு குறிகாட்டிகளைப் பயன்படுத்தி மதிப்பீடுகளுக்கு முன்னுரிமை அளித்து ஆதாரபூர்வமான மறுஆய்வை உறுதி செய்தல்.'
        },
        {
          title: 'வருவாய் மற்றும் வரித் துறைகள்',
          audience: 'நகராட்சி நிதி மற்றும் வருவாய் ஆணையர்கள்',
          desc: 'நகராட்சி மதிப்பீட்டுப் பதிவேடுகளை ஆதரிப்பதற்காக சாத்தியமான பரப்பளவு முரண்பாடுகள், பயன்பாட்டு மாற்றங்கள் மற்றும் பதிவு செய்யப்படாத பதிவுகளை அடையாளம் காணுதல்.'
        },
        {
          title: 'GIS மற்றும் வரைபடக் குழுக்கள்',
          audience: 'நகர GIS பொறியாளர்கள் & வரைபடவியலாளர்கள்',
          desc: 'GIS நில அளவை அடுக்குகளுக்கும் நகராட்சி தரவுத்தளங்களுக்கும் இடையே உள்ள இடைவெளியைக் குறைத்து, இடஞ்சார்ந்த அடுக்குகளை சரிபார்க்கப்பட்ட மதிப்பீட்டு விபரங்களுடன் இணைத்தல்.'
        },
        {
          title: 'கள சரிபார்ப்புக் குழுக்கள்',
          audience: 'வார்டு நில அளவையாளர்கள் & தரைமட்ட ஆய்வாளர்கள்',
          desc: 'கள அதிகாரிகளுக்கு மொபைல் சரிபார்ப்புக் கருவிகள், GPS-இருப்பிட உறுதிப்படுத்தல் மற்றும் புவி-குறியிடப்பட்ட புகைப்பட சான்றுகளை வழங்குகிறது.'
        },
        {
          title: 'திட்டமிடல் மற்றும் உள்கட்டமைப்புக் குழுக்கள்',
          audience: 'நகர திட்டமிடுபவர்கள் & வளர்ச்சி முகமைகள்',
          desc: 'உண்மையான கட்டடச் சூழலுக்கு எதிராக நகர்ப்புற அடர்த்தி, கட்டிட இடைவெளி விதிமுறைகள், நீர்நிலை பாதுகாப்பு மற்றும் உள்கட்டமைப்புத் தேவைகளை மதிப்பீடு செய்தல்.'
        }
      ]
    },
    architecture: {
      eyebrow: 'தொழில்நுட்பக் கட்டமைப்பு & பாதுகாப்பு',
      headlinePart1: 'தற்போதுள்ள அமைப்புகளுடன் இணைந்து செயல்படும்',
      headlineAccent: 'நுண்ணறிவு அடுக்கு.',
      description: 'பழைய அமைப்புகளை மாற்ற வேண்டிய அவசியமின்றி, நகராட்சி தரவுத்தளங்கள் மற்றும் GIS சேவைகளுடன் இணைந்து செயல்படும் அதிநவீன SaaS நுண்ணறிவு அடுக்கு.',
      layers: [
        {
          layerTag: 'அடுக்கு 01 • அங்கீகரிக்கப்பட்ட தரவு ஒருங்கிணைப்பு & வரைபட இணைப்பிகள்',
          badge: 'பல்வேறு மூல இணைப்பிகள்',
          cards: [
            {
              title: 'நகராட்சி சொத்துப் பதிவேடுகள்',
              desc: 'வரிப் பதிவேடுகள், மதிப்பீட்டு எண்கள், தளப் பரப்பளவு, பதிவு செய்யப்பட்ட உரிமையாளர்கள்'
            },
            {
              title: 'TNGIS & புவியியல் சேவைகள்',
              desc: 'புல எல்லைகள், வருவாய் தொகுதிகள், வார்டு பலகோணங்கள் & சாலை வரைபடங்கள்'
            },
            {
              title: 'அங்கீகரிக்கப்பட்ட நகரத் தரவுகள்',
              desc: 'முக்கிய திட்ட மண்டலப் பிரிவுகள், சுற்றுச்சூழல் பாதுகாப்பு இடைவெளிகள் & பயன்பாட்டு வழிகள்'
            }
          ]
        },
        {
          layerTag: 'அடுக்கு 02 • தரவு தரப்படுத்தல் & GIS நுண்ணறிவு மையம்',
          badge: 'இடஞ்சார்ந்த கணக்கீட்டு மையம்',
          cards: [
            {
              title: 'தரவு முறைப்படுத்தல் & தீர்வு',
              desc: 'முகவரிகளை முறைப்படுத்துகிறது, புல அடையாளங்களை சீரமைக்கிறது மற்றும் இருப்பிடத்தை நிலைநிறுத்துகிறது'
            },
            {
              title: 'இடஞ்சார்ந்த தொடர்பு பகுப்பாய்வு',
              desc: 'வரைபட எல்லை மேற்பொருத்தம், கட்டிட இடைவெளிகள், சாலை அணுகல் & பாதுகாப்பு விதிமுறைகளை கணக்கிடுகிறது'
            }
          ]
        },
        {
          layerTag: 'அடுக்கு 03 • AI முரண்பாடு தொகுப்பு & முன்னுரிமை மதிப்பீடு',
          badge: 'விளக்கமளிக்கக்கூடிய AI',
          cards: [
            {
              title: 'பன்முக முரண்பாடு மதிப்பீடு',
              desc: 'பரப்பளவு வேறுபாடு, தள மாற்றங்கள், பயன்பாட்டு முரண்பாடுகள் & மண்டல விதிமுறைகளை ஆராய்கிறது'
            },
            {
              title: 'நம்பகத்தன்மை மதிப்பீடு & வரிசைப்படுத்தல்',
              desc: 'வெளிப்படையான ஆதார சுருக்கங்களுடன் கள ஆய்வுக்குரிய வழக்குகளை வரிசைப்படுத்துகிறது'
            }
          ]
        },
        {
          layerTag: 'அடுக்கு 04 • களச் செயல்பாடுகள், சட்டரீதியான அறிக்கைகள் & நிர்வாகம்',
          badge: 'மனித முடிவெடுக்கும் ஆளுமை',
          cards: [
            {
              title: 'மொபைல் கள சரிபார்ப்பு',
              desc: 'GPS பூட்டப்பட்ட தரைமட்ட ஆய்வுகள், புகைப்பட சான்றுகள் & ஆஃப்லைன் ஒத்திசைவு'
            },
            {
              title: 'போர்ட்ஃபோலியோ பகுப்பாய்வு & வரிப் பட்டியல்',
              desc: 'நிர்வாகக் கட்டுப்பாட்டு பலகங்கள், வார்டு KPI கண்காணிப்பு & பதிவேடு சமரசம்'
            },
            {
              title: 'நிறுவனப் பாதுகாப்பு & RBAC',
              desc: 'பங்கு சார்ந்த அணுகல் கட்டுப்பாடு, தரவு குறியாக்கம் & முழுமையான தணிக்கை பதிவுகள்'
            }
          ]
        }
      ]
    },
    whyUnikorn360: {
      eyebrow: 'எங்களின் அடிப்படைக் கொள்கை',
      headlinePart1: 'ஒருங்கிணைந்த நுண்ணறிவு அடுக்காக உருவாக்கப்பட்டது —',
      headlineAccent: 'மற்றொரு தனிமைப்படுத்தப்பட்ட அமைப்பல்ல.',
      description: 'நகராட்சி பதிவேடுகளுக்கும் நில அளவை உண்மை நிலவரத்திற்கும் இடையே உள்ள பிளவை சரிசெய்ய யுனிகார்ன்360 AI சொல்யூஷன்ஸ் GeoProperty-ஐ உருவாக்கியுள்ளது.',
      corePrinciple: 'அடிப்படைக் கொள்கை',
      pillars: [
        {
          num: '01',
          title: 'GIS-Native (புவியியல் அடிப்படை)',
          subtitle: 'இடஞ்சார்ந்த சூழலே அடிப்படை அடித்தளம்',
          desc: 'புவியியல் சூழல் இல்லாமல் சொத்து நுண்ணறிவு சாத்தியமில்லை. GeoProperty புவியியல் இருப்பிடம், புல வரைபடங்கள், சாலைகள் மற்றும் சுற்றுச்சூழல் எல்லைகளை முதன்மை தரவு பரிமாணங்களாகக் கருதுகிறது.'
        },
        {
          num: '02',
          title: 'AI-Assisted (AI-உதவி)',
          subtitle: 'ஆதாரங்களின் தொகுப்பு, புரியாத மறைமுக முடிவுகளல்ல',
          desc: 'எங்கள் AI மாதிரிகள் பல ஆதாரங்களை ஒருங்கிணைத்து சாத்தியமான முரண்பாடுகளை வெளிப்படுத்துகின்றன, இடர் மதிப்பீடுகளைக் கணக்கிடுகின்றன மற்றும் கள ஆதாரங்களை வரிசைப்படுத்துகின்றன. ஒவ்வொரு முடிவும் வெளிப்படையான ஆதாரங்களுடன் விளக்கப்படுகிறது.'
        },
        {
          num: '03',
          title: 'Human-in-the-Loop (மனித ஆளுமை)',
          subtitle: 'சட்டப்பூர்வ அதிகாரம் அரசு அதிகாரிகளிடமே நிலைக்கும்',
          desc: 'அரசு வருவாய் மற்றும் சொத்து சார்ந்த முடிவுகளில் மனிதப் பொறுப்புணர்வு அவசியம் என்று நாங்கள் நம்புகிறோம். GeoProperty அதிகாரிகளுக்கு நுண்ணறிவை வழங்கி அதிகாரமளிக்கும் அதே வேளையில், மனித முடிவெடுக்கும் அதிகாரத்தை மையமாக வைக்கிறது.'
        }
      ]
    },
    dataDisclaimer: {
      title: 'தரவு கிடைக்கும் தன்மை & ஒழுங்குமுறை நிர்வாக அறிவிப்பு',
      description: 'தரவு கிடைக்கும் தன்மை என்பது தரவு ஆதாரம், அதிகார எல்லை, கட்டமைக்கப்பட்ட GIS அடுக்குகள் மற்றும் அங்கீகரிக்கப்பட்ட ஒருங்கிணைப்புகளைப் பொறுத்தது. GeoProperty பல்வேறு நிலை தரவு சூழல்களிலும் செயல்பட வடிவமைக்கப்பட்டுள்ளது. அனைத்து நகராட்சி வரி மதிப்பீடுகளும் சட்டப்பூர்வ நடவடிக்கைகளும் பிரத்தியேகமாக அங்கீகரிக்கப்பட்ட வருவாய் அதிகாரிகளின் அதிகார எல்லைக்குள் மட்டுமே இருக்கும்.',
      badge: 'பல அடுக்கு தரவு ஏற்புத் திறன் தயார்'
    },
    pilotModal: {
      tag: 'நகராட்சி & நிறுவனங்களுக்கான இணைப்பு',
      title: 'GeoProperty பைலட் செயல்முறை கோரிக்கை',
      subtitle: 'உங்கள் நகரத்தின் மாதிரி வார்டு தரவுகளுடன் இடஞ்சார்ந்த சொத்து நுண்ணறிவை அனுபவியுங்கள்.',
      demoDisclaimer: '* குறிப்பு: இந்த கோரிக்கைப் படிவம் ஒரு மாதிரி செயல்முறை உருவகப்படுத்துதலாகும் (Prototype Simulation).',
      nameLabel: 'முழுப் பெயர் *',
      namePlaceholder: 'எ.கா., எஸ். விக்னேஷ்',
      emailLabel: 'அலுவலக / பணி மின்னஞ்சல் *',
      emailPlaceholder: 'vignesh@municipality.gov.in',
      phoneLabel: 'தொலைபேசி / அலைபேசி எண் *',
      phonePlaceholder: '+91 98400 00000',
      orgLabel: 'நகர்ப்புற உள்ளாட்சி அமைப்பு / நிறுவனம் *',
      orgPlaceholder: 'எ.கா., தாம்பரம் மாநகராட்சி',
      jurisdictionLabel: 'அதிகார எல்லை / பிராந்தியம்',
      jurisdictionOptions: {
        tnUlb: 'தமிழ்நாடு (நகர்ப்புற உள்ளாட்சி அமைப்பு)',
        gccZone: 'பெருநகர சென்னை மாநகராட்சி மண்டலம்',
        otherState: 'பிற மாநில நகராட்சி அமைப்பு',
        privateAppraisal: 'தனியார் சொத்து மதிப்பீட்டு நிறுவனம்'
      },
      parcelVolumeLabel: 'மதிப்பிடப்பட்ட சொத்துக்களின் எண்ணிக்கை',
      parcelVolumeOptions: {
        under10k: '10,000-க்கும் குறைவான சொத்துக்கள் (மாதிரி வார்டு)',
        from10kTo50k: '10,000 - 50,000 சொத்துக்கள்',
        from50kTo200k: '50,000 - 200,000 சொத்துக்கள்',
        above200k: '200,000+ சொத்துக்கள் (முழு நகர அளவிலான திட்டம்)'
      },
      notesLabel: 'குறிப்பிட்ட மதிப்பீட்டு இலக்குகள் / GIS அடுக்குகள் (விருப்பத்தேர்வு)',
      notesPlaceholder: 'குறிப்பிட்ட வார்டுகள், வணிகப் பகுதிகள் அல்லது TNGIS ஒருங்கிணைப்புத் தேவைகளைக் குறிப்பிடவும்...',
      privacyNote: 'மாதிரி செயல்முறை • நிறுவன தரவுப் பாதுகாப்புக்கு உட்பட்டது',
      submitBtn: 'பைலட் கோரிக்கையை சமர்ப்பிக்கவும்',
      submittingBtn: 'செயலாக்கப்படுகிறது...',
      successTitle: 'பைலட் செயல்முறை மாதிரி பெறப்பட்டது',
      successDesc: 'தங்கள் ஆர்வத்திற்கு நன்றி. நேரடிச் சூழலில், எங்கள் அரசுத் தொழில்நுட்ப தீர்வு நிபுணர் 1 வணிக நாளுக்குள் தங்களைத் தொடர்புகொள்வார்.',
      successJur: 'அதிகார எல்லை:',
      successVol: 'மதிப்பிடப்பட்ட அளவு:',
      successPlatform: 'தளம்: Unikorn360 GeoProperty Enterprise Edition (மாதிரி டெமோ)',
      returnBtn: 'வலைத்தளத்திற்குத் திரும்புக'
    },
    footer: {
      bannerTag: 'உங்கள் மதிப்பீட்டு செயல்பாடுகளை மேம்படுத்துங்கள்',
      bannerTitle: 'புத்திசாலித்தனமான சொத்து மதிப்பீட்டு பணிப்பாய்வை உருவாக்குங்கள்.',
      bannerSubtitle: 'இடஞ்சார்ந்த சமரசம் மற்றும் AI-உதவி முன்னுரிமை மூலம் முன்னணி நகராட்சி குழுக்களுடன் இணையுங்கள்.',
      requestPilotBtn: 'பைலட் திட்டம் கோரிக்கை',
      exploreDemoBtn: 'செயல்முறை மாதிரியை ஆராய்க',
      brandTagline: 'Where Property Data Meets Geospatial Intelligence. நவீன நகர்ப்புற உள்ளாட்சி அமைப்புகளுக்கான AI-சார்ந்த சொத்து மதிப்பீட்டு நுண்ணறிவுத் தளம்.',
      colPlatform: 'கட்டமைப்பு',
      colUseCases: 'பயன்பாடுகள்',
      colAccessSecurity: 'அணுகல் & பாதுகாப்பு',
      linkPlatform: 'கட்டமைப்பு மேலோட்டம்',
      linkMethodology: '5-படிநிலை முறைமை',
      linkCapabilities: 'GIS திறன்கள்',
      linkArchitecture: 'தொழில்நுட்பக் கட்டமைப்பு',
      linkInteractiveWorkspace: 'ஊடாடும் பணித்தளம்',
      linkUlb: 'நகர்ப்புற உள்ளாட்சி அமைப்புகள் (ULBs)',
      linkAssessment: 'சொத்து மதிப்பீட்டுக் குழுக்கள்',
      linkRevenue: 'வருவாய் & வரி அதிகாரிகள்',
      linkField: 'கள சரிபார்ப்புக் குழுக்கள்',
      linkGis: 'GIS & வரைபடப் பிரிவுகள்',
      linkSignIn: 'உள்நுழைக (Supabase / Google)',
      linkRequestPilot: 'பைலட் செயல்முறை கோரிக்கை',
      linkWhyUnikorn: 'ஏன் Unikorn360',
      linkSecurityNotice: 'நிறுவன RBAC & குறியாக்கம்',
      rightsReserved: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. Unikorn360 GeoProperty.',
      location: 'சென்னை, தமிழ்நாடு, இந்தியா',
      backToTop: 'மேலே'
    }
  }
};
