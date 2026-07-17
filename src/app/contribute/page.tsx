'use client';

import { useState } from 'react';
import { useLanguage } from '../../lib/LanguageContext';
import { supabase } from '../../lib/supabaseClient';

export default function Contribute() {
  const { t } = useLanguage();
  const [provider, setProvider] = useState('');
  const [fromLoc, setFromLoc] = useState('');
  const [toLoc, setToLoc] = useState('');
  const [depTime, setDepTime] = useState('');
  const [arrTime, setArrTime] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!provider || !fromLoc || !toLoc || !depTime || !price) {
        alert("Please fill all required fields.");
        return;
    }
    
    setStatus('submitting');
    
    const { error } = await supabase
        .from('contributions')
        .insert([
            { provider, from_loc: fromLoc, to_loc: toLoc, departure: depTime, arrival: arrTime, price: parseInt(price, 10) }
        ]);

    if (error) {
        console.error(error);
        setStatus('error');
    } else {
        setStatus('success');
        setProvider(''); setFromLoc(''); setToLoc(''); setDepTime(''); setArrTime(''); setPrice('');
    }
  };

  return (
    <div className="flex-grow w-full max-w-2xl mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-16 flex flex-col items-center">
        
        <div className="w-full text-center mb-8">
            <span className="material-symbols-outlined text-[48px] text-primary mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-2">
                {t('help_improve')}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
                {t('help_improve_desc')}
            </p>
        </div>

        <div className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8">
            
            {status === 'success' && (
                <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg flex items-center gap-2">
                    <span className="material-symbols-outlined">check_circle</span>
                    Thank you! Your contribution has been submitted for review.
                </div>
            )}
            
            {status === 'error' && (
                <div className="mb-6 p-4 bg-red-100 text-red-800 rounded-lg flex items-center gap-2">
                    <span className="material-symbols-outlined">error</span>
                    Something went wrong. Please try again.
                </div>
            )}

            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                
                {/* Bus Name / Provider */}
                <div className="flex flex-col gap-2">
                    <label className="font-label-lg text-label-lg text-on-surface">{t('bus_name')} *</label>
                    <input type="text" required value={provider} onChange={e=>setProvider(e.target.value)} placeholder="e.g. OSRTC, Jai Jagannath Travels" className="w-full bg-transparent border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-3 h-12 outline-none transition-colors" />
                </div>

                {/* Route */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                        <label className="font-label-lg text-label-lg text-on-surface">{t('from')} *</label>
                        <div className="relative flex items-center border border-outline-variant rounded-lg focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors">
                            <span className="material-symbols-outlined text-on-surface-variant pl-3">my_location</span>
                            <input type="text" required value={fromLoc} onChange={e=>setFromLoc(e.target.value)} placeholder="Start location" className="w-full bg-transparent border-none font-body-md text-body-md text-on-surface placeholder:text-outline focus:ring-0 px-3 h-12 outline-none" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-label-lg text-label-lg text-on-surface">{t('to')} *</label>
                        <div className="relative flex items-center border border-outline-variant rounded-lg focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors">
                            <span className="material-symbols-outlined text-primary pl-3" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                            <input type="text" required value={toLoc} onChange={e=>setToLoc(e.target.value)} placeholder="Destination" className="w-full bg-transparent border-none font-body-md text-body-md text-on-surface placeholder:text-outline focus:ring-0 px-3 h-12 outline-none" />
                        </div>
                    </div>
                </div>

                {/* Timing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                        <label className="font-label-lg text-label-lg text-on-surface">{t('departure_time')} *</label>
                        <input type="time" required value={depTime} onChange={e=>setDepTime(e.target.value)} className="w-full bg-transparent border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-3 h-12 outline-none transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-label-lg text-label-lg text-on-surface">{t('arrival_time')}</label>
                        <input type="time" value={arrTime} onChange={e=>setArrTime(e.target.value)} className="w-full bg-transparent border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-3 h-12 outline-none transition-colors" />
                    </div>
                </div>

                {/* Price */}
                <div className="flex flex-col gap-2">
                    <label className="font-label-lg text-label-lg text-on-surface">{t('ticket_price')} *</label>
                    <input type="number" required value={price} onChange={e=>setPrice(e.target.value)} placeholder="e.g. 150" className="w-full bg-transparent border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-3 h-12 outline-none transition-colors" />
                </div>

                {/* Submit */}
                <button type="submit" disabled={status === 'submitting'} className="mt-4 w-full h-[56px] bg-primary text-on-primary font-headline-md text-headline-md rounded-lg flex items-center justify-center gap-2 hover:bg-surface-tint active:scale-[0.98] transition-all disabled:opacity-50">
                    {status === 'submitting' ? (
                         <span className="material-symbols-outlined text-[24px] animate-spin">refresh</span>
                    ) : (
                         <span className="material-symbols-outlined text-[24px]">send</span>
                    )}
                    {t('submit_contribution')}
                </button>
            </form>
        </div>
    </div>
  );
}
