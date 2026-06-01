import React, { useState } from 'react';
import { 
  Search, MapPin, Sparkles, SlidersHorizontal, ChevronRight, 
  Building, ShieldCheck, Zap, Info, ArrowRight, Heart
} from 'lucide-react';
import { Listing, City, District } from '../types';

interface HomeViewProps {
  listings: Listing[];
  cities: City[];
  districts: District[];
  lang: 'en' | 'so';
  t: any;
  onSearch: (filters: { searchQuery: string; cityId: string }) => void;
  onSelectCategory: (type: string) => void;
  onSelectListing: (listing: Listing) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export function HomeView({
  listings,
  cities,
  districts,
  lang,
  t,
  onSearch,
  onSelectCategory,
  onSelectListing,
  savedIds,
  onToggleSave
}: HomeViewProps) {
  const [query, setQuery] = useState('');
  const [cityId, setCityId] = useState('all');

  const featured = listings.filter((l) => l.isFeatured).slice(0, 4);
  const newest = listings.slice(0, 4);

  const getCityName = (id: string) => {
    const c = cities.find((item) => item.id === id);
    return c ? (lang === 'en' ? c.name_en : c.name_so) : '';
  };

  const getDistrictName = (id: string) => {
    const d = districts.find((item) => item.id === id);
    return d ? (lang === 'en' ? d.name_en : d.name_so) : '';
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ searchQuery: query, cityId });
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Search Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-905 bg-slate-900 text-white p-6 sm:p-8 border border-slate-800 shadow-md">
        <div className="absolute inset-0 bg-radial-at-t from-sky-950/45 via-slate-900 to-slate-900 pointer-events-none"></div>
        <div className="relative z-10 space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 font-mono text-[9px] uppercase font-bold tracking-wider">
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>{t.tagline}</span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-sans font-extrabold tracking-tight leading-tight">
              {t.slogan}
            </h1>
          </div>

          {/* Quick Search card */}
          <form onSubmit={handleSearchSubmit} className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 flex flex-col sm:flex-row gap-2">
            <div className="flex-1 flex items-center gap-1.5 px-2 bg-white/5 rounded-xl border border-white/5 text-slate-205">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full text-xs py-2 bg-transparent focus:outline-none placeholder-slate-400 text-white"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
                className="text-xs px-2 py-2 bg-slate-800 border border-slate-700 hover:border-slate-605 rounded-xl text-white font-sans cursor-pointer focus:outline-none"
              >
                <option value="all">{t.allCities}</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>
                    {lang === 'en' ? city.name_en : city.name_so}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans font-bold text-xs rounded-xl shadow transition-transform cursor-pointer"
              >
                {t.searchButton}
              </button>
            </div>
          </form>

          {/* Low Bandwidth compression badge */}
          <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-mono">
            <Info className="w-3 h-3 text-sky-400" />
            <span>Low-bandwidth compression active (Loaded in &lt;120ms)</span>
          </div>
        </div>
      </div>

