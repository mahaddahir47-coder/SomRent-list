import React from 'react';
import { Phone, Mail, MapPin, Building2, HelpCircle } from 'lucide-react';

interface ViewProps {
  lang: 'en' | 'so';
  t: any;
}

export function AboutView({ lang, t }: ViewProps) {
  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4 px-2">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
          {t.aboutMainTitle}
        </h1>
        <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-4">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          {t.aboutDesc1}
        </p>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          {t.aboutDesc2}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
          <h3 className="font-sans font-bold text-slate-800 dark:text-white mb-2 text-base">
            {lang === 'en' ? 'Our Values' : 'Mabaadi\'dayada'}
          </h3>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-2">
              <span className="text-amber-500">•</span>
              <span>{lang === 'en' ? 'Absolute direct transparency with zero hidden middle-men broker costs.' : 'Daacadnimo buuxda iyo kirada oo aan lahayn khidmad dilaal oo qarsoon.'}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500">•</span>
              <span>{lang === 'en' ? 'Low-bandwidth, compressed asset load for remote regional networks.' : 'Adeeg internet jaban oo si dhakhso leh ugu shaqeeya meelaha ka baxsan caasimada.'}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500">•</span>
              <span>{lang === 'en' ? 'Bilingual focus respecting Somali heritage and global professional standards.' : 'La qabsiga labada luuqadood ee af Soomaaliga iyo heerarka caalamiga ah.'}</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
          <h3 className="font-sans font-bold text-slate-800 dark:text-white mb-2 text-base">
            {lang === 'en' ? 'Platform Scalability' : 'Mustaqbalka Platform-ka'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === 'en' 
              ? 'SomRent List serves as the direct end-user discovery portal. It is engineered with API interfaces configured to seamlessly align with SomRent Admin database backends for central corporate leasing operations.'
              : 'SomRent List wuxuu u adeegaa sidii portal-ka tooska ah ee la isku xidho. Waxaa loo diyaariyey qaab isku xidhka API fudud oo si toos ah ula shaqayn kara SomRent Admin si loo maamulo dhammaan xawaaladaha kiraysiga.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactView({ lang, t }: ViewProps) {
  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4 px-2">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
          {t.contactPageTitle}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          {t.contactSubtitle}
        </p>
        <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mx-auto text-blue-600 dark:text-blue-400">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs text-slate-500 dark:text-slate-400">{t.supportPhone}</h4>
            <p className="text-sm font-sans font-semibold text-slate-800 dark:text-white mt-1">
              +252 61 555 9000
            </p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium font-mono mt-0.5">
              Available WhatsApp/Viber
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center mx-auto text-amber-600 dark:text-amber-400">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs text-slate-500 dark:text-slate-400">{t.supportEmail}</h4>
            <p className="text-sm font-sans font-semibold text-slate-800 dark:text-white mt-1 font-mono break-all">
              partners@somrent.com
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Response in &lt;1 hour
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center mx-auto text-purple-600 dark:text-purple-400">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs text-slate-500 dark:text-slate-400">{t.hqLocation}</h4>
            <p className="text-sm font-sans font-semibold text-slate-800 dark:text-white mt-1">
              {t.hqLocationDesc}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              Central Zone, Somalia
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h3 className="font-sans font-bold text-slate-800 dark:text-white mb-4 text-center text-sm">
          {lang === 'en' ? 'Send a Quick Message' : 'Farriin Degdeg ah Noo Soo Dir'}
        </h3>
        <form onSubmit={(e) => { e.preventDefault(); alert(lang === 'en' ? "Support inquiry recorded. Thank you!" : "Fariinta waa la qabtay. Mahadsanid!"); }} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input 
              type="text" 
              required 
              placeholder={lang === 'en' ? 'Your Name' : 'Hadafkaaga / Magac'} 
              className="w-full text-xs px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
            />
            <input 
              type="text" 
              required 
              placeholder={lang === 'en' ? 'Your Phone/WhatsApp' : 'Mobilkaaga'} 
              className="w-full text-xs px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
            />
          </div>
          <textarea 
            required 
            rows={3} 
            placeholder={lang === 'en' ? 'Your feedback or general question...' : 'Warbixin ama su\'aal ku saabsan adeegga...'} 
            className="w-full text-xs px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-amber-500"
          />
          <button 
            type="submit"
            className="w-full py-2 bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-sans font-bold text-xs rounded-lg transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Submit Support Message' : 'Gudbi Farriinta Caawinaada'}
          </button>
        </form>
      </div>
    </div>
  );
}

