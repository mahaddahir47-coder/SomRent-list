import React, { useState, useEffect } from 'react';
import { 
  Database, RefreshCw, Layers, Mail, Phone, Calendar, Clock, 
  MapPin, Check, Code, ExternalLink, Workflow, Terminal, Sparkles
} from 'lucide-react';
import { Inquiry, Application } from '../types';

interface LeadsHubViewProps {
  lang: 'en' | 'so';
  t: any;
  onResetDB: () => Promise<void>;
  inquiries: any[];
  applications: any[];
  refreshData: () => Promise<void>;
}

export function LeadsHubView({
  lang,
  t,
  onResetDB,
  inquiries,
  applications,
  refreshData
}: LeadsHubViewProps) {
  const [activeTab, setActiveTab] = useState<'inquiries' | 'applications' | 'docs'>('inquiries');
  const [isResetting, setIsResetting] = useState(false);

  const handleReset = async () => {
    if (window.confirm(lang === 'en' ? 'Reset database to original seeded state?' : 'Ma rabtaa in xogta aad ku celiso qaabkii hore ee seed-ka?')) {
      setIsResetting(true);
      await onResetDB();
      setIsResetting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-4 px-2">
      <div className="bg-gradient-to-r from-slate-900 to-sky-950 text-white rounded-3xl p-6 shadow-md border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-amber-500 font-mono text-[10px] uppercase tracking-wider font-bold">
              <Database className="w-3.5 h-3.5" />
              <span>Full-Stack Interactive Sandbox</span>
            </div>
            <h1 className="text-2xl font-sans font-extrabold tracking-tight">
              {t.leadsHubTitle}
            </h1>
            <p className="text-xs text-slate-300">
              {t.leadsHubSub}
            </p>
          </div>
          <div>
            <button
              onClick={handleReset}
              disabled={isResetting}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-sans font-bold flex items-center justify-center gap-2 transition-transform cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isResetting ? 'animate-spin' : ''}`} />
              <span>{t.resetDbBtn}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 bg-slate-800/50 p-1.5 rounded-xl text-center">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`py-2 text-xs font-sans font-bold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'inquiries' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.leadsInqTab} ({inquiries.length})
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`py-2 text-xs font-sans font-bold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'applications' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.leadsAppTab} ({applications.length})
          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className={`py-2 text-xs font-sans font-bold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'docs' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'
            }`}
          >
            {lang === 'en' ? 'API Admin Specs' : 'Is-ku xidhka API'}
          </button>
        </div>
      </div>

      {activeTab === 'inquiries' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-sans font-bold text-slate-900 dark:text-white text-sm">
              {lang === 'en' ? 'Active Lead Inquiries' : 'Diiwaanka Farriimaha Cusub'}
            </h3>
            <button 
              onClick={refreshData}
              className="p-1 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-[10px] text-slate-500 font-mono flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3 hover:rotate-45 transition-transform" />
              <span>Refresh APIs</span>
            </button>
          </div>

          {inquiries.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 border rounded-2xl p-8 text-center text-slate-500">
              <Clock className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs">{t.noInqYet}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {inquiries.map((inq: any) => (
                <div 
                  key={inq.id} 
                  className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-4 shadow-xs relative flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans font-extrabold text-xs text-slate-900 dark:text-white">
                        {inq.name}
                      </span>
                      <span className="text-[10px] font-mono bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded">
                        {inq.id}
                      </span>
                    </div>

                    <div className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl space-y-1">
                      <div className="text-[10px] font-sans text-slate-400 capitalize">Linked Listing:</div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                        {lang === 'en' ? inq.listingSummary?.title_en : inq.listingSummary?.title_so}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        Price: <span className="text-amber-500 font-bold">${inq.listingSummary?.price}/month</span> ({inq.listingSummary?.city})
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-350 italic leading-relaxed">
                      "{inq.message}"
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-50 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[10px] text-slate-400 font-mono">
                    <div className="flex flex-col gap-1">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{inq.phone}</span>
                      </span>
                      {inq.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3 text-slate-400" />
                          <span>{inq.email}</span>
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span>Inquired: {new Date(inq.createdAt).toLocaleDateString()}</span>
                      <span className="text-emerald-500 flex items-center gap-0.5">
                        <Check className="w-3 h-3" /> Ready
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'applications' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-sans font-bold text-slate-900 dark:text-white text-sm">
              {lang === 'en' ? 'Active Underwriting Applications' : 'Diiwaanka Codsiyada Kirada'}
            </h3>
            <button 
              onClick={refreshData}
              className="p-1 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-[10px] text-slate-500 font-mono flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3 hover:rotate-45 transition-transform" />
              <span>Refresh APIs</span>
            </button>
          </div>

          {applications.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 border rounded-2xl p-8 text-center text-slate-500">
              <Clock className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs">{t.noAppYet}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {applications.map((app: any) => (
                <div 
                  key={app.id} 
                  className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-4 shadow-xs"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-sans font-extrabold text-sm text-slate-905 text-slate-900 dark:text-white">
                          {app.name}
                        </span>
                        <span className="text-[9px] font-mono bg-purple-50 dark:bg-slate-700 text-purple-600 dark:text-purple-300 px-1.5 py-0.5 rounded">
                          {app.id}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs py-1">
                        <div className="p-1.5 px-2.5 bg-slate-50 dark:bg-slate-900 rounded-lg">
                          <span className="block text-[9px] text-slate-400 capitalize">Occupation:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{app.occupation}</span>
                        </div>
                        <div className="p-1.5 px-2.5 bg-slate-50 dark:bg-slate-900 rounded-lg">
                          <span className="block text-[9px] text-slate-400 capitalize">Income Bracket:</span>
                          <span className="font-semibold text-amber-600 dark:text-amber-400 font-mono">{app.incomeRange}</span>
                        </div>
                        <div className="p-1.5 px-2.5 bg-slate-50 dark:bg-slate-900 rounded-lg">
                          <span className="block text-[9px] text-slate-400 capitalize">Household Size:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{app.householdSize} occupants</span>
                        </div>
                        <div className="p-1.5 px-2.5 bg-slate-50 dark:bg-slate-900 rounded-lg">
                          <span className="block text-[9px] text-slate-400 capitalize">Lease Start:</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{app.preferredMoveInDate}</span>
                        </div>
                      </div>

                      {app.notes && (
                        <p className="text-xs text-slate-600 dark:text-slate-350 bg-slate-50/50 dark:bg-slate-900/30 p-2.5 rounded-xl border border-slate-50 dark:border-slate-750">
                          {app.notes}
                        </p>
                      )}

                      {app.documentUrl && (
                        <div className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 rounded-lg px-2 py-1 text-[10px] text-emerald-700 dark:text-emerald-400 font-mono font-bold">
                          <Check className="w-3 h-3" />
                          <span>Lease proof document verified ({app.documentUrl.split('_').pop()})</span>
                        </div>
                      )}
                    </div>

                    <div className="md:text-right border-t md:border-t-0 border-slate-50 dark:border-slate-700/60 pt-4 md:pt-0 space-y-2">
                      <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl space-y-0.5 text-left md:text-right text-[10px]">
                        <span className="block text-[9px] text-slate-400">Selected Listing:</span>
                        <div className="font-sans font-bold text-slate-800 dark:text-slate-200 line-clamp-1 max-w-xs">
                          {lang === 'en' ? app.listingSummary?.title_en : app.listingSummary?.title_so}
                        </div>
                        <span className="text-amber-500 font-bold">${app.listingSummary?.price}/mo</span>
                      </div>

                      <div className="text-[10px] text-slate-400 font-mono">
                        <div>Phone: {app.phone}</div>
                        {app.email && <div>Email: {app.email}</div>}
                        <div className="mt-1">Date: {new Date(app.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'docs' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-1.5 text-xs text-amber-500 font-mono font-bold uppercase tracking-wider">
              <Workflow className="w-4 h-4" />
              <span>SomRent Admin API Tunnel Specifications</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-sans font-heading font-extrabold text-slate-900 dark:text-white text-base">
                {t.futureIntegrationNote}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                SomRent List is designed to act as an edge public portal, while **SomRent Admin** serves as the private supervisor source of truth. Below is the relational mapping and unified schema architecture configured inside our Express endpoint controllers ready for automated remote database sync.
              </p>
            </div>

            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-slate-300 font-mono text-[11px] leading-relaxed">
              <div className="text-amber-400 font-bold border-b border-slate-800 pb-1 flex items-center gap-1">
                <Code className="w-3.5 h-3.5" /> Physical Database Relational Model
              </div>
              <div className="space-y-2 text-sky-300">
                <div>
                  <span className="text-purple-400">TABLE</span> cities ( id PK, name_en, name_so )
                </div>
                <div>
                  <span className="text-purple-400">TABLE</span> districts ( id PK, cityId FK, name_en, name_so )
                </div>
                <div>
                  <span className="text-purple-400">TABLE</span> properties ( id PK, title_en, title_so, propertyType, cityId FK, districtId FK, address_en, address_so, totalUnits )
                </div>
                <div>
                  <span className="text-purple-400">TABLE</span> units ( id PK, propertyId FK, unitNumber, sizeSqM, bedrooms, bathrooms, furnished )
                </div>
                <div>
                  <span className="text-purple-400">TABLE</span> listings ( id PK, propertyId FK, unitId FK NULL, title_en, title_so, description_en, description_so, pricePerMonth, depositAmount, status, isFeatured, propertyType, cityId FK, districtId FK, bedrooms, bathrooms, furnished, availableFrom, createdAt )
                </div>
                <div>
                  <span className="text-purple-400">TABLE</span> inquiries ( id PK, listingId FK, name, phone, email, preferredMoveInDate, message, createdAt )
                </div>
                <div>
                  <span className="text-purple-400">TABLE</span> applications ( id PK, listingId FK, name, phone, email, occupation, incomeRange, householdSize, preferredMoveInDate, notes, documentUrl, createdAt )
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-sans font-bold text-xs text-slate-800 dark:text-white flex items-center gap-1">
                <Terminal className="w-4 h-4 text-slate-400" /> API Synchronisation Pathways
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Connect your SomRent Admin platform directly by issuing HTTP webhooks triggering the standard REST protocols implemented in our controller layers:
              </p>

              <div className="border border-slate-100 dark:border-slate-700/60 rounded-xl overflow-hidden font-mono text-xs">
                <div className="grid grid-cols-3 bg-slate-50 dark:bg-slate-900 p-2.5 font-bold text-slate-850 dark:text-slate-200 border-b border-slate-100 dark:border-slate-700">
                  <div>API Action</div>
                  <div>HTTP Verb / Endpoint</div>
                  <div>Sync Payload</div>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-700/40">
                  <div className="grid grid-cols-3 p-2.5 text-[11px] text-slate-600 dark:text-slate-400">
                    <div className="font-bold text-blue-600">Fetch Listings</div>
                    <div>GET /api/listings</div>
                    <div>Filters, status query parameters</div>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 text-[11px] text-slate-600 dark:text-slate-400">
                    <div className="font-bold text-purple-600">Register Inquiry</div>
                    <div>POST /api/inquiries</div>
                    <div>name, phone, message, listingId</div>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 text-[11px] text-slate-600 dark:text-slate-400">
                    <div className="font-bold text-purple-600">Submit Application</div>
                    <div>POST /api/applications</div>
                    <div>name, phone, incomeRange, occupation</div>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 text-[11px] text-slate-600 dark:text-slate-400">
                    <div className="font-bold text-emerald-600">Central Pull Leads</div>
                    <div>GET /api/inquiries</div>
                    <div>Administrative sync pipeline</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex gap-3">
              <Sparkles className="w-5 h-5 text-amber-500 shrink-0" />
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed font-sans">
                <strong>Deployment tip for SomRent Developers:</strong> Set the matching <code className="font-mono bg-amber-500/20 px-1 rounded">APP_URL</code> inside your environmental configuration console. SomRent Admin will then dynamically ping these endpoints on every active lease update.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
