'use client';

import { useEffect, useState, Suspense } from 'react';
import { useLanguage } from '../../lib/LanguageContext';
import { supabase } from '../../lib/supabaseClient';
import { useSearchParams } from 'next/navigation';

function ResultsContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const fromQuery = searchParams.get('from') || '';
  const toQuery = searchParams.get('to') || '';
  
  const [routes, setRoutes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRoutes() {
      setLoading(true);
      let query = supabase.from('routes').select(`
        *,
        buses (
            name,
            type,
            description
        )
      `);

      if (toQuery) {
          query = query.ilike('to_location', `%${toQuery}%`);
      }
      if (fromQuery) {
          query = query.ilike('from_location', `%${fromQuery}%`);
      }

      const { data, error } = await query;
      
      if (!error && data) {
          setRoutes(data);
      }
      setLoading(false);
    }
    
    fetchRoutes();
  }, [fromQuery, toQuery]);

  return (
    <div className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-unit-3 flex flex-col gap-unit-3 md:gap-desktop-margin mt-4">
        
        {/* Search & Filter Header */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-unit-3 md:p-margin-desktop flex flex-col gap-unit-3">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-unit-3">
                <div className="flex items-center gap-unit-3">
                    <a href="/" className="p-2 hover:bg-surface-container-high rounded-full transition-colors" aria-label="Go back">
                        <span className="material-symbols-outlined text-on-surface-variant">arrow_back</span>
                    </a>
                    <div>
                        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface flex items-center gap-2 capitalize">
                            {fromQuery || 'Anywhere'} 
                            <span className="material-symbols-outlined text-outline">arrow_forward</span>
                            {toQuery || 'Anywhere'}
                        </h1>
                        <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                            Today • {routes.length} Buses Available
                        </p>
                    </div>
                </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 mt-2 pt-unit-3 border-t border-outline-variant">
                <span className="font-label-lg text-label-lg text-on-surface-variant flex items-center h-8 mr-2">{t('filters')}</span>
                <button className="border border-outline-variant bg-surface-container-highest text-on-surface rounded-full px-4 py-1.5 font-label-sm text-label-sm hover:bg-surface-variant transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">wb_twilight</span>
                    {t('early_morning')}
                </button>
                <button className="border border-outline-variant bg-surface text-on-surface-variant rounded-full px-4 py-1.5 font-label-sm text-label-sm hover:bg-surface-variant transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">light_mode</span>
                    {t('afternoon')}
                </button>
                <button className="border border-outline-variant bg-surface text-on-surface-variant rounded-full px-4 py-1.5 font-label-sm text-label-sm hover:bg-surface-variant transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">dark_mode</span>
                    {t('night')}
                </button>
                 <button className="border border-outline-variant bg-surface text-on-surface-variant rounded-full px-4 py-1.5 font-label-sm text-label-sm hover:bg-surface-variant transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">directions_bus</span>
                    {t('osrtc_only')}
                </button>
            </div>
        </section>

        {/* Main Content Area: Results List + Sidebar */}
        <div className="flex flex-col md:flex-row gap-gutter">
            
            {/* Bus List */}
            <div className="flex-grow flex flex-col gap-unit-3 w-full">
                
                {loading ? (
                    <div className="text-center py-10 font-body-lg text-on-surface-variant">Loading buses...</div>
                ) : routes.length === 0 ? (
                    <div className="text-center py-10 font-body-lg text-on-surface-variant">No buses found for this route. Try Deogarh to Sambalpur.</div>
                ) : routes.map((route) => {
                    const bus = route.buses;
                    const sourcePrices = route.source_prices || {};
                    const sources = Object.entries(sourcePrices);
                    // Find cheapest
                    let cheapestSource = '';
                    let cheapestPrice = Infinity;
                    sources.forEach(([src, prc]) => {
                        if (prc as number < cheapestPrice) {
                            cheapestPrice = prc as number;
                            cheapestSource = src;
                        }
                    });

                    return (
                        <div key={route.id} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-unit-3 md:p-margin-mobile flex flex-col gap-unit-3 hover:border-primary-fixed-dim transition-colors relative overflow-hidden group">
                            
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2">
                                        {bus.name}
                                        <span className="bg-surface-container border border-outline-variant text-on-surface-variant px-2 py-0.5 rounded font-label-sm text-label-sm">{bus.type}</span>
                                    </h3>
                                    <p className="font-body-md text-body-md text-on-surface-variant">{bus.description}</p>
                                </div>
                                
                                {/* Fair Price UI */}
                                <div className="text-right mt-6 md:mt-0 bg-surface-container-low border border-outline-variant rounded-lg p-2 flex flex-col items-end">
                                    {cheapestSource && (
                                        <span className="font-label-sm text-label-sm text-green-700 bg-green-100 px-2 py-0.5 rounded mb-1 flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[12px]">sell</span> Cheapest on {cheapestSource}
                                        </span>
                                    )}
                                    <span className="font-headline-md text-headline-md text-on-surface block">₹{route.price}</span>
                                    
                                    <div className="flex gap-2 mt-2 pt-2 border-t border-outline-variant w-full justify-end opacity-80 text-sm">
                                        {sources.filter(([s]) => s !== cheapestSource).map(([src, prc]) => (
                                            <div key={src} className="flex flex-col text-right pl-2 border-l border-outline-variant first:border-0 first:pl-0">
                                                <span className="font-label-sm text-label-sm text-on-surface-variant">{src}</span>
                                                <span className="font-body-sm line-through text-outline">₹{prc as number}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 py-2">
                                <div className="text-center">
                                    <span className="font-display-time-mobile text-display-time-mobile text-primary block leading-none">{route.departure_time}</span>
                                    <span className="font-label-sm text-label-sm text-on-surface-variant">{route.from_point}</span>
                                </div>
                                
                                <div className="flex-grow flex flex-col items-center justify-center relative px-2">
                                    <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">{route.duration}</span>
                                    <div className="w-full border-t-2 border-dashed border-outline-variant relative">
                                        <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-outline-variant bg-surface-container-lowest px-1 text-[16px]">directions_bus</span>
                                    </div>
                                </div>

                                <div className="text-center">
                                    <span className="font-headline-lg-mobile text-headline-lg-mobile md:font-display-time-mobile md:text-display-time-mobile text-on-surface block leading-none">{route.arrival_time}</span>
                                    <span className="font-label-sm text-label-sm text-on-surface-variant">{route.to_point}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-2 border-t border-outline-variant mt-2">
                                <div className="flex gap-2">
                                    <span className="bg-surface-container-low border border-outline-variant text-on-surface-variant px-2 py-1 rounded font-label-sm text-label-sm flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[14px] text-green-600">verified</span> Verified Yesterday
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}

            </div>

            {/* Sidebar */}
            <aside className="w-full md:w-80 flex flex-col gap-unit-3 flex-shrink-0">
                {/* Contribute CTA Card */}
                <div className="bg-primary-fixed border border-outline-variant rounded-xl p-margin-mobile flex flex-col gap-unit-3 text-center items-center justify-center">
                    <span className="material-symbols-outlined text-[48px] text-primary mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
                    <h4 className="font-headline-md text-headline-md text-on-primary-fixed">{t('help_community')}</h4>
                    <p className="font-body-sm text-body-sm text-on-primary-fixed-variant">{t('help_improve_desc')}</p>
                    <a href="/contribute" className="w-full bg-primary text-on-primary hover:bg-surface-tint h-touch-target-min rounded-lg font-label-lg text-label-lg mt-2 transition-colors flex items-center justify-center">
                        {t('contribute')}
                    </a>
                </div>

                {/* Info Card */}
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-margin-mobile">
                    <h4 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant pb-2 mb-3">{t('route_info')}</h4>
                    <ul className="flex flex-col gap-2 font-body-md text-body-md text-on-surface-variant">
                        <li className="flex justify-between"><span>Distance:</span> <span className="font-medium text-on-surface">~90 km</span></li>
                        <li className="flex justify-between"><span>Avg. Duration:</span> <span className="font-medium text-on-surface">2 hr 10 min</span></li>
                    </ul>
                </div>
            </aside>
        </div>
    </div>
  );
}

export default function Results() {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
      <ResultsContent />
    </Suspense>
  );
}
