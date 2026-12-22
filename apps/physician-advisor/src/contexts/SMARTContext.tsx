// SMART on FHIR Context Provider
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { SMART_CONFIG, EPIC_CONFIG } from '@/config/smart-config';

// Types for SMART on FHIR
interface FHIRPatient {
  id: string;
  name: Array<{
    family: string;
    given: string[];
  }>;
  birthDate: string;
  gender: string;
  identifier: Array<{
    system: string;
    value: string;
  }>;
}

interface FHIRPractitioner {
  id: string;
  name: Array<{
    family: string;
    given: string[];
    prefix?: string[];
  }>;
  identifier: Array<{
    system: string;
    value: string;
  }>;
}

interface SMARTContext {
  isReady: boolean;
  patient: FHIRPatient | null;
  practitioner: FHIRPractitioner | null;
  accessToken: string | null;
  fhirBaseUrl: string | null;
  error: string | null;
  isEpicEnvironment: boolean;

  // Methods
  launch: () => void;
  authorize: () => void;
  getPatientData: () => Promise<FHIRPatient | null>;
  getPractitionerData: () => Promise<FHIRPractitioner | null>;
}

const SMARTContext = createContext<SMARTContext | null>(null);

interface SMARTProviderProps {
  children: ReactNode;
}

export function SMARTProvider({ children }: SMARTProviderProps) {
  const [isReady, setIsReady] = useState(false);
  const [patient, setPatient] = useState<FHIRPatient | null>(null);
  const [practitioner, setPractitioner] = useState<FHIRPractitioner | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [fhirBaseUrl, setFhirBaseUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isEpicEnvironment, setIsEpicEnvironment] = useState(false);

  useEffect(() => {
    // Check if we're in an Epic environment
    const checkEpicEnvironment = () => {
      // Check for Epic-specific parameters or context
      const urlParams = new URLSearchParams(window.location.search);
      const hasEpicParams = urlParams.has('iss') || urlParams.has('launch');

      // Check for Epic-specific window objects
      const hasEpicContext = typeof window !== 'undefined' &&
        (window.location.href.includes('epic') ||
          window.location.href.includes('fhir'));

      setIsEpicEnvironment(hasEpicParams || hasEpicContext);

      // If not in Epic, initialize with mock data for demo
      if (!hasEpicParams && !hasEpicContext) {
        initializeMockData();
      }
    };

    checkEpicEnvironment();
  }, []);

  const initializeMockData = () => {
    // Mock data for demonstration when not in Epic environment
    const mockPatient: FHIRPatient = {
      id: 'demo-patient-001',
      name: [{
        family: 'Demo',
        given: ['Patient', 'Test']
      }],
      birthDate: '1980-01-01',
      gender: 'unknown',
      identifier: [{
        system: 'https://demo.epic.com/mrn',
        value: 'DEMO001'
      }]
    };

    const mockPractitioner: FHIRPractitioner = {
      id: 'manoj-gurung-md',
      name: [{
        family: 'Gurung',
        given: ['Manoj'],
        prefix: ['Dr.']
      }],
      identifier: [{
        system: 'https://kent-hospital.com/npi',
        value: '1234567890'
      }]
    };

    setPatient(mockPatient);
    setPractitioner(mockPractitioner);
    setAccessToken('demo-token-12345');
    setFhirBaseUrl('https://demo.epic.com/fhir');
    setIsReady(true);
  };

  const launch = () => {
    try {
      // SMART on FHIR launch sequence
      const launchUrl = `${EPIC_CONFIG.baseUrl}/oauth2/authorize?` +
        `response_type=code&` +
        `client_id=${SMART_CONFIG.clientId}&` +
        `redirect_uri=${encodeURIComponent(SMART_CONFIG.redirectUri)}&` +
        `scope=${encodeURIComponent(SMART_CONFIG.scope)}&` +
        `state=${Math.random().toString(36).substring(7)}`;

      window.location.href = launchUrl;
    } catch (err) {
      setError(`Launch failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };

  const authorize = () => {
    // Handle OAuth callback and token exchange
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');

    if (code) {
      // In a real implementation, exchange code for access token
      // For demo purposes, we'll simulate this
      setAccessToken('simulated-access-token');
      setIsReady(true);
    }
  };

  const getPatientData = async (): Promise<FHIRPatient | null> => {
    if (!accessToken || !fhirBaseUrl) return null;

    try {
      // In real implementation, make FHIR API call
      // For demo, return mock data
      return patient;
    } catch (err) {
      setError(`Failed to fetch patient data: ${err instanceof Error ? err.message : 'Unknown error'}`);
      return null;
    }
  };

  const getPractitionerData = async (): Promise<FHIRPractitioner | null> => {
    if (!accessToken || !fhirBaseUrl) return null;

    try {
      // In real implementation, make FHIR API call
      // For demo, return mock data
      return practitioner;
    } catch (err) {
      setError(`Failed to fetch practitioner data: ${err instanceof Error ? err.message : 'Unknown error'}`);
      return null;
    }
  };

  const contextValue: SMARTContext = {
    isReady,
    patient,
    practitioner,
    accessToken,
    fhirBaseUrl,
    error,
    isEpicEnvironment,
    launch,
    authorize,
    getPatientData,
    getPractitionerData
  };

  return (
    <SMARTContext.Provider value={contextValue}>
      {children}
    </SMARTContext.Provider>
  );
}

export function useSMART() {
  const context = useContext(SMARTContext);
  if (!context) {
    throw new Error('useSMART must be used within a SMARTProvider');
  }
  return context;
}

export default SMARTProvider;
