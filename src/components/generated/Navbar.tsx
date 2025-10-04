import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Menu, X, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
type Option = {
  label: string;
  value: string;
};
type Selector = {
  id: string;
  label: string;
  options: Option[];
  value?: string;
};
const useOutsideClose = (refs: React.RefObject<HTMLElement>[], onClose: () => void) => {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!refs.some(r => r.current?.contains(t))) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [refs, onClose]);
};
const baseSelectors: Selector[] = [{
  id: 'products',
  label: 'Products',
  options: [{
    label: 'Payments Suite',
    value: 'payments'
  }, {
    label: 'Subscriptions',
    value: 'subscriptions'
  }, {
    label: 'Invoicing',
    value: 'invoicing'
  }, {
    label: 'Checkout Links',
    value: 'checkout-links'
  }]
}, {
  id: 'solutions',
  label: 'Solutions',
  options: [{
    label: 'SaaS Billing',
    value: 'saas-billing'
  }, {
    label: 'Marketplaces',
    value: 'marketplaces'
  }, {
    label: 'Platforms',
    value: 'platforms'
  }, {
    label: 'POS & Retail',
    value: 'pos-retail'
  }]
}, {
  id: 'resources',
  label: 'Resources',
  options: [{
    label: 'Docs & API',
    value: 'docs-api'
  }, {
    label: 'Implementation Guides',
    value: 'guides'
  }, {
    label: 'Status & Uptime',
    value: 'status'
  }, {
    label: 'Release Notes',
    value: 'release-notes'
  }]
}, {
  id: 'company',
  label: 'Company',
  options: [{
    label: 'About Us',
    value: 'about'
  }, {
    label: 'Careers',
    value: 'careers'
  }, {
    label: 'Contact Sales',
    value: 'contact-sales'
  }]
}];

