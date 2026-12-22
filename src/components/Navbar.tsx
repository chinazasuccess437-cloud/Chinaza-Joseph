import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, CalendarDays } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Network', href: '/network' },
  { label: 'Perspectives', href: '/perspectives' },
];

export function Navbar({ currentPath = '/' }: { currentPath?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = (href: string) => `relative py-2 transition-colors whitespace-nowrap group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8] rounded ${currentPath === href ? 'text-[#35D6E8]' : 'text-[#B8C5D6] hover:text-[#F1F5F9]'}`;

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled ? 'bg-[#090D14]/92 backdrop-blur-2xl border-b border-[#B8C5D6]/12 shadow-[0_12px_40px_-28px_rgba(0,0,0,0.9)]' : 'bg-[#090D14]/65 backdrop-blur-md border-b border-[#B8C5D6]/8'}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        <a href="/" className="flex items-center gap-3 font-display text-base sm:text-lg font-bold tracking-tight text-[#F1F5F9] hover:text-[#35D6E8] transition-colors whitespace-nowrap shrink-0">
          <span className="w-8 h-8 rounded-xl border border-[#35D6E8]/45 bg-[#35D6E8]/10 flex items-center justify-center text-xs text-[#35D6E8]">CJ</span>
          <span>Chinaza Joseph<span className="text-[#35D6E8]">.</span></span>
        </a>
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 text-[13px] font-semibold">
          {NAV_LINKS.map(item => <a key={item.href} href={item.href} aria-current={currentPath === item.href ? 'page' : undefined} className={linkClass(item.href)}>{item.label}<span aria-hidden="true" className={`absolute left-0 bottom-0 h-[2px] bg-[#35D6E8] transition-all duration-200 ${currentPath === item.href ? 'w-full' : 'w-0 group-hover:w-full'}`} /></a>)}
        </nav>
        <div className="flex items-center gap-3 shrink-0">
          <a href="https://cal.com/chinaza-joseph" target="_blank" rel="noopener noreferrer" aria-label="Book a call with Chinaza" title="Book a call" className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#35D6E8]/35 bg-[#35D6E8]/10 text-[#35D6E8] hover:bg-[#35D6E8]/20 hover:border-[#35D6E8]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8]">
            <CalendarDays className="w-4.5 h-4.5" aria-hidden="true" />
          </a>
          <a href="/contact" className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#071018] bg-[#35D6E8] hover:bg-[#69e5f1] rounded-xl transition-all shadow-[0_0_26px_-8px_rgba(53,214,232,0.7)]">Let's Connect <ArrowUpRight className="w-4 h-4" /></a>
          <button type="button" onClick={() => setMobileOpen(v => !v)} aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} className="lg:hidden p-2.5 rounded-xl border border-[#B8C5D6]/20 bg-[#101722] text-[#F1F5F9] hover:border-[#35D6E8]/50 transition-colors">{mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
        </div>
      </div>
      {mobileOpen && <nav aria-label="Mobile Navigation" className="lg:hidden bg-[#090D14]/98 backdrop-blur-2xl border-t border-[#B8C5D6]/10 border-b border-[#B8C5D6]/15 px-5 py-4 space-y-1">
        {NAV_LINKS.map(item => <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)} aria-current={currentPath === item.href ? 'page' : undefined} className={`block py-3 px-3 rounded-xl text-sm font-semibold transition-colors ${currentPath === item.href ? 'bg-[#35D6E8]/10 text-[#35D6E8]' : 'text-[#B8C5D6] hover:text-[#35D6E8] hover:bg-[#101722]'}`}>{item.label}</a>)}
        <a href="/contact" onClick={() => setMobileOpen(false)} className="flex items-center justify-between mt-3 px-4 py-3 rounded-xl bg-[#35D6E8] text-[#071018] text-sm font-bold">Let's Connect <ArrowUpRight className="w-4 h-4" /></a>
      </nav>}
    </header>
  );
}
