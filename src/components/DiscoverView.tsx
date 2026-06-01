import React, { useState, useEffect } from 'react';
import { 
  SlidersHorizontal, Search, MapPin, Heart, ArrowUpDown, 
  Trash2, X, Sparkles, Building, ChevronRight, Eye 
} from 'lucide-react';
import { Listing, City, District, SearchFilters, SortOption } from '../types';

interface DiscoverViewProps {
  listings: Listing[];
  cities: City[];
  districts: District[];
  lang: 'en' | 'so';
  t: any;
  filters: SearchFilters;
  onFiltersChange: (newFilters: SearchFilters) => void;
  sort: SortOption;
  onSortChange: (newSort: SortOption) => void;
  onSelectListing: (listing: Listing) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  triggeredSearchFromHome?: boolean;
}

export function DiscoverView({
  listings,
  cities,
  districts,
  lang,
  t,
  filters,
  onFiltersChange,
  sort,
  onSortChange,
  onSelectListing,
  savedIds,
  onToggleSave
}: DiscoverViewProps) {
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  const [tempSearchText, setTempSearchText] = useState(filters.searchQuery);

  // Keep search box synchronized with filters
  useEffect(() => {
    setTempSearchText(filters.searchQuery);
  }, [filters.searchQuery]);

  const handleFilterUpdate = (key: keyof SearchFilters, val: string) => {
    const updated = { ...filters, [key]: val };
    
    // Reset district if changing city
    if (key === 'cityId') {
      updated.districtId = 'all';
    }
    
    onFiltersChange(updated);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onFiltersChange({ ...filters, searchQuery: tempSearchText });
    }
  };

  const executeSearchTextSubmit = () => {
    onFiltersChange({ ...filters, searchQuery: tempSearchText });
  };

  const resetAllFilters = () => {
    onFiltersChange({
      cityId: 'all',
      districtId: 'all',
      propertyType: 'all',
      minPrice: '',
      maxPrice: '',
      bedrooms: 'any',
      furnished: 'any',
      searchQuery: ''
    });
    setTempSearchText('');
  };

  // Get list of districts matching current selected city
  const filteredDistricts = districts.filter(
    (d) => filters.cityId === 'all' || d.cityId === filters.cityId
  );

  const getCityName = (id: string) => {
    const c = cities.find((item) => item.id === id);
    return c ? (lang === 'en' ? c.name_en : c.name_so) : '';
  };

  const getDistrictName = (id: string) => {
    const d = districts.find((item) => item.id === id);
    return d ? (lang === 'en' ? d.name_en : d.name_so) : '';
  };

  // Make a list of active filters for visual dismissal chips
  const activeChips = [];
  if (filters.cityId !== 'all') {
    activeChips.push({ key: 'cityId', label: getCityName(filters.cityId) });
  }
  if (filters.districtId !== 'all') {
    activeChips.push({ key: 'districtId', label: getDistrictName(filters.districtId) });
  }
  if (filters.propertyType !== 'all') {
    activeChips.push({ key: 'propertyType', label: filters.propertyType });
  }
  if (filters.bedrooms !== 'any') {
    activeChips.push({ key: 'bedrooms', label: `${filters.bedrooms} Bedrooms` });
  }
  if (filters.furnished !== 'any') {
    activeChips.push({ 
      key: 'furnished', 
      label: filters.furnished === 'true' ? t.furnishedLabel : t.unfurnishedLabel 
    });
  }
  if (filters.minPrice) {
    activeChips.push({ key: 'minPrice', label: `Min $${filters.minPrice}` });
  }
  if (filters.maxPrice) {
    activeChips.push({ key: 'maxPrice', label: `Max $${filters.maxPrice}` });
  }

  const dismissChip = (key: keyof SearchFilters) => {
    if (key === 'cityId') {
      onFiltersChange({ ...filters, cityId: 'all', districtId: 'all' });
    } else if (key === 'bedrooms' || key === 'furnished') {
      onFiltersChange({ ...filters, [key]: 'any' });
    } else if (key === 'minPrice' || key === 'maxPrice' || key === 'searchQuery') {
      if (key === 'searchQuery') setTempSearchText('');
      onFiltersChange({ ...filters, [key]: '' });
    } else {
      onFiltersChange({ ...filters, [key]: 'all' });
    }
  };

  return (
    <div className="space-y-4 py-2 px-1">
      {/* Top Search bar wrapper */}
      <div className="flex gap-2">
        <div className="flex-1 flex items-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2 rounded-2xl relative shadow-2xs">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={tempSearchText}
            onChange={(e) => setTempSearchText(e.target.value)}
            onKeyDown={handleSearchKeyPress}
            placeholder={t.searchPlaceholder}
            className="w-full text-xs pl-2 bg-transparent text-slate-800 dark:text-white focus:outline-none"
          />
          {tempSearchText && (
            <button
              onClick={() => {
                setTempSearchText('');
                onFiltersChange({ ...filters, searchQuery: '' });
              }}
              className="absolute right-3 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <button
          onClick={executeSearchTextSubmit}
          className="px-3 py-2 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-xl text-xs font-sans font-bold cursor-pointer hover:bg-slate-800 dark:hover:bg-amber-600 shrink-0"
        >
          {t.searchButton}
        </button>
        <button
          onClick={() => setShowFiltersModal(!showFiltersModal)}
          className={`px-3 py-2 border rounded-xl text-xs font-sans font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
            showFiltersModal || activeChips.length > 0
              ? 'border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400'
              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.filterTitle}</span>
          {activeChips.length > 0 && (
            <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-mono font-bold text-[9px] flex items-center justify-center">
              {activeChips.length}
            </span>
          )}
        </button>
      </div>

      {/* Desktop Persistent Filters OR Mobile Sliding filters drawer */}
      {showFiltersModal && (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 shadow-sm space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-700 pb-2">
            <h3 className="font-sans font-bold text-slate-800 dark:text-white text-xs uppercase tracking-wide">
              {t.filterTitle}
            </h3>
            <button
              onClick={resetAllFilters}
              className="text-[10px] text-rose-500 font-sans font-bold flex items-center gap-0.5 hover:underline cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t.resetFilters}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {/* City */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-500">{t.allCities}</label>
              <select
                value={filters.cityId}
                onChange={(e) => handleFilterUpdate('cityId', e.target.value)}
                className="w-full p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-stone-50/50 dark:bg-slate-900 text-slate-800 dark:text-white cursor-pointer"
              >
                <option value="all">{t.allCities}</option>
                {cities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {lang === 'en' ? c.name_en : c.name_so}
                  </option>
                ))}
              </select>
            </div>

            {/* District */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-500">{lang === 'en' ? 'District' : 'Degmada'}</label>
              <select
                value={filters.districtId}
                onChange={(e) => handleFilterUpdate('districtId', e.target.value)}
                className="w-full p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-stone-50/50 dark:bg-slate-900 text-slate-800 dark:text-white cursor-pointer"
              >
                <option value="all">{t.allDistricts}</option>
                {filteredDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {lang === 'en' ? d.name_en : d.name_so}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-500">{t.allTypes}</label>
              <select
                value={filters.propertyType}
                onChange={(e) => handleFilterUpdate('propertyType', e.target.value)}
                className="w-full p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-stone-50/50 dark:bg-slate-900 text-slate-800 dark:text-white cursor-pointer"
              >
                <option value="all">{t.allTypes}</option>
                <option value="apartment">🏢 Apartment / Dabaq</option>
                <option value="house">🏡 House / Villa</option>
                <option value="office">💼 Office / Xafiis</option>
                <option value="shop">🛒 Shop / Dukaan</option>
                <option value="compound">🏰 Private Compound / Xayndaab</option>
              </select>
            </div>

            {/* Bedroom count */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-500">{t.bedrooms}</label>
              <select
                value={filters.bedrooms}
                onChange={(e) => handleFilterUpdate('bedrooms', e.target.value)}
                className="w-full p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-stone-50/50 dark:bg-slate-900 text-slate-800 dark:text-white cursor-pointer"
              >
                <option value="any">{t.anyBedrooms}</option>
                <option value="1">1 {lang === 'en' ? 'Bedroom' : 'Qol'}</option>
                <option value="2">2 {lang === 'en' ? 'Bedrooms' : 'Qolood'}</option>
                <option value="3">3 {lang === 'en' ? 'Bedrooms' : 'Qolood'}</option>
                <option value="4">4+ {lang === 'en' ? 'Bedrooms' : 'Qolood'}</option>
              </select>
            </div>

            {/* Min Price */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-500">{t.minPrice} ($)</label>
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => handleFilterUpdate('minPrice', e.target.value)}
                placeholder="Min USD"
                className="w-full p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-stone-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none"
              />
            </div>

            {/* Max Price */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-500">{t.maxPrice} ($)</label>
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => handleFilterUpdate('maxPrice', e.target.value)}
                placeholder="Max USD"
                className="w-full p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-stone-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none"
              />
            </div>

            {/* Furnished Status */}
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-slate-500">{lang === 'en' ? 'Furnished Status' : 'Xaaladda Qalabka'}</label>
              <select
                value={filters.furnished}
                onChange={(e) => handleFilterUpdate('furnished', e.target.value)}
                className="w-full p-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-stone-50/50 dark:bg-slate-900 text-slate-800 dark:text-white cursor-pointer"
              >
                <option value="any">{t.anyFurnished}</option>
                <option value="true">🛋️ {t.furnishedLabel}</option>
                <option value="false">🚪 {t.unfurnishedLabel}</option>
              </select>
            </div>

            {/* Sorting toggle */}
            <div className="space-y-1 flex flex-col justify-end">
              <button 
                type="button"
                onClick={() => setShowFiltersModal(false)}
                className="w-full py-2 bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 rounded-lg font-sans font-bold cursor-pointer"
              >
                {lang === 'en' ? 'Apply Filter Bounds' : 'Xaqiiji Sifaynta'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dismissal tags chips layout */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider py-1 pl-1 shrink-0">
            Active:
          </span>
          {activeChips.map((chip) => (
            <div
              key={chip.key}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white dark:bg-slate-800 text-[10px] text-slate-700 dark:text-slate-350 rounded-lg border shadow-3xs font-medium shrink-0"
            >
              <span>{chip.label}</span>
              <button
                onClick={() => dismissChip(chip.key as any)}
                className="text-slate-400 hover:text-slate-655"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          <button
            onClick={resetAllFilters}
            className="text-[10px] text-rose-500 font-sans font-extrabold uppercase py-1 pl-1.5 cursor-pointer hover:underline"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Sort selection tools and feedback results */}
      <div className="flex items-center justify-between text-xs px-1">
        <span className="text-slate-500">
          {listings.length === 1 
            ? (lang === 'en' ? '1 matching listing' : '1 Guri oo u dhigma') 
            : (lang === 'en' ? `${listings.length} matching listings` : `${listings.length} Guri oo u dhigma`)}
        </span>

        <div className="flex items-center gap-1 font-sans">
          <span className="text-slate-400 font-medium">{t.sortBy}:</span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="p-1 px-2 bg-transparent text-slate-800 dark:text-white border border-slate-205 dark:border-slate-700 rounded-lg font-bold select-none cursor-pointer focus:outline-none text-[11px]"
          >
            <option value="newest">{t.newest}</option>
            <option value="price-asc">{t.priceAsc}</option>
            <option value="price-desc">{t.priceDesc}</option>
            <option value="featured">{t.featuredSort}</option>
          </select>
        </div>
      </div>

      {/* Empty Listings response */}
      {listings.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 border rounded-2xl p-12 text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 bg-rose-50 dark:bg-rose-950/20 text-rose-500 rounded-full flex items-center justify-center mx-auto">
            <X className="w-6 h-6" />
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {t.noListingsFound}
          </p>
          <button
            onClick={resetAllFilters}
            className="px-4 py-2 bg-slate-900 dark:bg-amber-500 dark:text-slate-950 text-white rounded-xl text-xs font-sans font-bold cursor-pointer hover:scale-101 transition-transform"
          >
            {lang === 'en' ? 'Browse All Active' : 'Badh Dhammaan Guryaha'}
          </button>
        </div>
      ) : (
        /* Listings listings grid cards */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {listings.map((listing) => (
            <div
              key={listing.id}
              onClick={() => onSelectListing(listing)}
              className="bg-white dark:bg-slate-800 hover:scale-[1.015] border border-slate-100 dark:border-slate-705 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between cursor-pointer"
            >
              <div className="relative aspect-video">
                <img
                  src={listing.photos[0]}
                  alt={lang === 'en' ? listing.title_en : listing.title_so}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave(listing.id);
                  }}
                  className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-rose-500 shadow-md cursor-pointer hover:scale-110 transition-transform"
                >
                  <Heart className={`w-4 h-4 ${savedIds.includes(listing.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
                </button>
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-slate-900/80 backdrop-blur-xs text-[9px] font-sans font-bold text-white uppercase tracking-wider">
                  {lang === 'en' ? listing.propertyType : (listing.propertyType === 'apartment' ? 'dabaq' : (listing.propertyType === 'house' ? 'daar' : 'goob ganacsi'))}
                </div>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-mono font-extrabold text-slate-900 dark:text-white">
                        ${listing.pricePerMonth}
                      </span>
                      <span className="text-[10px] text-slate-400 uppercase">
                        / {lang === 'en' ? 'month' : 'bax'}
                      </span>
                    </div>
                  </div>

                  <h4 className="text-xs font-sans font-bold leading-snug text-slate-800 dark:text-slate-100 line-clamp-1 group-hover:text-amber-500 dark:group-hover:text-amber-450 transition-colors">
                    {lang === 'en' ? listing.title_en : listing.title_so}
                  </h4>

                  <div className="flex items-center gap-1 text-[10px] text-slate-505 dark:text-slate-415 text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="line-clamp-1">
                      {getDistrictName(listing.districtId)}, {getCityName(listing.cityId)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-50 dark:border-slate-705 text-[10px] text-slate-500 dark:text-slate-400">
                  <div className="flex gap-2">
                    <span>{listing.bedrooms > 0 ? `${listing.bedrooms} Beds` : 'Commercial'}</span>
                    <span>•</span>
                    <span>{listing.bathrooms > 0 ? `${listing.bathrooms} Baths` : 'Commercial'}</span>
                    <span>•</span>
                    <span>{listing.furnished ? 'Furnished' : 'Clean'}</span>
                  </div>
                  <span className="text-amber-500 dark:text-amber-400 font-extrabold flex items-center gap-0.5">
                    {t.detailsButton} <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
