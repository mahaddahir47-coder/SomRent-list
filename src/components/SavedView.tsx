import React from 'react';
import { Heart, MapPin, Building, ChevronRight, Eye } from 'lucide-react';
import { Listing, City, District } from '../types';

interface SavedViewProps {
  listings: Listing[];
  savedIds: string[];
  cities: City[];
  districts: District[];
  lang: 'en' | 'so';
  onSelectListing: (listing: Listing) => void;
  onToggleSave: (id: string) => void;
}

export function SavedView({
  listings,
  savedIds,
  cities,
  districts,
  lang,
  onSelectListing,
  onToggleSave
}: SavedViewProps) {
  const savedListings = listings.filter((l) => savedIds.includes(l.id));

  const getCityName = (id: string) => {
    const c = cities.find((item) => item.id === id);
    return c ? (lang === 'en' ? c.name_en : c.name_so) : '';
  };

  const getDistrictName = (id: string) => {
    const d = districts.find((item) => item.id === id);
    return d ? (lang === 'en' ? d.name_en : d.name_so) : '';
  };

  if (savedListings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-600">
          <Heart className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-sans font-bold text-slate-800 dark:text-white">
            {lang === 'en' ? 'No Saved Listings' : 'Ma jiraan Guryo La Keydiyey'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
            {lang === 'en'
              ? 'Find properties in Somalia that you love, and bookmark them so they appear here.'
              : 'Raadi guryaha Soomaaliya ee aad jeceshahay si aad ugu kaydiso halkan.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 py-4 px-2 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-800 dark:text-white">
            {lang === 'en' ? 'My Saved Bookmarks' : 'Guryaha aad Keydisatay'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'en'
              ? `You have bookmarked ${savedListings.length} premium listings.`
              : `Waxaad keydisatay ${savedListings.length} guryo muhiim ah.`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {savedListings.map((listing) => (
          <div
            key={listing.id}
            className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div className="relative aspect-video">
              <img
                src={listing.photos[0]}
                alt={lang === 'en' ? listing.title_en : listing.title_so}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => onToggleSave(listing.id)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-rose-500 shadow-md cursor-pointer hover:scale-105 transition-transform"
              >
                <Heart className="w-4 h-4 fill-rose-500" />
              </button>
              <div className="absolute bottom-3 left-3 px-2 py-1 rounded bg-slate-900/80 backdrop-blur-xs text-[10px] font-sans font-bold text-white uppercase tracking-wider">
                {lang === 'en' ? listing.propertyType : (listing.propertyType === 'apartment' ? 'dabaq' : listing.propertyType === 'house' ? 'daar' : 'ganacsi')}
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-mono font-bold text-slate-900 dark:text-white">
                    ${listing.pricePerMonth}
                  </span>
                  <span className="text-[10px] text-slate-400 uppercase">
                    / {lang === 'en' ? 'month' : 'bax'}
                  </span>
                </div>
                <h4 className="text-xs font-sans font-bold leading-snug text-slate-800 dark:text-slate-100 line-clamp-2">
                  {lang === 'en' ? listing.title_en : listing.title_so}
                </h4>
                <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>
                    {getDistrictName(listing.districtId)}, {getCityName(listing.cityId)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-50 dark:border-slate-700/50">
                <button
                  onClick={() => onSelectListing(listing)}
                  className="flex-1 py-1.5 bg-sky-50 hover:bg-sky-100 dark:bg-slate-700 dark:hover:bg-slate-650 text-sky-700 dark:text-white font-sans font-bold text-xs rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'View Details' : 'Eeg Guriga'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
