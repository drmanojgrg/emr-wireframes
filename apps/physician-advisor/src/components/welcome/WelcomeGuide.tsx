import { CheckCircle, Users, FileText, BarChart3 } from 'lucide-react';

export function WelcomeGuide() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Welcome to Manoj Gurung, MD & Yayra Musabek, MD UR-PA System
        </h2>
        <p className="text-gray-700 mb-6">
          This system helps Physician Advisors manage utilization review tasks, appeals, and denials efficiently.
          Each physician has their own personalized dashboard with specialty-specific case loads.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Task Management</h3>
            </div>
            <p className="text-gray-600 text-sm">
              View and complete various types of reviews including level of care, continued stay,
              provider liability, appeals/denials, and P2P reviews.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center mb-4">
              <Users className="w-8 h-8 text-blue-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Multi-Physician Support</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Each physician has personalized task queues based on their specialty and workload patterns.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center mb-4">
              <FileText className="w-8 h-8 text-purple-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Comprehensive Reviews</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Handle secondary reviews, appeals & denials, and P2P communications all in one place.
            </p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center mb-4">
              <BarChart3 className="w-8 h-8 text-orange-600 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900">Performance Analytics</h3>
            </div>
            <p className="text-gray-600 text-sm">
              Generate reports to track completion rates, denial overturn rates, and P2P success metrics.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">Demo Information</h3>
        <p className="text-yellow-700 text-sm">
          This is a demonstration version of the Manoj Gurung, MD & Yayra Musabek, MD UR-PA System.
          All patient data and tasks shown are simulated for demonstration purposes only.
        </p>
      </div>
    </div>
  );
}
