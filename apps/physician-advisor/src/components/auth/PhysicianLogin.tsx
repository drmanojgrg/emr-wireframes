'use client';

import { useState } from 'react';
import { User, Stethoscope } from 'lucide-react';

interface PhysicianLoginProps {
  onSelectPhysician: (physicianId: string) => void;
}

export interface Physician {
  id: string;
  name: string;
  title: string;
  department: string;
  specialization: string;
}

export const KENT_PHYSICIANS: Physician[] = [
  {
    id: 'manoj-gurung',
    name: 'Manoj Gurung, MD',
    title: 'Physician Advisor',
    department: 'Internal Medicine',
    specialization: 'Hospitalist'
  },
  {
    id: 'yayra-musabek',
    name: 'Yayra Musabek, MD',
    title: 'Physician Advisor',
    department: 'Internal Medicine',
    specialization: 'Hospitalist'
  }
];

export function PhysicianLogin({ onSelectPhysician }: PhysicianLoginProps) {
  const [selectedId, setSelectedId] = useState<string>('manoj-gurung'); // Default to Manoj Gurung

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedId) {
      console.log('Logging in as:', selectedId); // Debug log
      onSelectPhysician(selectedId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Stethoscope className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Manoj Gurung, MD & Yayra Musabek, MD</h1>
          <p className="text-gray-600 mt-2">UR-PA System</p>
          <p className="text-sm text-gray-500 mt-1">Physician Advisor Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Physician Advisor
            </label>
            <div className="space-y-3">
              {KENT_PHYSICIANS.map((physician) => (
                <label
                  key={physician.id}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-blue-50 ${
                    selectedId === physician.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="physician"
                    value={physician.id}
                    checked={selectedId === physician.id}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="sr-only"
                  />
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                      <User className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{physician.name}</p>
                      <p className="text-sm text-gray-500">{physician.specialization}</p>
                    </div>
                  </div>
                  <div className="ml-auto">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      selectedId === physician.id
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedId === physician.id && (
                        <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                      )}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!selectedId}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Access Dashboard
          </button>
          
          {/* Quick access buttons for testing */}
          <div className="mt-4 space-y-2">
            <p className="text-sm text-gray-500 text-center">Quick Access (Demo)</p>
            <div className="grid grid-cols-2 gap-2">
              {KENT_PHYSICIANS.map((physician) => (
                <button
                  key={physician.id}
                  type="button"
                  onClick={() => onSelectPhysician(physician.id)}
                  className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded transition-colors"
                >
                  {physician.name.split(',')[0]}
                </button>
              ))}
            </div>
          </div>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Utilization Review & Physician Advisor System</p>
          <p className="mt-1">© 2025 Manoj Gurung, MD & Yayra Musabek, MD</p>
          <div className="mt-4">
            <a 
              href="/admin"
              className="text-blue-600 hover:text-blue-800 text-xs underline"
            >
              Admin Panel (Upload Firebase Data)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
