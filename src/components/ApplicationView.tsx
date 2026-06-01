import React, { useState } from 'react';
import { 
  ArrowLeft, FileText, CheckCircle2, User, Phone, Mail, 
  Briefcase, DollarSign, Users, Calendar, CloudUpload, FileUp, Check
} from 'lucide-react';
import { Listing } from '../types';

interface ApplicationViewProps {
  listing: Listing;
  lang: 'en' | 'so';
  t: any;
  onBack: () => void;
  onSubmit: (formData: any) => Promise<any>;
}

export function ApplicationView({
  listing,
  lang,
  t,
  onBack,
  onSubmit
}: ApplicationViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occupation, setOccupation] = useState('');
  const [incomeRange, setIncomeRange] = useState('$500 - $1000');
  const [householdSize, setHouseholdSize] = useState(1);
  const [preferredMoveInDate, setPreferredMoveInDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [notes, setNotes] = useState('');
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string } | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);

  const incomeRanges = [
    { value: 'Under $500', label: lang === 'en' ? 'Under $500' : 'In ka yar $500' },
    { value: '$500 - $1000', label: '$500 - $1000' },
    { value: '$1000 - $1500', label: '$1000 - $1500' },
    { value: '$1500 - $3000', label: '$1500 - $3000' },
    { value: '$3000+', label: lang === 'en' ? '$3000+' : 'In ka badan $3000' }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setAttachedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB'
      });
    }
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !incomeRange) return;

    setSubmitting(true);
    const payload = {
      listingId: listing.id,
      name,
      phone,
      email,
      occupation,
      incomeRange,
      householdSize,
      preferredMoveInDate,
      notes,
      documentName: attachedFile?.name,
      documentSize: attachedFile?.size
    };

    try {
      const response = await onSubmit(payload);
      if (response && response.success) {
        setSuccessData(response.data);
      }
    } catch (err) {
      console.error(err);
      alert('Failed to submit application. Please check input metrics.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div className="max-w-md mx-auto py-10 px-4 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-sans font-bold text-slate-900 dark:text-white">
            {t.applicationSuccess}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'en' 
              ? 'Our leasing panel will evaluate your job references and notify you within 24 hours.'
              : 'Kooxdayada kireynta ayaa baadhi doonta dukumiintiyadaada waxayna kuugu soo jawaabi doonaan saacado gudihiis.'}
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl text-xs space-y-1 text-slate-700 dark:text-slate-300 font-mono text-left select-all border border-slate-100 dark:border-slate-700">
          <div>
            <strong>{t.submissionId}:</strong>{' '}
            <span className="text-amber-600 dark:text-amber-400 font-bold">{successData.id}</span>
          </div>
          <div>
            <strong>Applicant:</strong> {successData.name}
          </div>
          <div>
            <strong>Phone:</strong> {successData.phone}
          </div>
          <div>
            <strong>Rent Price:</strong> ${listing.pricePerMonth}/mo
          </div>
          <div>
            <strong>Timestamp:</strong> {new Date(successData.createdAt).toLocaleString()}
          </div>
        </div>

        <button
          onClick={onBack}
          className="w-full py-2.5 bg-slate-900 hover:bg-slate-850 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-sans font-bold text-xs rounded-xl transition-colors cursor-pointer"
        >
          {t.backToHome}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto py-2 px-1">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-805 dark:text-slate-400 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{lang === 'en' ? 'Back to details' : 'Ku laabo faahfaahinta'}</span>
      </button>

      <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 rounded-2xl p-4 sm:p-6 shadow-sm space-y-6">
        <div className="space-y-1">
          <h1 className="text-lg font-sans font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-505 text-amber-500" />
            <span>{t.appFormTitle}</span>
          </h1>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t.appFormSubtitle}
          </p>
        </div>

        <div className="p-3 bg-stone-50 dark:bg-slate-755 dark:bg-slate-900/50 rounded-xl space-y-1 text-xs">
          <div className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide text-[9px] text-slate-400">
            {lang === 'en' ? 'Selected Property' : 'Guriga la Doortay'}:
          </div>
          <div className="font-extrabold text-slate-900 dark:text-white text-xs">
            {lang === 'en' ? listing.title_en : listing.title_so}
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            Rent Rate: <span className="text-amber-500 font-bold">${listing.pricePerMonth} / month</span> | Security Deposit:{' '}
            <span className="text-slate-600 dark:text-slate-300 font-bold">${listing.depositAmount}</span>
          </div>
        </div>

        <form onSubmit={handleSubmitForm} className="space-y-4">
          <div className="space-y-3">
            {/* Full name */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                {t.yourName} *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'Enter first and last name' : 'Qor magacaaga saddexan'}
                  className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Grid fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Phone */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                  {t.yourPhone} *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+252 XXXXXXXXX"
                    className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                  {t.yourEmail}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Occupation */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                  {t.occupationLabel}
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., Engineer, NGO staff' : 't.b., Macalin, Ganacsade'}
                    className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Income selection */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                  {t.incomeRangeLabel} *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <select
                    value={incomeRange}
                    onChange={(e) => setIncomeRange(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-805 dark:text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    {incomeRanges.map((range) => (
                      <option key={range.value} value={range.value}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Household size */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                  {t.householdSizeLabel} *
                </label>
                <div className="relative">
                  <Users className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <select
                    value={householdSize}
                    onChange={(e) => setHouseholdSize(parseInt(e.target.value, 10))}
                    className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? (lang === 'en' ? 'occupant' : 'qof') : (lang === 'en' ? 'occupants' : 'qofood')}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Move-in Date */}
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                  {t.moveInDate} *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="date"
                    required
                    value={preferredMoveInDate}
                    onChange={(e) => setPreferredMoveInDate(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                {t.notesLabel}
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder={t.notesPlaceholder}
                className="w-full text-xs px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Simulated uploader */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-350">
                {t.docUploadLabel}
              </label>

              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                  isDragOver
                    ? 'border-amber-500 bg-amber-50/10'
                    : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-650'
                }`}
              >
                <input
                  type="file"
                  id="doc-upload"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept=".pdf,.png,.jpg,.jpeg"
                />
                <label htmlFor="doc-upload" className="cursor-pointer block space-y-1">
                  <CloudUpload className="w-8 h-8 text-slate-400 mx-auto" />
                  <span className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                    {t.docUploadSub}
                  </span>
                  <span className="block text-[10px] text-slate-400">
                    PDF, PNG, JPG accepted
                  </span>
                </label>
              </div>

              {attachedFile && (
                <div className="flex items-center justify-between p-2.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 rounded-lg text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-mono">
                    <FileUp className="w-4 h-4" />
                    <span className="font-bold line-clamp-1">{attachedFile.name}</span>
                    <span className="text-[10px] text-emerald-500">({attachedFile.size})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAttachedFile(null)}
                    className="text-[10px] text-slate-400 hover:text-slate-600 dark:hover:text-white font-mono uppercase font-bold"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-amber-500 hover:bg-amber-400 disabled:bg-slate-300 text-slate-950 font-sans font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-transform cursor-pointer"
          >
            {submitting ? (
              <span>{t.submitting}</span>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>{t.submitAppBtn}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
