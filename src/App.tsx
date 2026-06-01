import React, { useState, useEffect } from 'react';
import { 
  Home, Search, Heart, Info, Phone, ShieldCheck, Languages, 
  Sun, Moon, Database, Menu, X, Building2, LayoutDashboard, Settings, RefreshCw
} from 'lucide-react';

import { translations } from './locale';
import { Listing, City, District, Amenity, SearchFilters, SortOption } from './types';

// Import Modular Views
import { HomeView } from './components/HomeView';
import { DiscoverView } from './components/DiscoverView';
import { ListingDetailView } from './components/ListingDetailView';
import { ApplicationView } from './components/ApplicationView';
import { SavedView } from './components/SavedView';
import { LeadsHubView } from './components/LeadsHubView';
import { AboutView, ContactView, LandlordView } from './components/MarketingViews';

export default function App() {
  // Locale systems
  const [lang, setLang] = useState<'en' | 'so'>('en');
  const t = translations[lang];

  // Colors & Themes
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Navigation state management
  // 'home' | 'discover' | 'saved' | 'leads' | 'about' | 'contact' | 'landlord' | 'listing-details' | 'apply'
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Database elements loaded from Express backend APIs
  const [listings, setListings] = useState<Listing[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [allAmenities, setAllAmenities] = useState<Amenity[]>([]);

  // Local user bookmarks/saves
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('somrent_saved');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Leads state loaded dynamically for Leads Sandbox Tab
  const [leadsInquiries, setLeadsInquiries] = useState<any[]>([]);
  const [leadsApplications, setLeadsApplications] = useState<any[]>([]);

  // Search filter and Sorting states
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    cityId: 'all',
    districtId: 'all',
    propertyType: 'all',
    minPrice: '',
    maxPrice: '',
    bedrooms: 'any',
    furnished: 'any',
    searchQuery: ''
  });
  const [sort, setSort] = useState<SortOption>('newest');

  const [isLoading, setIsLoading] = useState(false);

  // Sync bookmarks to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('somrent_saved', JSON.stringify(savedIds));
    } catch (err) {
      console.error('Failed to write bookmarks to storage:', err);
    }
  }, [savedIds]);

  // Apply visual theme to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Load initial static meta-data (Cities, Districts, Amenities)
  useEffect(() => {
    const loadMeta = async () => {
      try {
        const [citiesRes, districtsRes, amenitiesRes] = await Promise.all([
          fetch('/api/cities').then((r) => r.json()),
          fetch('/api/districts').then((r) => r.json()),
          fetch('/api/amenities').then((r) => r.json())
        ]);
        setCities(citiesRes);
        setDistricts(districtsRes);
        setAllAmenities(amenitiesRes);
      } catch (err) {
        console.error('Failed to load static lookup data:', err);
      }
    };
    loadMeta();
  }, []);

  // Sync Listings based on filters and sorting
  useEffect(() => {
    const fetchListings = async () => {
      setIsLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (searchFilters.cityId !== 'all') queryParams.append('cityId', searchFilters.cityId);
        if (searchFilters.districtId !== 'all') queryParams.append('districtId', searchFilters.districtId);
        if (searchFilters.propertyType !== 'all') queryParams.append('propertyType', searchFilters.propertyType);
        if (searchFilters.minPrice) queryParams.append('minPrice', searchFilters.minPrice);
        if (searchFilters.maxPrice) queryParams.append('maxPrice', searchFilters.maxPrice);
        if (searchFilters.bedrooms !== 'any') queryParams.append('bedrooms', searchFilters.bedrooms);
        if (searchFilters.furnished !== 'any') queryParams.append('furnished', searchFilters.furnished);
        if (searchFilters.searchQuery) queryParams.append('searchQuery', searchFilters.searchQuery);
        queryParams.append('sort', sort);

        const listingsRes = await fetch(`/api/listings?${queryParams.toString()}`).then((r) => r.json());
        setListings(listingsRes);
      } catch (err) {
        console.error('Error fetching listings:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchListings();
  }, [searchFilters, sort]);

  // Sync sandbox Lead arrays
  const fetchSandboxLeads = async () => {
    try {
      const [inqRes, appRes] = await Promise.all([
        fetch('/api/inquiries').then((r) => r.json()),
        fetch('/api/applications').then((r) => r.json())
      ]);
      setLeadsInquiries(inqRes);
      setLeadsApplications(appRes);
    } catch (err) {
      console.error('Failed to load inquiries or applications sandbox:', err);
    }
  };

  useEffect(() => {
    if (activeTab === 'leads') {
      fetchSandboxLeads();
    }
  }, [activeTab]);

  const handleResetSandboxDB = async () => {
    try {
      const resp = await fetch('/api/reset-db', { method: 'POST' }).then((r) => r.json());
      if (resp && resp.db) {
        // Reload listing count and leads
        setListings(resp.db.listings.filter((l: Listing) => l.status === 'available'));
        setLeadsInquiries(resp.db.inquiries);
        setLeadsApplications(resp.db.applications);
        alert(lang === 'en' ? 'Database reset successfully!' : 'Xogta waxaa lagu celiyay sidii hore guul leh!');
      }
    } catch (err) {
      console.error('Resetting database failed:', err);
    }
  };

  const handleToggleBookmark = (id: string) => {
    setSavedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });

    // Simple toast feedback
    const isNowSaved = !savedIds.includes(id);
    const text = isNowSaved ? t.savingTip : t.unsavingTip;
    // Show browser visual indicator briefly
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-20 left-1/2 -translate-x-1/2 px-4 py-2 bg-slate-900 border border-slate-700 text-white font-sans text-xs font-bold rounded-xl shadow-lg z-50 pointer-events-none animate-bounce';
    toast.innerText = text;
    document.body.appendChild(toast);
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 1800);
  };

  // Home search bar triggers
  const handleHomeSearchTrigger = (searchObj: { searchQuery: string; cityId: string }) => {
    setSearchFilters({
      ...searchFilters,
      searchQuery: searchObj.searchQuery,
      cityId: searchObj.cityId,
      districtId: 'all' // Reset district to load new city correctly
    });
    setSelectedListing(null);
    setActiveTab('discover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Home Category button triggers
  const handleHomeCategoryTrigger = (propertyType: string) => {
    setSearchFilters({
      ...searchFilters,
      propertyType: propertyType,
      cityId: 'all',
      districtId: 'all'
    });
    setSelectedListing(null);
    setActiveTab('discover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Inquiry POST action handler
  const handleInquiryPost = async (payload: any) => {
    const raw = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await raw.json();
  };

  // Application POST action handler
  const handleApplicationPost = async (payload: any) => {
    const raw = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await raw.json();
  };

  // View Routing rendering mapping
  const renderTabContent = () => {
    if (activeTab === 'listing-details' && selectedListing) {
      return (
        <ListingDetailView
          listing={selectedListing}
          cities={cities}
          districts={districts}
          allAmenities={allAmenities}
          lang={lang}
          t={t}
          isBookmarked={savedIds.includes(selectedListing.id)}
          onBack={() => {
            setSelectedListing(null);
            setActiveTab('discover');
          }}
          onToggleSave={handleToggleBookmark}
          onApply={() => {
            setActiveTab('apply');
          }}
          onSubmitInquiry={handleInquiryPost}
        />
      );
    }

    if (activeTab === 'apply' && selectedListing) {
      return (
        <ApplicationView
          listing={selectedListing}
          lang={lang}
          t={t}
          onBack={() => {
            setActiveTab('listing-details');
          }}
          onSubmit={handleApplicationPost}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeView
            listings={listings}
            cities={cities}
            districts={districts}
            lang={lang}
            t={t}
            onSearch={handleHomeSearchTrigger}
            onSelectCategory={handleHomeCategoryTrigger}
            onSelectListing={(listing) => {
              setSelectedListing(listing);
              setActiveTab('listing-details');
              window.scrollTo(0, 0);
            }}
            savedIds={savedIds}
            onToggleSave={handleToggleBookmark}
          />
        );

      case 'discover':
        return (
          <DiscoverView
            listings={listings}
            cities={cities}
            districts={districts}
            lang={lang}
            t={t}
            filters={searchFilters}
            onFiltersChange={setSearchFilters}
            sort={sort}
            onSortChange={setSort}
            onSelectListing={(listing) => {
              setSelectedListing(listing);
              setActiveTab('listing-details');
              window.scrollTo(0, 0);
            }}
            savedIds={savedIds}
            onToggleSave={handleToggleBookmark}
          />
        );

      case 'saved':
        return (
          <SavedView
            listings={listings}
            savedIds={savedIds}
            cities={cities}
            districts={districts}
            lang={lang}
            onSelectListing={(listing) => {
              setSelectedListing(listing);
              setActiveTab('listing-details');
              window.scrollTo(0, 0);
            }}
            onToggleSave={handleToggleBookmark}
          />
        );

      case 'leads':
        return (
          <LeadsHubView
            lang={lang}
            t={t}
            onResetDB={handleResetSandboxDB}
            inquiries={leadsInquiries}
            applications={leadsApplications}
            refreshData={fetchSandboxLeads}
          />
        );

      case 'about':
        return <AboutView lang={lang} t={t} />;

      case 'contact':
        return <ContactView lang={lang} t={t} />;

      case 'landlord':
        return <LandlordView lang={lang} t={t} />;

      default:
        return (
          <div className="text-center py-12">
            <h2>View not found</h2>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-stone-50/50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      {/* Upper Navigation Header */}
      <header className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 z-40 transition-colors">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          
          {/* Brand Logo Title */}
          <button 
            onClick={() => {
              setSelectedListing(null);
              setActiveTab('home');
            }}
            className="flex items-center gap-1.5 focus:outline-none cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-amber-500 flex items-center justify-center font-sans font-black text-slate-950 shadow shadow-amber-500/20">
              S
            </div>
            <div className="text-left leading-none">
              <span className="block text-sm font-sans font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t.appName}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">SOMALIA</span>
            </div>
          </button>

          {/* Desktop Top Menu Items */}
          <nav className="hidden md:flex items-center gap-5 text-xs font-sans font-bold text-slate-600 dark:text-slate-300">
            <button
              onClick={() => { setSelectedListing(null); setActiveTab('home'); }}
              className={`hover:text-amber-500 cursor-pointer ${activeTab === 'home' ? 'text-amber-500' : ''}`}
            >
              hoyga
            </button>
            <button
              onClick={() => { setSelectedListing(null); setActiveTab('discover'); }}
              className={`hover:text-amber-500 cursor-pointer ${activeTab === 'discover' ? 'text-amber-500' : ''}`}
            >
              guryaha
            </button>
            <button
              onClick={() => { setSelectedListing(null); setActiveTab('saved'); }}
              className={`hover:text-amber-500 cursor-pointer ${activeTab === 'saved' ? 'text-amber-500' : ''}`}
            >
              saved ({savedIds.length})
            </button>
            <button
              onClick={() => { setSelectedListing(null); setActiveTab('leads'); }}
              className={`flex items-center gap-1 hover:text-amber-500 cursor-pointer ${activeTab === 'leads' ? 'text-amber-500' : ''}`}
            >
              <Database className="w-3.5 h-3.5 text-amber-505" />
              <span>leads hub</span>
            </button>
            <button
              onClick={() => { setSelectedListing(null); setActiveTab('landlord'); }}
              className={`hover:text-amber-500 cursor-pointer ${activeTab === 'landlord' ? 'text-amber-500' : ''}`}
            >
              {lang === 'en' ? 'landlords' : 'geli guri'}
            </button>
          </nav>

          {/* Languages, Themes, Menu Controllers */}
          <div className="flex items-center gap-2">
            
            {/* Language Selector */}
            <button
              onClick={() => setLang((prev) => (prev === 'en' ? 'so' : 'en'))}
              title="Toggle language / Bedel luuqada"
              className="px-2 py-1 border border-slate-105 dark:border-slate-700 bg-white dark:bg-slate-800 text-[10px] rounded-lg font-mono font-bold flex items-center gap-1 cursor-pointer"
            >
              <Languages className="w-3 h-3 text-amber-500" />
              <span>{lang === 'en' ? 'English' : 'Soomaali'}</span>
            </button>

            {/* Theme switcher */}
            <button
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              title="Toggle theme"
              className="w-7 h-7 border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center cursor-pointer"
            >
              {theme === 'light' ? (
                <Moon className="w-3.5 h-3.5 text-slate-600" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              )}
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-7 h-7 border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-505 dark:text-slate-205 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sliding Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-y-0 right-0 w-64 bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 z-50 p-6 flex flex-col justify-between shadow-2xl animate-slideLeft">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-800 pb-3">
              <span className="font-heading font-extrabold text-sm text-slate-905 dark:text-white">
                Menu Directory
              </span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-4 text-xs font-sans font-bold text-slate-650 dark:text-slate-300">
              <button
                onClick={() => { setSelectedListing(null); setActiveTab('home'); setMobileMenuOpen(false); }}
                className={`text-left hover:text-amber-500 py-1 cursor-pointer ${activeTab === 'home' ? 'text-amber-500' : ''}`}
              >
                Hoyga (Home)
              </button>
              <button
                onClick={() => { setSelectedListing(null); setActiveTab('discover'); setMobileMenuOpen(false); }}
                className={`text-left hover:text-amber-500 py-1 cursor-pointer ${activeTab === 'discover' ? 'text-amber-500' : ''}`}
              >
                Baadh Guryaha (Search Guryaha)
              </button>
              <button
                onClick={() => { setSelectedListing(null); setActiveTab('saved'); setMobileMenuOpen(false); }}
                className={`text-left hover:text-amber-500 py-1 cursor-pointer ${activeTab === 'saved' ? 'text-amber-500' : ''}`}
              >
                Kaydka (Saved Bookmarks)
              </button>
              <button
                onClick={() => { setSelectedListing(null); setActiveTab('leads'); setMobileMenuOpen(false); }}
                className={`text-left hover:text-amber-500 py-1 cursor-pointer flex items-center gap-1 ${activeTab === 'leads' ? 'text-amber-500' : ''}`}
              >
                <Database className="w-4 h-4 text-amber-505" />
                <span>Leads Hub Sandbox</span>
              </button>
              <button
                onClick={() => { setSelectedListing(null); setActiveTab('landlord'); setMobileMenuOpen(false); }}
                className={`text-left hover:text-amber-500 py-1 cursor-pointer ${activeTab === 'landlord' ? 'text-amber-500' : ''}`}
              >
                Landlord Partnership / Geli Guri
              </button>
              <div className="border-t border-slate-50 dark:border-slate-800 pt-3 flex flex-col gap-3">
                <button
                  onClick={() => { setSelectedListing(null); setActiveTab('about'); setMobileMenuOpen(false); }}
                  className={`text-left hover:text-amber-500 text-slate-400 cursor-pointer ${activeTab === 'about' ? 'text-amber-500' : ''}`}
                >
                  {t.aboutLabel}
                </button>
                <button
                  onClick={() => { setSelectedListing(null); setActiveTab('contact'); setMobileMenuOpen(false); }}
                  className={`text-left hover:text-amber-500 text-slate-400 cursor-pointer ${activeTab === 'contact' ? 'text-amber-500' : ''}`}
                >
                  {t.contactLabel}
                </button>
              </div>
            </nav>
          </div>

          <div className="text-[10px] text-slate-400 font-mono border-t border-slate-50 dark:border-slate-800 pt-3">
            <div>SomRent List v1.0.0</div>
            <div>Secure Somali Rental App</div>
          </div>
        </div>
      )}

      {/* Primary Page Canvas (Center Container) */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-4 sm:py-6">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 space-y-2">
            <RefreshCw className="w-8 h-8 text-amber-500 animate-spin" />
            <span className="text-xs font-mono">Loading dynamic databases...</span>
          </div>
        ) : (
          renderTabContent()
        )}
      </main>

      {/* Sticky Bottom Native Menu Tab Bar for Mobile screens */}
      <footer className="md:hidden sticky bottom-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800/80 p-2 py-3 z-30 transition-colors select-none">
        <div className="max-w-md mx-auto grid grid-cols-5 text-center text-[10px] font-sans font-bold text-slate-400">
          
          <button
            onClick={() => { setSelectedListing(null); setActiveTab('home'); }}
            className={`space-y-1 cursor-pointer flex flex-col items-center justify-center ${activeTab === 'home' ? 'text-amber-500 dark:text-amber-400' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Home className="w-4 h-4" />
            <span className="block">{lang === 'en' ? 'Home' : 'Hoyga'}</span>
          </button>
          
          <button
            onClick={() => { setSelectedListing(null); setActiveTab('discover'); }}
            className={`space-y-1 cursor-pointer flex flex-col items-center justify-center ${activeTab === 'discover' ? 'text-amber-500 dark:text-amber-400' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Search className="w-4 h-4" />
            <span className="block">{lang === 'en' ? 'Search' : 'Baadh'}</span>
          </button>

          <button
            onClick={() => { setSelectedListing(null); setActiveTab('saved'); }}
            className={`space-y-1 cursor-pointer flex flex-col items-center justify-center relative ${activeTab === 'saved' ? 'text-amber-500 dark:text-amber-400' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Heart className="w-4 h-4" />
            <span className="block">{lang === 'en' ? 'Saved' : 'Keydka'}</span>
            {savedIds.length > 0 && (
              <span className="absolute -top-1.5 right-4 w-4 h-4 rounded-full bg-rose-500 text-white font-mono font-bold text-[8px] flex items-center justify-center leading-none">
                {savedIds.length}
              </span>
            )}
          </button>

          <button
            onClick={() => { setSelectedListing(null); setActiveTab('leads'); }}
            className={`space-y-1 cursor-pointer flex flex-col items-center justify-center ${activeTab === 'leads' ? 'text-amber-500 dark:text-amber-400' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span className="block">Leads</span>
          </button>

          <button
            onClick={() => { setSelectedListing(null); setActiveTab('landlord'); }}
            className={`space-y-1 cursor-pointer flex flex-col items-center justify-center ${activeTab === 'landlord' || activeTab === 'about' || activeTab === 'contact' ? 'text-amber-500 dark:text-amber-400' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <Settings className="w-4 h-4" />
            <span className="block">{lang === 'en' ? 'More' : 'Dheeri'}</span>
          </button>

        </div>
      </footer>

      {/* Desktop footer display */}
      <footer className="hidden md:block bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors py-6 text-xs text-slate-400 text-center">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-left">
            <div className="font-extrabold text-slate-800 dark:text-white font-sans text-xs">
              SomRent List (SomRent Public Edge)
            </div>
            <p className="text-[11px] text-slate-400 max-w-sm">
              The direct End-User discovery portal for houses, commercial buildings, and high-security offices in Somalia.
            </p>
          </div>
          <div className="flex gap-4 text-xs font-semibold text-slate-500">
            <button onClick={() => { setSelectedListing(null); setActiveTab('about'); }} className="hover:text-amber-500 cursor-pointer">About</button>
            <span>•</span>
            <button onClick={() => { setSelectedListing(null); setActiveTab('contact'); }} className="hover:text-amber-500 cursor-pointer">Support</button>
            <span>•</span>
            <button onClick={() => { setSelectedListing(null); setActiveTab('landlord'); }} className="hover:text-amber-500 cursor-pointer">Partners</button>
          </div>
          <p className="text-[11px] font-mono">
            &copy; {new Date().getFullYear()} SomRent List. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
