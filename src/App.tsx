import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CONFIG } from './config/shopConfig';
import {
  OrderSlipData,
  OrderStatus,
  PLAN_LIMITS,
  ShopConfig,
  TrackerEntry,
} from './types';
import { TrustHeader } from './components/TrustHeader';
import { MiniCatalog } from './components/MiniCatalog';
import { AdminPanel } from './components/AdminPanel';
import { buildWhatsAppUrl } from './utils/whatsapp';

const CONFIG_STORAGE_KEY = 'wa_first_nagaland_config_v1';
const TRACKER_STORAGE_KEY = 'wa_first_nagaland_tracker_v1';

function isAdminPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

function loadStoredConfig(): ShopConfig {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return CONFIG;
    const parsed = JSON.parse(raw) as Partial<ShopConfig>;
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.items)) {
      return CONFIG;
    }
    return {
      ...CONFIG,
      ...parsed,
      // Always lock plan & limit to shopConfig.ts so localStorage edits cannot unlock higher plans
      plan: CONFIG.plan,
      product_limit: PLAN_LIMITS[CONFIG.plan],
      items: parsed.items,
    };
  } catch {
    return CONFIG;
  }
}

const DEFAULT_TRACKER_ENTRIES: TrackerEntry[] = [
  {
    id: 'demo-1',
    buyer_name: 'Keviletuo',
    item_name: 'Raja Mircha Pickle',
    qty: 2,
    payment_mode: 'COD',
    delivery_date: '',
    status: 'CONFIRMED',
    note: 'PR Hill drop',
    updated_at: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    buyer_name: 'Imkongla',
    item_name: 'Wild Forest Honey',
    qty: 1,
    payment_mode: 'Advance',
    delivery_date: '',
    status: 'INTERESTED',
    note: 'Asked about courier',
    updated_at: new Date().toISOString(),
  },
];

function loadStoredTracker(): TrackerEntry[] {
  try {
    const raw = localStorage.getItem(TRACKER_STORAGE_KEY);
    if (!raw) return DEFAULT_TRACKER_ENTRIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TrackerEntry[]) : DEFAULT_TRACKER_ENTRIES;
  } catch {
    return DEFAULT_TRACKER_ENTRIES;
  }
}

function getDefaultDeliveryDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [config, setConfig] = useState<ShopConfig>(() => loadStoredConfig());
  const [trackerEntries, setTrackerEntries] = useState<TrackerEntry[]>(() => loadStoredTracker());
  const [slipData, setSlipData] = useState<OrderSlipData>(() => ({
    buyer_name: '',
    item_id: config.items[0]?.id || '',
    qty: 1,
    payment_mode: 'COD',
    delivery_date: getDefaultDeliveryDate(),
  }));

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = isAdminPath(pathname)
      ? `Admin — ${config.shop_name}`
      : `${config.shop_name} — ${config.town}`;
  }, [config.shop_name, config.town, pathname]);

  useEffect(() => {
    try {
      localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(trackerEntries));
    } catch {
      // Storage unavailable
    }
  }, [trackerEntries]);

  const navigateTo = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setPathname(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveConfig = (next: ShopConfig) => {
    setConfig(next);
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable
    }
  };

  const handleResetConfig = () => {
    setConfig(CONFIG);
    try {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // Storage unavailable
    }
  };

  const handleAddTrackerEntry = (entry: Omit<TrackerEntry, 'id' | 'updated_at'>) => {
    const newEntry: TrackerEntry = {
      ...entry,
      id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      updated_at: new Date().toISOString(),
    };
    setTrackerEntries((prev) => [newEntry, ...prev]);
  };

  const handleUpdateTrackerStatus = (id: string, status: OrderStatus) => {
    setTrackerEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, status, updated_at: new Date().toISOString() } : entry
      )
    );
  };

  const handleDeleteTrackerEntry = (id: string) => {
    setTrackerEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  // Hidden /admin route — hosts login gate, then Shop Editor + Slip + Status + Tracker
  if (isAdminPath(pathname)) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-[#1F2937] pb-10 overflow-x-hidden">
        <AdminPanel
          config={config}
          slipData={slipData}
          trackerEntries={trackerEntries}
          onSlipChange={setSlipData}
          onAddTrackerEntry={handleAddTrackerEntry}
          onUpdateTrackerStatus={handleUpdateTrackerStatus}
          onDeleteTrackerEntry={handleDeleteTrackerEntry}
          onSave={handleSaveConfig}
          onReset={handleResetConfig}
          onGoToStorefront={() => navigateTo('/')}
        />
      </div>
    );
  }

  const footerChatUrl = buildWhatsAppUrl(
    config.whatsapp_number,
    `Hello ${config.shop_name}! I would like to place an order.`
  );

  // Customer storefront at / — ONLY Shop (TrustHeader + MiniCatalog + Chat on WhatsApp)
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F2937] pb-10 overflow-x-hidden">
      <div className="mx-auto w-full max-w-[440px] md:max-w-[920px] lg:max-w-[1040px] px-3.5 pt-3.5 space-y-4">
        <main className="space-y-4">
          <TrustHeader config={config} onAdminClick={() => navigateTo('/admin')} />
          <MiniCatalog config={config} />

          {/* Lightweight buyer CTA footer */}
          <footer className="rounded-3xl bg-[#EFE9DF] p-4 text-center border border-[#E6DFD3] space-y-2.5">
            <p className="text-sm font-bold text-[#1F2937]">
              Ready to order or have a question?
            </p>
            <a
              href={footerChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-4 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#166534]"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <p className="text-xs font-medium text-[#57534E]">
                {config.footer_link} · {config.town}
              </p>
              <a
                href="/admin"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/admin');
                }}
                className="no-print inline-flex min-h-[44px] items-center justify-center rounded-lg px-3 text-xs font-medium text-[#78716C] hover:text-[#1F2937] transition"
              >
                Admin
              </a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
