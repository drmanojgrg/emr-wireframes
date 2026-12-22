// Main page for Appeals CRM
// Place in src/app/appeals/page.tsx
import React from 'react';
import AppealsCRM from '../../components/appeals/AppealsCRM';
import AcsRiskLosEstimate from '../../components/appeals/AcsRiskLosEstimate';

const AppealsPage: React.FC = () => {
  return (
    <>
      <AcsRiskLosEstimate />
      <AppealsCRM />
    </>
  );
};

export default AppealsPage;
