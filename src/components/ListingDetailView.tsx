import React, { useState } from 'react';
import { 
  ArrowLeft, Heart, Share2, MapPin, Building, Key, Calendar, 
  Armchair, Trees, Sparkles, Send, CheckCircle2, AlertCircle, Maximize2, 
  User, Phone, Mail, Clock, ShieldCheck, Ruler, Bed, Bath, Armchair as ChairIcon 
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Listing, City, District, Amenity } from '../types';

interface ListingDetailViewProps {
  listing: Listing;
  cities: City[];
  districts: District[];
  allAmenities: Amenity[];
  lang: 'en' | 'so';
  t: any;
  isBookmarked: boolean;
  onBack: () => void;
  onToggleSave: (id: string) => void;
  onApply: () => void;
  onSubmitInquiry: (payload: any) => Promise<any>;
}

export function ListingDetailView({
  listing,
  cities,
  districts,
  allAmenities,
  lang,
  t,
  isBookmarked,
  onBack,
  onToggleSave,
  onApply,
  onSubmitInquiry
}: ListingDetailViewProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  
  // Inquiry form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [prefDate, setPrefDate] = useState(new Date().toISOString().split('T')[0]);
  const [message, setMessage] = useState('');
  const [submittingInq, setSubmittingInq] = useState(false);
  const [inqSuccess, setInqSuccess] = useState<any>(null);

  const getCityName = (id: string) => {
    const c = cities.find(item => item.id === id);
    return c ? (lang === 'en' ? c.name_en : c.name_so) : '';
  };

  const getDistrictName = (id: string) => {
    const d = districts.find(item => item.id === id);
    return d ? (lang === 'en' ? d.name_en : d.name_so) : '';
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setSubmittingInq(true);
    const payload = {
      listingId: listing.id,
      name,
      phone,
      email,
      preferredMoveInDate: prefDate,
      message: message || (lang === 'en' ? 'I am interested in this rental listing.' : 'Waan xiiseynayaa gurigan kirada ah.')
    };

    try {
      const resp = await onSubmitInquiry(payload);
      if (resp && resp.success) {
        setInqSuccess(resp.data);
        // Clear inputs
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
      }
    } catch (err) {
      console.error(err);
      alert('Failed to send inquiry.');
    } finally {
      setSubmittingInq(false);
    }
  };

  // Safe Lucide icon renderer for amenities
  const renderAmenityIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Check;
    return <IconComponent className="w-4 h-4 text-sky-600 dark:text-sky-450 text-sky-505 shrink-0" />;
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-2 px-1 pb-16">
      {/* Upper Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'en' ? 'Back' : 'Ku laabo'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleSave(listing.id)}
            className="w-8 h-8 rounded-full border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-rose-500 hover:scale-105 transition-transform cursor-pointer"
          >
            <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert(lang === 'en' ? 'Link copied to clipboard!' : 'Waa la koobiyeeyay link-ga!');
            }}
            className="w-8 h-8 rounded-full border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:scale-105 transition-transform cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Left Side: Photo Carousel & Core details */}
        <div className="space-y-6 md:col-span-3">
          {/* Main Photo display */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-100 dark:border-slate-800 group shadow-xs">
            <img
              src={listing.photos[activePhotoIndex]}
              alt={lang === 'en' ? listing.title_en : listing.title_so}
              className="w-full aspect-video object-cover hover:scale-[1.01] transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setIsLightboxOpen(true)}
              className="absolute bottom-4 right-4 p-1.5 rounded-lg bg-black/60 text-white backdrop-blur-xs flex items-center gap-1 text-[10px] uppercase font-sans font-bold hover:bg-black/80 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full Screen</span>
            </button>
            <div className="absolute top-4 left-4 bg-emerald-500 text-slate-950 px-2 py-0.5 rounded text-[10px] font-sans font-bold capitalize shadow-md">
              {lang === 'en' ? listing.status : (listing.status === 'available' ? 'La heli karo' : 'Diiwaanka')}
            </div>

            {/* Navigation buttons */}
            {listing.photos.length > 1 && (
              <>
                <button
                  onClick={() => setActivePhotoIndex((activePhotoIndex - 1 + listing.photos.length) % listing.photos.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 backdrop-blur-xs flex items-center justify-center text-white hover:bg-black/60 cursor-pointer"
                >
                  ‹
                </button>
                <button
                  onClick={() => setActivePhotoIndex((activePhotoIndex + 1) % listing.photos.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 backdrop-blur-xs flex items-center justify-center text-white hover:bg-black/60 cursor-pointer"
                >
                  ›
                </button>
              </>
            )}
          </div>

          {/* Thumbnails list */}
          {listing.photos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {listing.photos.map((ph, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activePhotoIndex === idx ? 'border-amber-500 scale-102' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={ph} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}

          {/* Title & Core metadata */}
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 capitalize bg-amber-500/10 px-2 py-0.5 rounded font-mono">
                  {lang === 'en' ? listing.propertyType : (listing.propertyType === 'apartment' ? 'Apartmar' : listing.propertyType === 'house' ? 'Daar' : 'Ganacsi')}
                </span>
                <h1 className="text-xl font-sans font-bold text-slate-900 dark:text-white leading-snug">
                  {lang === 'en' ? listing.title_en : listing.title_so}
                </h1>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>{getDistrictName(listing.districtId)}, {getCityName(listing.cityId)}</span>
                </div>
              </div>
            </div>

            {/* Quick specifications panel */}
            <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 text-center">
              <div className="space-y-0.5">
                <Bed className="w-4 h-4 text-slate-400 mx-auto" />
                <span className="block text-[10px] text-slate-400 uppercase font-bold">Bedrooms</span>
                <span className="font-sans font-extrabold text-xs text-slate-800 dark:text-slate-200">
                  {listing.bedrooms > 0 ? `${listing.bedrooms} ${t.bedShort}` : t.commercialLabel}
                </span>
              </div>
              <div className="space-y-0.5">
                <Bath className="w-4 h-4 text-slate-400 mx-auto" />
                <span className="block text-[10px] text-slate-400 uppercase font-bold">Bathrooms</span>
                <span className="font-sans font-extrabold text-xs text-slate-800 dark:text-slate-200">
                  {listing.bathrooms > 0 ? `${listing.bathrooms} ${t.bathShort}` : '-'}
                </span>
              </div>
              <div className="space-y-0.5">
                <ChairIcon className="w-4 h-4 text-slate-400 mx-auto" />
                <span className="block text-[10px] text-slate-400 uppercase font-bold">Furnished</span>
                <span className="font-sans font-extrabold text-xs text-slate-800 dark:text-slate-200">
                  {listing.furnished ? t.furnishedLabel : t.unfurnishedLabel}
                </span>
              </div>
            </div>

            {/* Price dashboard */}
            <div className="bg-slate-900 text-white rounded-2xl p-4 flex justify-between items-center">
              <div>
                <span className="block text-[10px] text-slate-400 uppercase font-mono tracking-wider font-bold">Rent/Month</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-mono font-extrabold text-amber-500">${listing.pricePerMonth}</span>
                  <span className="text-xs text-slate-400">/ USD</span>
                </div>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-slate-400 uppercase font-mono tracking-wider font-bold">{t.depositLabel}</span>
                <div className="text-base font-mono font-extrabold text-slate-200">${listing.depositAmount}</div>
              </div>
            </div>

            {/* Description and copy */}
            <div className="space-y-2 pt-2 border-t border-slate-50 dark:border-slate-800">
              <h3 className="font-sans font-bold text-sm text-slate-800 dark:text-white">
                {t.fullDescription}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {lang === 'en' ? listing.description_en : listing.description_so}
              </p>
            </div>

            {/* Amenities and facilities list */}
            <div className="space-y-3 pt-4 border-t border-slate-50 dark:border-slate-800">
              <h3 className="font-sans font-bold text-sm text-slate-800 dark:text-white">
                {t.amenitiesTitle}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {listing.amenities.map(amId => {
                  const item = allAmenities.find(a => a.id === amId);
                  if (!item) return null;
                  return (
                    <div 
                      key={amId} 
                      className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-50 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-905"
                    >
                      {renderAmenityIcon(item.icon)}
                      <span className="text-xs text-slate-600 dark:text-slate-350">
                        {lang === 'en' ? item.name_en : item.name_so}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
              <Key className="w-3.5 h-3.5 text-slate-300" />
              <span>{t.availableFromLabel}: {listing.availableFrom} | Shared to portal: {new Date(listing.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Inquiry Form & Apply Now block */}
        <div className="space-y-6 md:col-span-2">
          {/* Quick Apply Card block */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-850 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-[10px] text-amber-500 font-mono uppercase tracking-wide font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Direct Underwriting Lease</span>
              </div>
              <h3 className="text-base font-sans font-extrabold tracking-tight">
                {lang === 'en' ? 'Underwrite Lease Online' : 'Deyminta Codsiga Online'}
              </h3>
              <p className="text-[11px] text-slate-300">
                {lang === 'en' 
                  ? 'Ready to move? Complete the official tenant screening underwriting form directly.' 
                  : 'Ma rabtaa inaad u guurto? Buuxi foomka rasmiga ah si loo damaanad qaado kiradaada.'}
              </p>
            </div>

            <button
              onClick={onApply}
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-sans font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-transform cursor-pointer"
            >
              <span>{t.applyNowBtn}</span>
            </button>
          </div>

          {/* Quick inquiries contact card */}
          <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
            <h3 className="font-sans font-bold text-sm text-slate-805 dark:text-white flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-amber-500" />
              {t.contactAgentTitle}
            </h3>

            {inqSuccess ? (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 rounded-xl space-y-3 text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="font-sans font-bold text-xs text-slate-800 dark:text-white">
                    {t.inquirySuccess}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-mono">
                    Record ID: {inqSuccess.id}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3">
                {/* Name */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    {t.yourName} *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'en' ? 'e.g., Ahmed Bile' : 't.b., Ahmed Bile'}
                      className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    {t.yourPhone} *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+252 61..."
                      className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    {t.yourEmail}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Move in Date */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    {t.moveInDate}
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="date"
                      value={prefDate}
                      onChange={(e) => setPrefDate(e.target.value)}
                      className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    {t.messageLabel}
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder={t.inquiryFormPlaceholder}
                    className="w-full text-xs px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Button */}
                <button
                  type="submit"
                  disabled={submittingInq}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-sans font-bold text-xs rounded-xl flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submittingInq ? t.submitting : t.sendInquiryBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col justify-between p-4">
          <div className="flex items-center justify-between text-white">
            <span className="text-xs font-mono">
              Photo {activePhotoIndex + 1} of {listing.photos.length}
            </span>
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="px-3 py-1 bg-white/10 rounded-lg text-xs cursor-pointer font-sans"
            >
              Close
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center max-w-4xl mx-auto w-full">
            <img
              src={listing.photos[activePhotoIndex]}
              alt=""
              className="max-h-[80vh] max-w-full rounded-lg object-contain"
              referrerPolicy="no-referrer"
            />
            {listing.photos.length > 1 && (
              <>
                <button
                  onClick={() => setActivePhotoIndex((activePhotoIndex - 1 + listing.photos.length) % listing.photos.length)}
                  className="absolute left-2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white text-2xl"
                >
                  ‹
                </button>
                <button
                  onClick={() => setActivePhotoIndex((activePhotoIndex + 1) % listing.photos.length)}
                  className="absolute right-2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white text-2xl"
                >
                  ›
                </button>
              </>
            )}
          </div>

          <div className="text-center text-slate-400 text-xs py-2">
            {lang === 'en' ? listing.title_en : listing.title_so}
          </div>
        </div>
      )}
    </div>
  );
}
