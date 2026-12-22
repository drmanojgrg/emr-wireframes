import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, Info, Search, Shield, AlertCircle } from 'lucide-react';
import { 
  checkMedicareInpatientOnly, 
  searchIPOProcedures, 
  getIPOCategoryStats,
  IPOCheckResult,
  IPOProcedure
} from '@/utils/medicareInpatientOnlyList';

interface MedicareIPOCheckerProps {
  procedureCodes: string[];
  onIPOAlert?: (result: IPOCheckResult) => void;
  showSearch?: boolean;
  className?: string;
}

export default function MedicareIPOChecker({ 
  procedureCodes, 
  onIPOAlert, 
  showSearch = true,
  className = ''
}: MedicareIPOCheckerProps) {
  const [ipoResult, setIPOResult] = useState<IPOCheckResult | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<IPOProcedure[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [stats] = useState(getIPOCategoryStats());

  useEffect(() => {
    if (procedureCodes.length > 0) {
      const result = checkMedicareInpatientOnly(procedureCodes);
      setIPOResult(result);
      onIPOAlert?.(result);
    }
  }, [procedureCodes, onIPOAlert]);

  useEffect(() => {
    if (searchTerm.length > 2) {
      const results = searchIPOProcedures(searchTerm);
      setSearchResults(results);
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  }, [searchTerm]);

  const getAlertIcon = (alertLevel: string) => {
    switch (alertLevel) {
      case 'critical': return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'warning': return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default: return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
  };

  const getAlertBgColor = (alertLevel: string) => {
    switch (alertLevel) {
      case 'critical': return 'bg-red-50 border-red-200';
      case 'warning': return 'bg-yellow-50 border-yellow-200';
      default: return 'bg-green-50 border-green-200';
    }
  };

  const getAlertTextColor = (alertLevel: string) => {
    switch (alertLevel) {
      case 'critical': return 'text-red-800';
      case 'warning': return 'text-yellow-800';
      default: return 'text-green-800';
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Shield className="h-6 w-6 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Medicare Inpatient Only List Checker</h3>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{stats.totalProcedures}</div>
          <div className="text-sm text-blue-800">Total IPO Procedures</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">{stats.categories}</div>
          <div className="text-sm text-purple-800">Procedure Categories</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            {procedureCodes.length}
          </div>
          <div className="text-sm text-green-800">Procedures to Check</div>
        </div>
      </div>

      {/* Procedure Code Input Display */}
      {procedureCodes.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Checking Procedures:</h4>
          <div className="flex flex-wrap gap-2">
            {procedureCodes.map((code, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-mono"
              >
                {code}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* IPO Check Results */}
      {ipoResult && (
        <div className={`p-4 rounded-lg border ${getAlertBgColor(ipoResult.alertLevel)}`}>
          <div className={`flex items-start space-x-3 ${getAlertTextColor(ipoResult.alertLevel)}`}>
            {getAlertIcon(ipoResult.alertLevel)}
            <div className="flex-1">
              <h4 className="font-semibold mb-2">
                {ipoResult.isInpatientOnly ? 'Medicare IPO Alert' : 'No IPO Restrictions'}
              </h4>
              
              {ipoResult.matchedProcedures.length > 0 && (
                <div className="mb-4">
                  <h5 className="font-medium mb-2">Matched Procedures:</h5>
                  <div className="space-y-2">
                    {ipoResult.matchedProcedures.map((proc, index) => (
                      <div key={index} className="bg-white p-3 rounded border">
                        <div className="font-mono text-sm font-semibold">{proc.code}</div>
                        <div className="text-sm">{proc.description}</div>
                        <div className="text-xs text-gray-600 mt-1">
                          <span className="font-medium">Category:</span> {proc.category}
                          {proc.notes && (
                            <span className="ml-3">
                              <span className="font-medium">Notes:</span> {proc.notes}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {ipoResult.recommendations.length > 0 && (
                <div>
                  <h5 className="font-medium mb-2">Recommendations:</h5>
                  <ul className="space-y-1">
                    {ipoResult.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm flex items-start">
                        <span className="mr-2">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search Interface */}
      {showSearch && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search IPO procedures by code, description, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {showSearchResults && (
            <div className="bg-white border border-gray-200 rounded-lg max-h-96 overflow-y-auto">
              <div className="p-3 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium text-gray-900">
                  Search Results ({searchResults.length})
                </h4>
              </div>
              <div className="divide-y divide-gray-200">
                {searchResults.map((proc, index) => (
                  <div key={index} className="p-3 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-mono text-sm font-semibold text-blue-600">
                          {proc.code}
                        </div>
                        <div className="text-sm text-gray-900 mt-1">
                          {proc.description}
                        </div>
                        <div className="text-xs text-gray-600 mt-1">
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            {proc.category}
                          </span>
                          {proc.notes && (
                            <span className="ml-2 text-gray-500">
                              {proc.notes}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Information Panel */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <div className="flex items-start space-x-3">
          <Info className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900 mb-2">Medicare Inpatient Only List</h4>
            <p className="text-sm text-blue-800">
              The Medicare Inpatient Only (IPO) list contains procedures that must be performed 
              in an inpatient setting. Observation status is not permitted for these procedures 
              and may result in claim denials.
            </p>
            <div className="mt-2 text-xs text-blue-700">
              <strong>Last Updated:</strong> January 2024 (CMS-1797-F)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