// @component: Navbar
export const Navbar = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectors, setSelectors] = useState<Selector[]>(baseSelectors);
  const ids = selectors.map(() => useId());
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuRefs = useRef<(HTMLDivElement | null)[]>([]);
  useOutsideClose([{
    current: document.body as unknown as HTMLElement
  }], () => setOpenId(null));
  const selectOption = (sid: string, opt: Option) => {
    setSelectors(prev => prev.map(s => s.id === sid ? {
      ...s,
      value: opt.value
    } : s));
    setOpenId(null);
  };
  const keyToggle = (e: React.KeyboardEvent, id: string, idx: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpenId(p => p === id ? null : id);
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpenId(id);
      setTimeout(() => menuRefs.current[idx]?.querySelector<HTMLButtonElement>('button')?.focus(), 0);
    }
    if (e.key === 'Escape') setOpenId(null);
  };
  const SelectorItem = (s: Selector, i: number) => {
    const expanded = openId === s.id;
    const label = s.value ? s.options.find(o => o.value === s.value)?.label : s.label;
    return <div className="relative" key={s.id} onMouseEnter={() => setOpenId(s.id)} onMouseLeave={() => setOpenId(null)} data-magicpath-id="0" data-magicpath-path="Navbar.tsx">
        <button ref={el => {
        btnRefs.current[i] = el;
      }} aria-haspopup="menu" aria-expanded={expanded} aria-controls={`menu-${ids[i]}`} onClick={() => setOpenId(p => p === s.id ? null : s.id)} onKeyDown={e => keyToggle(e, s.id, i)} className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-ring" data-magicpath-id="1" data-magicpath-path="Navbar.tsx">
          <span data-magicpath-id="2" data-magicpath-path="Navbar.tsx">{label}</span>
          {expanded ? <ChevronUp className="size-4" data-magicpath-id="3" data-magicpath-path="Navbar.tsx" /> : <ChevronDown className="size-4" data-magicpath-id="4" data-magicpath-path="Navbar.tsx" />}
        </button>
        <AnimatePresence data-magicpath-id="5" data-magicpath-path="Navbar.tsx">
          {expanded && <motion.div ref={el => {
          menuRefs.current[i] = el;
        }} id={`menu-${ids[i]}`} role="menu" initial={{
          opacity: 0,
          y: 6,
          scale: 0.98
        }} animate={{
          opacity: 1,
          y: 10,
          scale: 1
        }} exit={{
          opacity: 0,
          y: 6,
          scale: 0.98
        }} transition={{
          duration: 0.16
        }} className="absolute left-1/2 -translate-x-1/2 mt-2 w-[560px] max-w-[90vw] rounded-xl border bg-popover shadow-xl z-50" data-magicpath-id="6" data-magicpath-path="Navbar.tsx">
              <section className="p-5" data-magicpath-id="7" data-magicpath-path="Navbar.tsx">
                <header className="mb-4" data-magicpath-id="8" data-magicpath-path="Navbar.tsx">
                  <h3 className="text-sm font-semibold flex items-center gap-2" data-magicpath-id="9" data-magicpath-path="Navbar.tsx">
                    <span data-magicpath-id="10" data-magicpath-path="Navbar.tsx">{s.id === 'products' ? 'Products' : s.id === 'solutions' ? 'Solutions' : s.id === 'resources' ? 'Resources' : 'Company'}</span>
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1" data-magicpath-id="11" data-magicpath-path="Navbar.tsx">
                    {s.id === 'products' && 'Build revenue with modern payments and billing.'}
                    {s.id === 'solutions' && 'Use case driven solutions tailored for your business model.'}
                    {s.id === 'resources' && 'Everything you need to build, ship, and scale securely.'}
                    {s.id === 'company' && 'Get to know us and explore opportunities.'}
                  </p>
                </header>
                <div className="grid grid-cols-2 gap-6" data-magicpath-id="12" data-magicpath-path="Navbar.tsx">
                  <div data-magicpath-id="13" data-magicpath-path="Navbar.tsx">
                    <h4 className="text-[11px] font-semibold tracking-wide text-muted-foreground mb-2" data-magicpath-id="14" data-magicpath-path="Navbar.tsx">
                      {s.id === 'products' ? 'PAYMENTS' : s.id === 'solutions' ? 'BY USE CASE' : s.id === 'resources' ? 'LEARN' : 'ABOUT'}
                    </h4>
                    <ul className="space-y-2" data-magicpath-id="15" data-magicpath-path="Navbar.tsx">
                      {(s.id === 'company' ? baseSelectors[3].options : s.options).slice(0, 3).map(opt => <li key={`${s.id}-col1-${opt.value}`} data-magicpath-id="16" data-magicpath-path="Navbar.tsx">
                          <button onClick={() => selectOption(s.id, opt)} className="w-full text-left text-sm px-0 py-1 rounded hover:text-primary" data-magicpath-id="17" data-magicpath-path="Navbar.tsx">
                            <span data-magicpath-id="18" data-magicpath-path="Navbar.tsx">{opt.label}</span>
                          </button>
                        </li>)}
                    </ul>
                  </div>
                  <div data-magicpath-id="19" data-magicpath-path="Navbar.tsx">
                    <h4 className="text-[11px] font-semibold tracking-wide text-muted-foreground mb-2" data-magicpath-id="20" data-magicpath-path="Navbar.tsx">
                      {s.id === 'products' ? 'BILLING' : s.id === 'solutions' ? 'INDUSTRIES' : s.id === 'resources' ? 'DEVELOPER' : 'CONNECT'}
                    </h4>
                    <ul className="space-y-2" data-magicpath-id="21" data-magicpath-path="Navbar.tsx">
                      {(s.id === 'company' ? baseSelectors[3].options : s.options).slice(1, 5).map(opt => <li key={`${s.id}-col2-${opt.value}`} data-magicpath-id="22" data-magicpath-path="Navbar.tsx">
                          <button onClick={() => selectOption(s.id, opt)} className="w-full text-left text-sm px-0 py-1 rounded hover:text-primary" data-magicpath-id="23" data-magicpath-path="Navbar.tsx">
                            <span data-magicpath-id="24" data-magicpath-path="Navbar.tsx">{opt.label}</span>
                          </button>
                        </li>)}
                    </ul>
                  </div>
                </div>
              </section>
              <footer className="grid grid-cols-2 gap-2 border-t bg-secondary/50 p-3 rounded-b-xl" data-magicpath-id="25" data-magicpath-path="Navbar.tsx">
                {(s.id === 'resources' ? baseSelectors[2].options : s.options).slice(0, 2).map(opt => <button key={`${s.id}-ft-${opt.value}`} onClick={() => selectOption(s.id, opt)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-secondary" data-magicpath-id="26" data-magicpath-path="Navbar.tsx">
                    <span data-magicpath-id="27" data-magicpath-path="Navbar.tsx">{opt.label}</span>
                  </button>)}
              </footer>
            </motion.div>}
        </AnimatePresence>
      </div>;
  };

  // @return
  return <nav className="w-full border-b bg-background" data-magicpath-id="28" data-magicpath-path="Navbar.tsx">
      <div className="mx-auto max-w-7xl px-4" data-magicpath-id="29" data-magicpath-path="Navbar.tsx">
        <div className="h-14 flex items-center justify-between gap-4" data-magicpath-id="30" data-magicpath-path="Navbar.tsx">
          <a href="#" className="flex items-center gap-2" data-magicpath-id="31" data-magicpath-path="Navbar.tsx">
            <Rocket className="size-5 text-primary" data-magicpath-id="32" data-magicpath-path="Navbar.tsx" />
            <span className="font-semibold" data-magicpath-id="33" data-magicpath-path="Navbar.tsx">Acme</span>
          </a>

          <div className="hidden md:flex items-center gap-1" data-magicpath-id="34" data-magicpath-path="Navbar.tsx">
            {selectors.map(SelectorItem)}
          </div>

          <div className="flex items-center gap-2" data-magicpath-id="35" data-magicpath-path="Navbar.tsx">
            <button className="hidden md:inline-flex px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring" data-magicpath-id="36" data-magicpath-path="Navbar.tsx">
              Get Started
            </button>
            <button className="md:hidden inline-flex p-2 rounded-md hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-ring" aria-label="Toggle menu" onClick={() => setMobileOpen(v => !v)} data-magicpath-id="37" data-magicpath-path="Navbar.tsx">
              {mobileOpen ? <X className="size-5" data-magicpath-id="38" data-magicpath-path="Navbar.tsx" /> : <Menu className="size-5" data-magicpath-id="39" data-magicpath-path="Navbar.tsx" />}
            </button>
          </div>
        </div>

        <AnimatePresence data-magicpath-id="40" data-magicpath-path="Navbar.tsx">
          {mobileOpen && <motion.div initial={{
          height: 0,
          opacity: 0
        }} animate={{
          height: 'auto',
          opacity: 1
        }} exit={{
          height: 0,
          opacity: 0
        }} transition={{
          duration: 0.18
        }} className="md:hidden overflow-hidden" data-magicpath-id="41" data-magicpath-path="Navbar.tsx">
              <div className="py-2 border-t" data-magicpath-id="42" data-magicpath-path="Navbar.tsx">
                <div className="flex flex-col" data-magicpath-id="43" data-magicpath-path="Navbar.tsx">
                  {selectors.map((s, i) => <details key={s.id} open={openId === s.id} onToggle={e => setOpenId((e.target as HTMLDetailsElement).open ? s.id : null)} className="group" data-magicpath-id="44" data-magicpath-path="Navbar.tsx">
                      <summary className="list-none cursor-pointer select-none px-2 py-2 flex items-center justify-between hover:bg-muted/60 rounded-md" data-magicpath-id="45" data-magicpath-path="Navbar.tsx">
                        <span className="text-sm font-medium" data-magicpath-id="46" data-magicpath-path="Navbar.tsx">
                          {s.value ? s.options.find(o => o.value === s.value)?.label : s.label}
                        </span>
                        <ChevronDown className="size-4 transition-transform group-open:rotate-180" data-magicpath-id="47" data-magicpath-path="Navbar.tsx" />
                      </summary>
                      <div className="pl-2 py-1" data-magicpath-id="48" data-magicpath-path="Navbar.tsx">
                        {s.options.map(opt => <button key={opt.value} onClick={() => selectOption(s.id, opt)} className="w-full text-left text-sm px-2 py-2 rounded-md hover:bg-muted/70" data-magicpath-id="49" data-magicpath-path="Navbar.tsx">
                            {opt.label}
                          </button>)}
                      </div>
                    </details>)}
                  <button className="mt-2 px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium text-left" data-magicpath-id="50" data-magicpath-path="Navbar.tsx">
                    Get Started
                  </button>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>
    </nav>;
};