
import React, { useState, useCallback, useEffect } from 'react';
import { City, Snapshot, BusinessRecord, AlertConfig, BusinessNotification, BusinessStatus } from './types';
import { DataSimulator } from './services/dataSimulator';
import { GeminiIntelligence, GroundedResponse } from './services/gemini';
import { ApiService } from './services/api';
import Navigation from './components/Navigation';
import LocationHierarchy from './components/LocationHierarchy';
import DashboardOverview from './components/DashboardOverview';
import BusinessList from './components/BusinessList';
import TrendsChart from './components/TrendsChart';
import AlertCenter from './components/AlertCenter';
import LiveVoiceInterface from './components/LiveVoiceInterface';
import BusinessDetailsModal from './components/BusinessDetailsModal';
import AgentMonitor from './components/AgentMonitor';
import OpportunitiesBoard from './components/OpportunitiesBoard';
import { AIControlSidebar } from './components/AIControlSidebar';
import { UKImport } from './components/UKImport';
import { AllBusinessesView } from './components/AllBusinessesView';
import { EnrichedBusinessesView } from './components/EnrichedBusinessesView';

const App: React.FC = () => {
  console.log('🚀 App component mounting...');
  
  const [currentView, setCurrentView] = useState<'dashboard' | 'opportunities' | 'ukimport' | 'allbusinesses' | 'enriched'>('dashboard');
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [currentSnapshot, setCurrentSnapshot] = useState<Snapshot | null>(null);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [searchGroundedReport, setSearchGroundedReport] = useState<GroundedResponse | null>(null);
  const [mapsGroundedReport, setMapsGroundedReport] = useState<GroundedResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isGroundedLoading, setIsGroundedLoading] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessRecord | null>(null);
  const [isAIControlsOpen, setIsAIControlsOpen] = useState(false);

  // Alert State - now loaded from database
  const [alertConfigs, setAlertConfigs] = useState<AlertConfig[]>([]);
  const [notifications, setNotifications] = useState<BusinessNotification[]>([]);

  // Load alerts and notifications from database on mount
  useEffect(() => {
    const loadFromDatabase = async () => {
      try {
        const [alerts, notifs] = await Promise.all([
          ApiService.getAlertConfigs(),
          ApiService.getNotifications()
        ]);
        setAlertConfigs(alerts);
        setNotifications(notifs);
      } catch (error) {
        console.error('Failed to load alerts/notifications:', error);
        // Set empty arrays as fallback
        setAlertConfigs([]);
        setNotifications([]);
      }
    };
    loadFromDatabase();
  }, []);

  // Poll for updated business count every 15 seconds to keep database total fresh
  useEffect(() => {
    const fetchTotalCount = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/businesses/count');
        if (response.ok) {
          const data = await response.json();
          // Update currentSnapshot's businessCount if it exists
          if (currentSnapshot) {
            setCurrentSnapshot(prev => prev ? { ...prev, businessCount: data.total } : null);
          }
        }
      } catch (error) {
        console.error('Failed to fetch business count:', error);
      }
    };

    // Fetch immediately on mount
    fetchTotalCount();
    
    // Then poll every 15 seconds
    const interval = setInterval(fetchTotalCount, 15000);
    
    return () => clearInterval(interval);
  }, []); // Only run once on mount

  const handleCitySelect = async (city: City) => {
    setIsLoading(true);
    setSelectedCity(city);
    setSearchGroundedReport(null);
    setMapsGroundedReport(null);

    // 1. Simulate scan (generates data)
    const newSnap = await DataSimulator.scanCity(city);
    
    // 2. Check database for previous snapshot
    const previous = await ApiService.getLatestSnapshot(city.id);
    let finalSnap = newSnap;
    if (previous) {
      // Convert database format to app format
      const prevBusinesses = await ApiService.getSnapshotBusinesses(previous.id, 1, 1000);
      const prevSnap = {
        ...previous,
        businesses: prevBusinesses.businesses.map((b: any) => ({
          ...b,
          location: { lat: b.lat, lng: b.lng },
          osmData: b.osm_data,
          registryData: b.registry_data
        }))
      };
      finalSnap = DataSimulator.compareSnapshots(prevSnap, newSnap);
    }

    // 3. Save snapshot to database (not RAM!)
    await ApiService.saveSnapshot({
      ...finalSnap,
      cityName: city.name,
      country: city.country
    });

    // 4. Trigger Alerts Logic and save to database
    const newNotifications: BusinessNotification[] = [];
    alertConfigs.forEach(config => {
      finalSnap.businesses.forEach(business => {
        const matchesIndustry = business.category.toLowerCase() === config.industry.toLowerCase();
        const matchesNew = !config.onlyNew || business.status === BusinessStatus.NEW;
        const matchesConfidence = business.confidence >= config.minConfidence;

        if (matchesIndustry && matchesNew && matchesConfidence) {
          const notif = {
            id: `note_${Date.now()}_${business.id}`,
            businessId: business.id,
            businessName: business.name,
            alertId: config.id,
            timestamp: new Date().toISOString()
          };
          newNotifications.push(notif);
          ApiService.createNotification(notif); // Save to database
        }
      });
    });

    if (newNotifications.length > 0) {
      setNotifications(prev => [...newNotifications, ...prev].slice(0, 20));
    }

    // 5. Update State (minimal data in RAM)
    setCurrentSnapshot(finalSnap);
    const historyFromDb = await ApiService.getSnapshotHistory(city.id);
    setHistory(historyFromDb);
    setIsLoading(false);

    // 6. Generate Grounded Intelligence and save to database
    setIsGroundedLoading(true);
    const [searchRes, mapsRes] = await Promise.all([
      GeminiIntelligence.getSearchGroundedIntelligence(city, finalSnap),
      GeminiIntelligence.getMapsGroundedIntelligence(city, finalSnap)
    ]);
    
    // Save intelligence reports to database
    if (searchRes) {
      await ApiService.saveIntelligenceReport({
        snapshotId: finalSnap.id,
        reportType: 'search',
        content: searchRes.text,
        groundingChunks: searchRes.groundingChunks,
        searchEntryPoint: searchRes.searchEntryPoint
      });
    }
    if (mapsRes) {
      await ApiService.saveIntelligenceReport({
        snapshotId: finalSnap.id,
        reportType: 'maps',
        content: mapsRes.text,
        groundingChunks: mapsRes.groundingChunks,
        searchEntryPoint: mapsRes.searchEntryPoint
      });
    }
    
    setSearchGroundedReport(searchRes);
    setMapsGroundedReport(mapsRes);
    setIsGroundedLoading(false);
  };

  const addAlert = async (config: Omit<AlertConfig, 'id'>) => {
    const newAlert = { ...config, id: `alert_${Date.now()}` };
    await ApiService.createAlert(newAlert);
    setAlertConfigs(prev => [...prev, newAlert]);
  };

  const removeAlert = async (id: string) => {
    await ApiService.deleteAlert(id);
    setAlertConfigs(prev => prev.filter(a => a.id !== id));
  };

  const handleExport = () => {
    if (!currentSnapshot) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentSnapshot.businesses));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${selectedCity?.name}_business_data.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="min-h-screen pb-12 bg-slate-950 text-slate-100">
      <Navigation 
        notificationCount={notifications.length}
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      
      {/* AI Control Sidebar - Toggleable */}
      <AIControlSidebar 
        isOpen={isAIControlsOpen} 
        onToggle={setIsAIControlsOpen} 
        onNavigateToOpportunities={() => setCurrentView('opportunities')}
      />
      
      {currentView === 'opportunities' && (
        <OpportunitiesBoard />
      )}

      {currentView === 'ukimport' && (
        <UKImport />
      )}

      {currentView === 'allbusinesses' && (
        <AllBusinessesView onBusinessClick={setSelectedBusiness} />
      )}

      {currentView === 'enriched' && (
        <EnrichedBusinessesView onBusinessClick={setSelectedBusiness} />
      )}

      {currentView === 'dashboard' && (
      <main className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 transition-all duration-300 ${isAIControlsOpen ? 'ml-80' : 'ml-0'}`}>
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">Global Economic Intelligence</h1>
            <p className="text-slate-400 mt-2 max-w-2xl text-lg font-light">
              Real-time business lifecycle data merged from OpenStreetMap, global government registries, Google Search, and Google Maps.
            </p>
          </div>
          <div className="w-full md:w-64">
             <LiveVoiceInterface />
          </div>
        </header>

        <section className="space-y-6">
          {/* AI Agent Monitor */}
          <AgentMonitor />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <LocationHierarchy onCitySelect={handleCitySelect} isLoading={isLoading} />
            </div>
            <div className="lg:col-span-1">
              <AlertCenter 
                onBusinessClick={(businessId) => {
                  // Fetch and display business details
                  const fetchBusiness = async () => {
                    try {
                      const response = await fetch(`http://localhost:5000/api/businesses/${businessId}`);
                      if (response.ok) {
                        const business = await response.json();
                        setSelectedBusiness(business);
                      }
                    } catch (error) {
                      console.error('Failed to fetch business:', error);
                    }
                  };
                  fetchBusiness();
                }}
              />
            </div>
          </div>

          {currentSnapshot && selectedCity && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-6 gap-4">
                <div>
                  <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Market Snapshot</div>
                  <h2 className="text-2xl font-bold text-slate-100">{selectedCity.name}, {selectedCity.country}</h2>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={handleExport}
                    className="px-4 py-2 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export JSON
                  </button>
                  <button 
                    onClick={() => handleCitySelect(selectedCity)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-950/20 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Refresh Scan
                  </button>
                </div>
              </div>

              <DashboardOverview snapshot={currentSnapshot} />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Search Grounding Section */}
                <div className="bg-slate-900 rounded-xl shadow-xl border border-slate-800 p-6 flex flex-col">
                  <h3 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-sky-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                    </svg>
                    Market News (Search Grounding)
                  </h3>
                  <div className="flex-1 overflow-y-auto custom-scrollbar text-slate-400 text-sm leading-relaxed max-h-[300px]">
                    {isGroundedLoading ? (
                      <div className="space-y-3">
                        <div className="h-3 bg-slate-800 rounded animate-pulse w-3/4"></div>
                        <div className="h-3 bg-slate-800 rounded animate-pulse w-full"></div>
                        <div className="h-3 bg-slate-800 rounded animate-pulse w-5/6"></div>
                      </div>
                    ) : (
                      <>
                        <div className="whitespace-pre-wrap mb-4">{searchGroundedReport?.text}</div>
                        {searchGroundedReport?.links && searchGroundedReport.links.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-slate-800">
                            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Sources</h4>
                            <div className="flex flex-wrap gap-2">
                              {searchGroundedReport.links.map((link, idx) => (
                                <a key={idx} href={link.uri} target="_blank" rel="noopener noreferrer" className="text-[11px] bg-slate-800 text-sky-400 px-2 py-1 rounded hover:bg-slate-700 truncate max-w-[150px]">
                                  {link.title}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Maps Grounding Section */}
                <div className="bg-slate-900 rounded-xl shadow-xl border border-slate-800 p-6 flex flex-col">
                  <h3 className="font-semibold text-slate-100 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Cluster Analysis (Maps Grounding)
                  </h3>
                  <div className="flex-1 overflow-y-auto custom-scrollbar text-slate-400 text-sm leading-relaxed max-h-[300px]">
                    {isGroundedLoading ? (
                      <div className="space-y-3">
                        <div className="h-3 bg-slate-800 rounded animate-pulse w-3/4"></div>
                        <div className="h-3 bg-slate-800 rounded animate-pulse w-full"></div>
                        <div className="h-3 bg-slate-800 rounded animate-pulse w-5/6"></div>
                      </div>
                    ) : (
                      <>
                        <div className="whitespace-pre-wrap mb-4">{mapsGroundedReport?.text}</div>
                        {mapsGroundedReport?.links && mapsGroundedReport.links.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-slate-800">
                            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Location Sources</h4>
                            <div className="flex flex-wrap gap-2">
                              {mapsGroundedReport.links.map((link, idx) => (
                                <a key={idx} href={link.uri} target="_blank" rel="noopener noreferrer" className="text-[11px] bg-slate-800 text-rose-400 px-2 py-1 rounded hover:bg-slate-700 truncate max-w-[150px]">
                                  {link.title}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-1">
                  <TrendsChart snapshot={currentSnapshot} />
                </div>
                <div className="lg:col-span-2 h-[400px]">
                  <BusinessList 
                    businesses={currentSnapshot.businesses} 
                    onSelect={setSelectedBusiness}
                  />
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
      )}

      {selectedBusiness && (
        <BusinessDetailsModal 
          business={selectedBusiness}
          history={history}
          onClose={() => setSelectedBusiness(null)}
        />
      )}

      <footer className="mt-20 border-t border-slate-900 bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
          <div className="mb-4 md:mb-0">
            © 2024 Global Economic Intelligence. Grounded by Google Search & Maps.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-indigo-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Enterprise API</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
