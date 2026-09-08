import React, { useState, useMemo } from 'react';
import { Property } from '../types';
import { useProperties } from '../context/PropertyContext';
import { PropertyMap } from '../components/map/PropertyMap';
import { 
  Building2, 
  Search, 
  Filter, 
  MapPin, 
  ShieldAlert, 
  CheckCircle2, 
  Plus, 
  Download, 
  Eye, 
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface PropertiesPageProps {
  initialSubTab?: 'ALL' | 'MAP' | 'HIGH_PRIORITY' | 'UNMATCHED' | 'VERIFICATION_QUEUE';
  onSelectProperty: (property: Property) => void;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({
  initialSubTab = 'ALL',
  onSelectProperty,
}) => {
  const { properties, selectedProperty, setSelectedProperty, selectedDistrictLgd } = useProperties();

  const [subTab, setSubTab] = useState<'ALL' | 'MAP' | 'HIGH_PRIORITY' | 'UNMATCHED' | 'VERIFICATION_QUEUE'>(initialSubTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [propertyTypeFilter, setPropertyTypeFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  // Filtered Properties
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // Sub-tab constraints
      if (subTab === 'HIGH_PRIORITY' && p.intelligence_score < 45) return false;
      if (subTab === 'UNMATCHED' && !p.anomalies.some(a => a.type === 'RECORD_MISMATCH')) return false;
      if (subTab === 'VERIFICATION_QUEUE' && (p.verification_status !== 'PENDING' && p.verification_status !== 'ASSIGNED')) return false;

      // Type filter
      if (propertyTypeFilter !== 'ALL' && p.property_type !== propertyTypeFilter) return false;

      // Status filter
      if (statusFilter !== 'ALL' && p.verification_status !== statusFilter) return false;

      // Search term
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchId = p.unikorn_property_id.toLowerCase().includes(query);
        const matchAsmt = p.assessment_number.toLowerCase().includes(query);
        const matchDoor = p.door_number.toLowerCase().includes(query);
        const matchSurvey = p.survey_number.toLowerCase().includes(query);
        const matchOwner = p.owner_name.toLowerCase().includes(query);
        const matchAddr = p.address.toLowerCase().includes(query);
        if (!matchId && !matchAsmt && !matchDoor && !matchSurvey && !matchOwner && !matchAddr) return false;
      }

      return true;
    });
  }, [properties, subTab, propertyTypeFilter, statusFilter, searchTerm]);

  const totalPages = Math.ceil(filteredProperties.length / pageSize) || 1;
  const paginatedProperties = filteredProperties.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in text-slate-800">
      
      {/* Header & Sub-Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Properties & Geospatial Registry
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Manage, query, and inspect synchronized municipal tax records and TNGIS spatial profiles.
          </p>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setSubTab('ALL')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              subTab === 'ALL' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({properties.length})
          </button>
          <button
            onClick={() => setSubTab('MAP')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              subTab === 'MAP' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Spatial Map
          </button>
          <button
            onClick={() => setSubTab('HIGH_PRIORITY')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              subTab === 'HIGH_PRIORITY' ? 'bg-red-50 text-red-700 border border-red-200 shadow-sm' : 'text-slate-600 hover:text-red-700'
            }`}
          >
            High Priority
          </button>
          <button
            onClick={() => setSubTab('UNMATCHED')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              subTab === 'UNMATCHED' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Unmatched
          </button>
          <button
            onClick={() => setSubTab('VERIFICATION_QUEUE')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              subTab === 'VERIFICATION_QUEUE' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Verification Queue
          </button>
        </div>
      </div>

      {/* MAP VIEW */}
      {subTab === 'MAP' ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
            <div>
              Click any property pin on the map to inspect its 12-section intelligence profile, or click any location to create a new property profile.
            </div>
            <div className="font-semibold text-teal-700">
              Showing {filteredProperties.length} Properties in Viewport
            </div>
          </div>

          <PropertyMap
            properties={filteredProperties}
            selectedProperty={selectedProperty}
            onSelectProperty={(p) => {
              setSelectedProperty(p);
              onSelectProperty(p);
            }}
            height="calc(100vh - 16rem)"
          />
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search Property ID, Assessment No, Door No, Survey No, Owner, Address..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full text-xs text-slate-800 focus:outline-none bg-transparent placeholder-slate-400"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={propertyTypeFilter}
                onChange={(e) => {
                  setPropertyTypeFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-teal-500"
              >
                <option value="ALL">All Property Types</option>
                <option value="RESIDENTIAL">Residential</option>
                <option value="COMMERCIAL">Commercial</option>
                <option value="INDUSTRIAL">Industrial</option>
                <option value="MIXED_USE">Mixed Use</option>
                <option value="INSTITUTIONAL">Institutional</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-teal-500"
              >
                <option value="ALL">All Verification Statuses</option>
                <option value="VERIFIED">Verified</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="ASSIGNED">Assigned</option>
                <option value="PENDING">Pending</option>
                <option value="REQUIRES_REVIEW">Requires Review</option>
              </select>
            </div>
          </div>

          {/* Properties Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-semibold tracking-wider border-b border-slate-200 text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Property ID</th>
                    <th className="py-3 px-4">Assessment / Survey</th>
                    <th className="py-3 px-4">Address & Ward</th>
                    <th className="py-3 px-4">Owner / Occupier</th>
                    <th className="py-3 px-4">Type / Area</th>
                    <th className="py-3 px-4">Priority Score</th>
                    <th className="py-3 px-4">Verification</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {paginatedProperties.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-slate-400 italic">
                        No properties found matching the selected filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedProperties.map((prop) => (
                      <tr key={prop.id} className="hover:bg-slate-50/80 transition">
                        <td className="py-3.5 px-4 font-mono font-bold text-teal-700">
                          {prop.unikorn_property_id}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900">{prop.assessment_number}</div>
                          <div className="text-[10px] text-slate-500 font-mono">Survey: {prop.survey_number}</div>
                        </td>
                        <td className="py-3.5 px-4 max-w-xs truncate">
                          <div className="font-medium text-slate-900 truncate">{prop.address}</div>
                          <div className="text-[10px] text-slate-500">{prop.village_name}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900">{prop.owner_name}</div>
                          <div className="text-[10px] text-slate-500">Door #{prop.door_number}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-slate-800">{prop.property_type}</div>
                          <div className="text-[10px] text-slate-500">{prop.built_up_area_sqft} sq.ft ({prop.floors} fl)</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`font-mono font-bold px-2 py-0.5 rounded text-xs ${
                            prop.intelligence_score >= 50
                              ? 'bg-red-50 text-red-700 border border-red-200'
                              : prop.intelligence_score >= 30
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          }`}>
                            {prop.intelligence_score}/100
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase font-bold ${
                            prop.verification_status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            prop.verification_status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                            'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}>
                            {prop.verification_status.replace(/_/g, ' ')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => {
                              setSelectedProperty(prop);
                              onSelectProperty(prop);
                            }}
                            className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-semibold text-xs transition cursor-pointer"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="bg-slate-50 px-4 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <div>
                Showing {(currentPage - 1) * pageSize + 1} to {Math.min(currentPage * pageSize, filteredProperties.length)} of {filteredProperties.length} Properties
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-1 rounded bg-white border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-semibold text-slate-800">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1 rounded bg-white border border-slate-200 text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
