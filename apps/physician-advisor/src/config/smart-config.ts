// SMART on FHIR Configuration for UR-PA System
// Epic App ID: ur-pa-system-v1

export const SMART_CONFIG = {
  // SMART on FHIR Configuration
  clientId: 'ur-pa-system-v1',
  scope: 'patient/Patient.read patient/Observation.read patient/Encounter.read patient/Condition.read user/Practitioner.read',
  redirectUri: typeof window !== 'undefined' ? `${window.location.origin}/smart/callback` : '',

  // Epic-specific configuration
  iss: 'https://fhir.epic.com/interconnect-fhir-oauth/',

  // Application metadata
  app: {
    name: 'UR-PA Clinical Decision Support',
    version: '1.0.0',
    description: 'Utilization Review and Physician Advisor platform for Epic EMR integration',
    vendor: 'Dr. Manoj Gurung & Dr. Yayra Musabek',
    type: 'provider-facing',
    capabilities: [
      'Patient data access',
      'Clinical decision support',
      'Utilization review workflows',
      'Appeals management',
      'Real-time Epic integration'
    ]
  },

  // Security and compliance
  security: {
    encryption: 'TLS 1.2+',
    authentication: 'OAuth 2.0 / OpenID Connect',
    authorization: 'SMART on FHIR v2.0',
    dataProtection: 'HIPAA compliant',
    auditLogging: 'Comprehensive access logs'
  }
};

// FHIR Resource types we'll be accessing
export const FHIR_RESOURCES = {
  PATIENT: 'Patient',
  ENCOUNTER: 'Encounter',
  OBSERVATION: 'Observation',
  CONDITION: 'Condition',
  PRACTITIONER: 'Practitioner',
  ORGANIZATION: 'Organization',
  COVERAGE: 'Coverage',
  CLAIM: 'Claim'
} as const;

// Epic-specific configuration
export const EPIC_CONFIG = {
  environment: 'production', // or 'sandbox'
  version: 'R4',
  baseUrl: 'https://fhir.epic.com/interconnect-fhir-oauth/',

  // Epic MyChart integration
  myChart: {
    enabled: true,
    features: ['patient-access', 'appointment-scheduling', 'message-center']
  },

  // Epic Haiku/Canto mobile integration
  mobile: {
    haiku: true,
    canto: true,
    hyperspace: true
  }
};

export default SMART_CONFIG;