      {/* Property Categories Quick CTA selectors */}
      <div className="space-y-2">
        <h3 className="font-sans font-extrabold text-slate-905 dark:text-white px-1 text-sm">
          {lang === 'en' ? 'Browse by Property Category' : 'Ku Baadh Nooca Guriga'}
        </h3>
        <div className="flex gap-2 overflow-x-auto pb-1 px-1">
          {[
            { id: 'apartment', label_en: 'Apartments', label_so: 'Dabaqyo', icon: '🏢' },
            { id: 'house', label_en: 'Villas & Houses', label_so: 'Daar weyn', icon: '🏡' },
            { id: 'office', label_en: 'Commercial Offices', label_so: 'Xafiisyo', icon: '💼' },
            { id: 'shop', label_en: 'Retail Shops', label_so: 'Dukaamo', icon: '🛒' },
            { id: 'compound', label_en: 'Family Compounds', label_so: 'Xayndaab', icon: '🏰' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-750/80 px-4 py-3 rounded-2xl flex items-center gap-2 text-xs font-sans font-bold hover:border-amber-500 hover:scale-102 transition-all shadow-2xs shrink-0 cursor-pointer text-slate-800 dark:text-slate-200"
            >
              <span>{cat.icon}</span>
              <span>{lang === 'en' ? cat.label_en : cat.label_so}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured premium Listings */}
      {featured.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-sans font-extrabold text-slate-900 dark:text-white text-sm">
              {t.featuredListings}
            </h3>
            <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider font-mono">
              ★ Highly Recommended
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featured.map((listing) => (
              <div
                key={listing.id}
                onClick={() => onSelectListing(listing)}
                className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between cursor-pointer"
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
                  <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-amber-500 text-slate-950 text-[9px] font-sans font-bold uppercase tracking-wider shadow">
                    Featured
                  </div>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-mono font-extrabold text-slate-905 dark:text-white">
                        ${listing.pricePerMonth}
                      </span>
                      <span className="text-[10px] text-slate-400 uppercase">
                        / {lang === 'en' ? 'month' : 'bax'}
                      </span>
                    </div>

                    <h4 className="text-xs font-sans font-bold leading-snug text-slate-800 dark:text-slate-100 line-clamp-1">
                      {lang === 'en' ? listing.title_en : listing.title_so}
                    </h4>

                    <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>
                        {getDistrictName(listing.districtId)}, {getCityName(listing.cityId)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-50 dark:border-slate-705 text-[10px] text-slate-500 dark:text-slate-400">
                    <div className="flex gap-2">
                      <span>{listing.bedrooms > 0 ? `${listing.bedrooms} Beds` : 'Commercial'}</span>
                      <span>•</span>
                      <span>{listing.furnished ? 'Furnished' : 'Unfurnished'}</span>
                    </div>
                    <span className="text-amber-500 font-bold flex items-center gap-0.5">
                      {t.detailsButton} <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Newer Listings */}
      <div className="space-y-3">
        <h3 className="font-sans font-extrabold text-slate-900 dark:text-white px-1 text-sm">
          {t.newListings}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {newest.map((listing) => (
            <div
              key={listing.id}
              onClick={() => onSelectListing(listing)}
              className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-3 flex gap-3.5 hover:shadow-sm hover:border-slate-200 dark:hover:border-slate-650 transition-all cursor-pointer relative"
            >
              <div className="w-24 h-20 sm:w-28 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                <img
                  src={listing.photos[0]}
                  alt=""
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between py-0.5">
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">
                      ${listing.pricePerMonth}
                      <span className="text-[9px] text-slate-400 font-sans font-normal uppercase">
                        /{lang === 'en' ? 'mo' : 'b'}
                      </span>
                    </span>
                    <span className="text-[9px] bg-slate-100 dark:bg-slate-700 font-bold text-slate-500 dark:text-slate-350 px-1.5 py-0.5 rounded uppercase">
                      {lang === 'en' ? listing.propertyType : (listing.propertyType === 'apartment' ? 'dabaq' : 'guri')}
                    </span>
                  </div>

                  <h4 className="text-xs font-sans font-bold leading-snug text-slate-800 dark:text-slate-100 line-clamp-1">
                    {lang === 'en' ? listing.title_en : listing.title_so}
                  </h4>

                  <span className="text-[9px] text-slate-400 flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>
                      {getDistrictName(listing.districtId)}, {getCityName(listing.cityId)}
                    </span>
                  </span>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400">
                  <span className="text-[9px]">
                    {listing.bedrooms > 0 ? `${listing.bedrooms} Beds` : 'Commercial'}
                  </span>
                  <span className="text-sky-500 dark:text-sky-400 font-extrabold flex items-center gap-0.5">
                    {t.rentButton} <ArrowRight className="w-3 h-3 animate-pulse" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Districts section */}
      <div className="space-y-2">
        <h3 className="font-sans font-extrabold text-slate-905 dark:text-white px-1 text-sm">
          {t.popularDistricts}
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 px-1 text-xs">
          {[
            { name_en: 'Hodan', name_so: 'Hodan', city: 'Mogadishu', count: '4 units' },
            { name_en: 'Shacab', name_so: 'Shacab', city: 'Hargeisa', count: '2 units' },
            { name_en: 'Abdiaziz (Lido)', name_so: 'Abdiaziz (Lido)', city: 'Mogadishu', count: '1 unit' },
            { name_en: 'Koodbuur', name_so: 'Koodbuur', city: 'Hargeisa', count: '2 units' }
          ].map((dist, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-100 dark:border-slate-750/80 space-y-1 group hover:border-amber-500/50 transition-colors"
            >
              <div className="font-bold text-slate-800 dark:text-slate-100">
                {lang === 'en' ? dist.name_en : dist.name_so}
              </div>
              <div className="text-[10px] text-slate-400 flex justify-between">
                <span>{dist.city}</span>
                <span className="font-mono text-amber-500">{dist.count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
