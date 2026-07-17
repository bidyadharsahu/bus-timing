export default function Footer() {
  return (
    <footer className="bg-surface-container-low dark:bg-inverse-surface border-t border-outline-variant dark:border-outline mt-auto w-full py-unit-3">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto gap-gutter py-12">
            <div className="flex flex-col gap-4 max-w-sm">
                <a href="/" className="font-headline-md text-headline-md text-on-surface flex items-center gap-2">
                    <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>directions_bus</span>
                    BusTiming.com
                </a>
                <p className="font-body-md text-body-md text-on-surface-variant">
                    Providing accurate, real-time bus schedules for Odisha state and intercity transit since 2024.
                </p>
                <div className="flex gap-4 mt-2">
                    <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">public</span>
                    </a>
                    <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">share</span>
                    </a>
                    <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">mail</span>
                    </a>
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
                <div className="flex flex-col gap-4">
                    <h3 className="font-label-lg text-label-lg text-on-surface uppercase tracking-wider">Company</h3>
                    <nav className="flex flex-col gap-2">
                        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">About Us</a>
                        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">Careers</a>
                        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">Terms of Service</a>
                    </nav>
                </div>
                <div className="flex flex-col gap-4">
                    <h3 className="font-label-lg text-label-lg text-on-surface uppercase tracking-wider">Support</h3>
                    <nav className="flex flex-col gap-2">
                        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">Help Center</a>
                        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">Contact Us</a>
                        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">Feedback</a>
                        <a href="#" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">FAQs</a>
                    </nav>
                </div>
            </div>
        </div>
        <div className="border-t border-outline-variant dark:border-outline">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                    © 2024 BusTiming.com. Accurate transit data for Odisha.
                </p>
                <div className="flex gap-6">
                    <a href="#" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors">Terms of Service</a>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Made with ❤️ in Odisha</span>
                </div>
            </div>
        </div>
    </footer>
  );
}
