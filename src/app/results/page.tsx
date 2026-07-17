export default function Results() {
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
                        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface flex items-center gap-2">
                            Deogarh
                            <span className="material-symbols-outlined text-outline">arrow_forward</span>
                            Sambalpur
                        </h1>
                        <p className="font-body-md text-body-md text-on-surface-variant mt-1">Thursday, Oct 24 • 14 Buses Available</p>
                    </div>
                </div>
                <div className="w-full md:w-auto">
                    <button className="w-full md:w-auto border border-outline-variant hover:bg-surface-container-high text-on-surface px-4 h-touch-target-min rounded-lg font-label-lg text-label-lg flex items-center justify-center gap-2 transition-colors">
                        <span className="material-symbols-outlined">calendar_today</span>
                        Modify Date
                    </button>
                </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 mt-2 pt-unit-3 border-t border-outline-variant">
                <span className="font-label-lg text-label-lg text-on-surface-variant flex items-center h-8 mr-2">Filters:</span>
                <button className="border border-outline-variant bg-surface-container-highest text-on-surface rounded-full px-4 py-1.5 font-label-sm text-label-sm hover:bg-surface-variant transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">wb_twilight</span>
                    Early Morning (5am - 9am)
                </button>
                <button className="border border-outline-variant bg-surface text-on-surface-variant rounded-full px-4 py-1.5 font-label-sm text-label-sm hover:bg-surface-variant transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">light_mode</span>
                    Afternoon (12pm - 4pm)
                </button>
                <button className="border border-outline-variant bg-surface text-on-surface-variant rounded-full px-4 py-1.5 font-label-sm text-label-sm hover:bg-surface-variant transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">dark_mode</span>
                    Night (8pm - 12am)
                </button>
                 <button className="border border-outline-variant bg-surface text-on-surface-variant rounded-full px-4 py-1.5 font-label-sm text-label-sm hover:bg-surface-variant transition-colors flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">directions_bus</span>
                    OSRTC Only
                </button>
            </div>
        </section>

        {/* Main Content Area: Results List + Sidebar */}
        <div className="flex flex-col md:flex-row gap-gutter">
            
            {/* Bus List */}
            <div className="flex-grow flex flex-col gap-unit-3 w-full">
                
                {/* Card 1 (OSRTC) with Fair Price Comparison */}
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-unit-3 md:p-margin-mobile flex flex-col gap-unit-3 hover:border-primary-fixed-dim transition-colors relative overflow-hidden group">
                    <div className="absolute top-0 right-0 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-bl-lg font-label-sm text-label-sm font-bold flex items-center gap-1 z-10">
                        <span className="material-symbols-outlined text-[14px]">bolt</span> Fast Filling
                    </div>
                    
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2">
                                OSRTC Express
                                <span className="bg-surface-container border border-outline-variant text-on-surface-variant px-2 py-0.5 rounded font-label-sm text-label-sm">Govt</span>
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">Non-AC Seater (2+2)</p>
                        </div>
                        
                        {/* Fair Price UI */}
                        <div className="text-right mt-6 md:mt-0 bg-surface-container-low border border-outline-variant rounded-lg p-2 flex flex-col items-end">
                            <span className="font-label-sm text-label-sm text-green-700 bg-green-100 px-2 py-0.5 rounded mb-1 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[12px]">sell</span> Cheapest on OSRTC
                            </span>
                            <span className="font-headline-md text-headline-md text-on-surface block">₹120</span>
                            
                            <div className="flex gap-2 mt-2 pt-2 border-t border-outline-variant w-full justify-end opacity-80 text-sm">
                                <div className="flex flex-col text-right">
                                    <span className="font-label-sm text-label-sm text-on-surface-variant">RedBus</span>
                                    <span className="font-body-sm line-through text-outline">₹140</span>
                                </div>
                                <div className="flex flex-col text-right pl-2 border-l border-outline-variant">
                                    <span className="font-label-sm text-label-sm text-on-surface-variant">MakeMyTrip</span>
                                    <span className="font-body-sm line-through text-outline">₹150</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 py-2">
                        <div className="text-center">
                            <span className="font-display-time-mobile text-display-time-mobile text-primary block leading-none">06:30</span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Deogarh Bus Stand</span>
                        </div>
                        
                        <div className="flex-grow flex flex-col items-center justify-center relative px-2">
                            <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">2h 15m</span>
                            <div className="w-full border-t-2 border-dashed border-outline-variant relative">
                                <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-outline-variant bg-surface-container-lowest px-1 text-[16px]">directions_bus</span>
                            </div>
                        </div>

                        <div className="text-center">
                            <span className="font-headline-lg-mobile text-headline-lg-mobile md:font-display-time-mobile md:text-display-time-mobile text-on-surface block leading-none">08:45</span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Ainthapali, Sambalpur</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-outline-variant mt-2">
                        <div className="flex gap-2">
                            <span className="bg-surface-container-low border border-outline-variant text-on-surface-variant px-2 py-1 rounded font-label-sm text-label-sm flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px] text-green-600">verified</span> Verified Yesterday
                            </span>
                        </div>
                        <button className="text-primary font-label-lg text-label-lg hover:underline flex items-center gap-1">
                            Report Issue <span className="material-symbols-outlined text-[16px]">flag</span>
                        </button>
                    </div>
                </div>

                {/* Card 2 (Private) with Fair Price Comparison */}
                 <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-unit-3 md:p-margin-mobile flex flex-col gap-unit-3 hover:border-primary-fixed-dim transition-colors relative overflow-hidden group">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2">
                                Jai Jagannath Travels
                                <span className="bg-surface-container border border-outline-variant text-on-surface-variant px-2 py-0.5 rounded font-label-sm text-label-sm">Private</span>
                            </h3>
                            <p className="font-body-md text-body-md text-on-surface-variant">AC Sleeper (2+1)</p>
                        </div>
                        
                        {/* Fair Price UI */}
                        <div className="text-right mt-6 md:mt-0 bg-surface-container-low border border-outline-variant rounded-lg p-2 flex flex-col items-end">
                            <span className="font-label-sm text-label-sm text-green-700 bg-green-100 px-2 py-0.5 rounded mb-1 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[12px]">sell</span> Cheapest on OdBus
                            </span>
                            <span className="font-headline-md text-headline-md text-on-surface block">₹250</span>
                            
                            <div className="flex gap-2 mt-2 pt-2 border-t border-outline-variant w-full justify-end opacity-80 text-sm">
                                <div className="flex flex-col text-right">
                                    <span className="font-label-sm text-label-sm text-on-surface-variant">RedBus</span>
                                    <span className="font-body-sm line-through text-outline">₹280</span>
                                </div>
                                <div className="flex flex-col text-right pl-2 border-l border-outline-variant">
                                    <span className="font-label-sm text-label-sm text-on-surface-variant">Direct</span>
                                    <span className="font-body-sm line-through text-outline">₹260</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 py-2">
                        <div className="text-center">
                            <span className="font-display-time-mobile text-display-time-mobile text-on-surface block leading-none">09:00</span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Deogarh By-pass</span>
                        </div>
                        
                        <div className="flex-grow flex flex-col items-center justify-center relative px-2">
                            <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">2h 00m</span>
                            <div className="w-full border-t-2 border-dashed border-outline-variant relative">
                                <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-outline-variant bg-surface-container-lowest px-1 text-[16px]">directions_bus</span>
                            </div>
                        </div>

                        <div className="text-center">
                            <span className="font-headline-lg-mobile text-headline-lg-mobile md:font-display-time-mobile md:text-display-time-mobile text-on-surface block leading-none">11:00</span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Ainthapali, Sambalpur</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-outline-variant mt-2">
                        <div className="flex gap-2">
                             <span className="bg-surface-container-low border border-outline-variant text-on-surface-variant px-2 py-1 rounded font-label-sm text-label-sm flex items-center gap-1">
                                <span className="material-symbols-outlined text-[14px]">info</span> Unverified
                            </span>
                        </div>
                        <button className="text-primary font-label-lg text-label-lg hover:underline flex items-center gap-1">
                            Update Time <span className="material-symbols-outlined text-[16px]">edit</span>
                        </button>
                    </div>
                </div>

            </div>

            {/* Sidebar */}
            <aside className="w-full md:w-80 flex flex-col gap-unit-3 flex-shrink-0">
                {/* Contribute CTA Card */}
                <div className="bg-primary-fixed border border-outline-variant rounded-xl p-margin-mobile flex flex-col gap-unit-3 text-center items-center justify-center">
                    <span className="material-symbols-outlined text-[48px] text-primary mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
                    <h4 className="font-headline-md text-headline-md text-on-primary-fixed">Help the Community</h4>
                    <p className="font-body-sm text-body-sm text-on-primary-fixed-variant">Bus timings change often. If you know a bus that isn't listed here, please contribute to keep our data accurate.</p>
                    <a href="/contribute" className="w-full bg-primary text-on-primary hover:bg-surface-tint h-touch-target-min rounded-lg font-label-lg text-label-lg mt-2 transition-colors flex items-center justify-center">
                        Add New Bus Route
                    </a>
                </div>

                {/* Info Card */}
                <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-margin-mobile">
                    <h4 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant pb-2 mb-3">Route Info</h4>
                    <ul className="flex flex-col gap-2 font-body-md text-body-md text-on-surface-variant">
                        <li className="flex justify-between"><span>Distance:</span> <span className="font-medium text-on-surface">~90 km</span></li>
                        <li className="flex justify-between"><span>Avg. Duration:</span> <span className="font-medium text-on-surface">2 hr 10 min</span></li>
                        <li className="flex justify-between"><span>First Bus:</span> <span className="font-medium text-on-surface">06:30 AM</span></li>
                        <li className="flex justify-between"><span>Last Bus:</span> <span className="font-medium text-on-surface">08:00 PM</span></li>
                    </ul>
                </div>
            </aside>
        </div>
    </div>
  );
}
