export default function Home() {
  return (
    <div className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-8 md:pt-16 pb-12 flex flex-col items-center">
        {/* Hero Section */}
        <div className="w-full text-center mb-10">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-4">
                Find Your Bus. <span className="text-primary">Instantly.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto flex items-center justify-center gap-2">
                Accurate schedules for Odisha state and intercity routes.
                <span className="inline-flex items-center gap-1 bg-surface-container-high px-2 py-1 rounded-full text-label-sm font-label-sm text-tertiary">
                    <span className="material-symbols-outlined text-[14px]">bolt</span> No login required
                </span>
            </p>
        </div>

        {/* Central Search Card */}
        <div className="w-full max-w-2xl bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 relative">
            
            {/* Floating Language Switcher for Mobile */}
            <div className="md:hidden absolute top-4 right-4 bg-surface-container-low rounded-lg px-2 py-1 border border-outline-variant flex items-center">
                 <span className="material-symbols-outlined text-[16px] text-on-surface-variant mr-1">language</span>
                 <select className="bg-transparent border-none text-label-sm font-label-sm focus:ring-0 p-0 pr-4 text-on-surface-variant">
                    <option>EN</option>
                    <option>OD</option>
                    <option>HI</option>
                </select>
            </div>

            {/* Search Form */}
            <div className="flex flex-col gap-4 relative mt-2 md:mt-0">
                
                {/* From Input */}
                <div className="relative flex items-center border-b border-outline-variant pb-2 focus-within:border-primary transition-colors">
                    <span className="material-symbols-outlined text-on-surface-variant pl-2">my_location</span>
                    <input type="text" placeholder="From: Pincode, Village, Town, or Area" className="w-full bg-transparent border-none font-body-lg text-body-lg text-on-surface placeholder:text-outline focus:ring-0 px-3 h-12 outline-none" />
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-colors focus:outline-none rounded-full hover:bg-surface-container-low flex-shrink-0" aria-label="Voice Input">
                        <span className="material-symbols-outlined">mic</span>
                    </button>
                </div>

                {/* Swap Button (Visual decoration) */}
                <div className="absolute left-6 top-1/2 -translate-y-1/2 z-10 hidden md:block text-outline-variant">
                    <span className="material-symbols-outlined text-sm">swap_vert</span>
                </div>

                {/* To Input */}
                <div className="relative flex items-center border-b border-outline-variant pb-2 focus-within:border-primary transition-colors">
                    <span className="material-symbols-outlined text-primary pl-2" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                    <input type="text" placeholder="To: Pincode, Village, Town, or Area" className="w-full bg-transparent border-none font-body-lg text-body-lg text-on-surface placeholder:text-outline focus:ring-0 px-3 h-12 outline-none" />
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-colors focus:outline-none rounded-full hover:bg-surface-container-low flex-shrink-0" aria-label="Voice Input">
                        <span className="material-symbols-outlined">mic</span>
                    </button>
                </div>

                {/* Search Action */}
                <a href="/results" className="mt-4 w-full h-[56px] bg-primary text-on-primary font-headline-md text-headline-md rounded-lg flex items-center justify-center gap-2 hover:bg-surface-tint active:scale-[0.98] transition-all">
                    <span className="material-symbols-outlined text-[24px]">search</span>
                    Find Bus
                </a>
            </div>
        </div>

        {/* Quick Links (SEO focus) */}
        <div className="w-full max-w-3xl mt-12">
            <h2 className="font-label-lg text-label-lg text-on-surface-variant mb-4 uppercase tracking-wider text-center md:text-left">Popular Destinations</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <a href="/results?to=Deogarh" className="flex flex-col items-center justify-center p-4 bg-surface-container-low hover:bg-surface-container-high transition-colors border border-outline-variant rounded-lg text-center gap-2 cursor-pointer group">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">location_city</span>
                    <span className="font-body-md text-body-md text-on-surface font-medium">Deogarh</span>
                </a>
                <a href="/results?to=Sambalpur" className="flex flex-col items-center justify-center p-4 bg-surface-container-low hover:bg-surface-container-high transition-colors border border-outline-variant rounded-lg text-center gap-2 cursor-pointer group">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">temple_hindu</span>
                    <span className="font-body-md text-body-md text-on-surface font-medium">Sambalpur</span>
                </a>
                <a href="/results?to=Rourkela" className="flex flex-col items-center justify-center p-4 bg-surface-container-low hover:bg-surface-container-high transition-colors border border-outline-variant rounded-lg text-center gap-2 cursor-pointer group">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">factory</span>
                    <span className="font-body-md text-body-md text-on-surface font-medium">Rourkela</span>
                </a>
                <a href="/results?to=Bhubaneswar" className="flex flex-col items-center justify-center p-4 bg-surface-container-low hover:bg-surface-container-high transition-colors border border-outline-variant rounded-lg text-center gap-2 cursor-pointer group">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">flight_takeoff</span>
                    <span className="font-body-md text-body-md text-on-surface font-medium">Bhubaneswar</span>
                </a>
            </div>
        </div>
    </div>
  );
}