export function LandlordView({ lang, t }: ViewProps) {
  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4 px-2">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-sans font-bold tracking-tight text-slate-900 dark:text-white">
          {t.landlordTitle}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          {t.landlordSubtitle}
        </p>
        <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-2">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-slate-50 dark:bg-slate-700/50 rounded-full translate-x-8 -translate-y-8 pointer-events-none"></div>
          <h3 className="font-sans font-bold text-slate-800 dark:text-white text-base">
            {t.listStep1}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            {t.listStep1Desc}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-amber-50 dark:bg-slate-700/50 rounded-full translate-x-8 -translate-y-8 pointer-events-none"></div>
          <h3 className="font-sans font-bold text-amber-600 dark:text-amber-400 text-base">
            {t.listStep2}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            {t.listStep2Desc}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-50 dark:bg-slate-700/50 rounded-full translate-x-8 -translate-y-8 pointer-events-none"></div>
          <h3 className="font-sans font-bold text-emerald-600 dark:text-emerald-400 text-base">
            {t.listStep3}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
            {t.listStep3Desc}
          </p>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-md border border-slate-800 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto text-amber-400">
          <Building2 className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="font-sans font-bold text-lg text-white">
            {lang === 'en' ? 'Get Admin Pilot Pre-Access' : 'Hel Galitaanka Admin-ka Kumeelgaarka ah'}
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            {lang === 'en' 
              ? 'Are you an agent in Mogadishu or Hargeisa representing multiple properties? Register now for direct secure integration.' 
              : 'Ma tahay wakiil guri ee Muqdisho ama Hargeysa oo gacanta ku haya guryo badan? Is-diiwaangeli si aad toos ugu xidhato portal-ka.'}
          </p>
        </div>
        <button 
          onClick={() => alert(lang === 'en' ? 'Thank you for reaching out! Our agent acquisition desk will contact you via WhatsApp shortly.' : 'Waad ku mahadsan tahay nala soo xidhiidhkaaga! Kooxdayada wakiiladu waxay kuugu soo jawaabi doonaan dhowaan.')}
          className="px-6 py-2.5 bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-xl text-xs font-sans font-bold transition-transform cursor-pointer"
        >
          {t.listJoinBtn}
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-100 dark:border-slate-750 space-y-3">
        <h4 className="font-sans font-bold text-sm text-slate-800 dark:text-white flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-amber-500" />
          {lang === 'en' ? 'Frequently Asked Questions' : 'Su\'aalaha Badanaa la Isweydiiyo'}
        </h4>
        <div className="space-y-3 text-xs">
          <div className="group space-y-1">
            <h5 className="font-bold text-slate-800 dark:text-slate-200">
              {lang === 'en' ? 'Is posting rental listings free?' : 'Miyaa lacag la\'aan ah gelinta dukaamada ama guryaha?'}
            </h5>
            <p className="text-slate-500 dark:text-slate-400">
              {lang === 'en' 
                ? 'Yes, search queries and listing uploads on SomRent List basic plan remain completely free to benefit local Somalia communities.'
                : 'Haa, adeega raadinta iyo soo gelinta guryaha aasaasiga ah ee SomRent waa bilaash si loogu fududeeyo dadweynaha dhib dilaal.'}
            </p>
          </div>
          <div className="group space-y-1">
            <h5 className="font-bold text-slate-800 dark:text-slate-200">
              {lang === 'en' ? 'How do I upgrade to the centralized SomRent Admin flow?' : 'Aaway u gudbayaa nidaamka xaqiijinta sare ee SomRent Admin?'}
            </h5>
            <p className="text-slate-500 dark:text-slate-400">
              {lang === 'en' 
                ? 'Once we introduce SomRent Admin, agents will obtain custom dashboards to automatically sync properties and live application triggers via private API keys.'
                : 'Marka la hawlgeliyo SomRent Admin, dhammaan wakiiladu waxay heli doonaan dashboard gaar ah oo si toos ah ula wadaagi kara xogta barnaamijka API.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
