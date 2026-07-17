export default function Contribute() {
  return (
    <div className="flex-grow w-full max-w-2xl mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-16 flex flex-col items-center">
        
        <div className="w-full text-center mb-8">
            <span className="material-symbols-outlined text-[48px] text-primary mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>volunteer_activism</span>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-2">
                Help Us Improve
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
                Know a bus that isn't listed? Share the details to help daily commuters across Odisha.
            </p>
        </div>

        <div className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8">
            <form className="flex flex-col gap-6">
                
                {/* Bus Name / Provider */}
                <div className="flex flex-col gap-2">
                    <label className="font-label-lg text-label-lg text-on-surface">Bus Name / Provider</label>
                    <input type="text" placeholder="e.g. OSRTC, Jai Jagannath Travels" className="w-full bg-transparent border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-3 h-12 outline-none transition-colors" />
                </div>

                {/* Route */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                        <label className="font-label-lg text-label-lg text-on-surface">From</label>
                        <div className="relative flex items-center border border-outline-variant rounded-lg focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors">
                            <span className="material-symbols-outlined text-on-surface-variant pl-3">my_location</span>
                            <input type="text" placeholder="Start location" className="w-full bg-transparent border-none font-body-md text-body-md text-on-surface placeholder:text-outline focus:ring-0 px-3 h-12 outline-none" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-label-lg text-label-lg text-on-surface">To</label>
                        <div className="relative flex items-center border border-outline-variant rounded-lg focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors">
                            <span className="material-symbols-outlined text-primary pl-3" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                            <input type="text" placeholder="Destination" className="w-full bg-transparent border-none font-body-md text-body-md text-on-surface placeholder:text-outline focus:ring-0 px-3 h-12 outline-none" />
                        </div>
                    </div>
                </div>

                {/* Timing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                        <label className="font-label-lg text-label-lg text-on-surface">Departure Time</label>
                        <input type="time" className="w-full bg-transparent border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-3 h-12 outline-none transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-label-lg text-label-lg text-on-surface">Arrival Time (Optional)</label>
                        <input type="time" className="w-full bg-transparent border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-3 h-12 outline-none transition-colors" />
                    </div>
                </div>

                {/* Price */}
                <div className="flex flex-col gap-2">
                    <label className="font-label-lg text-label-lg text-on-surface">Ticket Price (₹)</label>
                    <input type="number" placeholder="e.g. 150" className="w-full bg-transparent border border-outline-variant rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary px-3 h-12 outline-none transition-colors" />
                </div>

                {/* Submit */}
                <button type="button" className="mt-4 w-full h-[56px] bg-primary text-on-primary font-headline-md text-headline-md rounded-lg flex items-center justify-center gap-2 hover:bg-surface-tint active:scale-[0.98] transition-all">
                    <span className="material-symbols-outlined text-[24px]">send</span>
                    Submit Contribution
                </button>
            </form>
        </div>
    </div>
  );
}
