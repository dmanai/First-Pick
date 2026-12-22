import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { MAX_ITEMS, ShopConfig, ShopItem } from '../types';
import { DEMO_ART } from '../utils/placeholderArt';
import { sanitizePhoneDigits } from '../utils/whatsapp';

interface ConfigSwapProps {
  config: ShopConfig;
  onSave: (next: ShopConfig) => void;
  onReset: () => void;
}

const DEMO_PHOTO_OPTIONS = [
  { label: 'Chilli Pickle', value: DEMO_ART.chilliPickle },
  { label: 'Forest Honey', value: DEMO_ART.nagaHoney },
  { label: 'Bamboo Shoot', value: DEMO_ART.bambooShoot },
  { label: 'Axone', value: DEMO_ART.axone },
  { label: 'Black Rice', value: DEMO_ART.blackRice },
  { label: 'Ginger Candy', value: DEMO_ART.gingerCandy },
  { label: 'Cardamom', value: DEMO_ART.cardamom },
  { label: 'Sesame Mix', value: DEMO_ART.sesameChutney },
];

export function ConfigSwap({ config, onSave, onReset }: ConfigSwapProps) {
  const [draft, setDraft] = useState<ShopConfig>(config);
  const [showNumber, setShowNumber] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  const updateField = <K extends keyof ShopConfig>(key: K, value: ShopConfig[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const updateItem = (index: number, patch: Partial<ShopItem>) => {
    setDraft((prev) => {
      const items = prev.items.map((item, idx) => (idx === index ? { ...item, ...patch } : item));
      return { ...prev, items };
    });
  };

  const removeItem = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      items: prev.items.filter((_, idx) => idx !== index),
    }));
  };

  const addItem = () => {
    if (draft.items.length >= MAX_ITEMS) return;
    const nextIndex = draft.items.length + 1;
    const samplePhoto = DEMO_PHOTO_OPTIONS[draft.items.length % DEMO_PHOTO_OPTIONS.length].value;
    const newItem: ShopItem = {
      id: `item-${Date.now()}-${nextIndex}`,
      name: `New Local Item ${nextIndex}`,
      size: '250g pack',
      price: 200,
      photo: samplePhoto,
      in_stock: true,
    };
    setDraft((prev) => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const handleSave = () => {
    const cleaned: ShopConfig = {
      ...draft,
      shop_name: draft.shop_name.trim() || 'My Nagaland Shop',
      town: draft.town.trim() || 'Kohima, Nagaland',
      whatsapp_number: sanitizePhoneDigits(draft.whatsapp_number),
      items: draft.items.slice(0, MAX_ITEMS),
    };
    onSave(cleaned);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyConfigSnippet = async () => {
    const snippet = `export const CONFIG = ${JSON.stringify(
      { ...draft, whatsapp_number: sanitizePhoneDigits(draft.whatsapp_number) },
      null,
      2
    )};`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedConfig(true);
      window.setTimeout(() => setCopiedConfig(false), 2000);
    } catch {
      // Clipboard blocked in some environments; fail silently
    }
  };

  const canAddMore = draft.items.length < MAX_ITEMS;

  return (
    <section
      aria-labelledby="config-swap-heading"
      className="no-print rounded-3xl bg-white p-4 shadow-sm border border-[#E6DFD3]"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 id="config-swap-heading" className="text-lg font-extrabold text-[#1F2937]">
            Config Swap (Clone Shop)
          </h2>
          <p className="text-xs text-[#57534E]">
            Swap details & items to clone a new shop in under 10 minutes.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#EFE9DF] px-2.5 py-1 text-xs font-bold text-[#57534E]">
          {draft.items.length}/{MAX_ITEMS}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <label htmlFor="cfg-shop-name" className="block text-sm font-semibold text-[#1F2937] mb-1">
            shop_name
          </label>
          <input
            id="cfg-shop-name"
            type="text"
            value={draft.shop_name}
            onChange={(e) => updateField('shop_name', e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-[#FAF7F2] px-3.5 text-base text-[#1F2937] focus:border-[#15803D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
          />
        </div>

        <div>
          <label htmlFor="cfg-town" className="block text-sm font-semibold text-[#1F2937] mb-1">
            town
          </label>
          <input
            id="cfg-town"
            type="text"
            value={draft.town}
            onChange={(e) => updateField('town', e.target.value)}
            className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-[#FAF7F2] px-3.5 text-base text-[#1F2937] focus:border-[#15803D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
          />
        </div>

        <div>
          <label htmlFor="cfg-wa-number" className="block text-sm font-semibold text-[#1F2937] mb-1">
            whatsapp_number (digits with country code)
          </label>
          <div className="flex gap-2">
            <input
              id="cfg-wa-number"
              type={showNumber ? 'tel' : 'password'}
              inputMode="numeric"
              autoComplete="off"
              value={draft.whatsapp_number}
              onChange={(e) => updateField('whatsapp_number', e.target.value)}
              placeholder="9198XXXXXXXX"
              className="min-w-0 flex-1 min-h-[48px] rounded-xl border border-[#DDD5C7] bg-[#FAF7F2] px-3.5 text-base text-[#1F2937] focus:border-[#15803D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
            />
            <button
              type="button"
              onClick={() => setShowNumber((s) => !s)}
              aria-label={showNumber ? 'Hide WhatsApp number' : 'Show WhatsApp number'}
              className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-xl bg-[#EFE9DF] text-[#1C1917] border border-[#DDD5C7]"
            >
              {showNumber ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          <p className="mt-1 text-[11px] text-[#57534E]">
            Used strictly inside https://wa.me/ links. Never shown as plain text or inside PNGs.
          </p>
        </div>

        <div>
          <label htmlFor="cfg-delivery" className="block text-sm font-semibold text-[#1F2937] mb-1">
            delivery_note
          </label>
          <textarea
            id="cfg-delivery"
            rows={2}
            value={draft.delivery_note}
            onChange={(e) => updateField('delivery_note', e.target.value)}
            className="w-full rounded-xl border border-[#DDD5C7] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#1F2937] focus:border-[#15803D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
          />
        </div>

        <div>
          <label htmlFor="cfg-payment" className="block text-sm font-semibold text-[#1F2937] mb-1">
            payment_note
          </label>
          <textarea
            id="cfg-payment"
            rows={2}
            value={draft.payment_note}
            onChange={(e) => updateField('payment_note', e.target.value)}
            className="w-full rounded-xl border border-[#DDD5C7] bg-[#FAF7F2] px-3.5 py-2.5 text-base text-[#1F2937] focus:border-[#15803D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
          />
        </div>

        <div>
          <label htmlFor="cfg-footer" className="block text-sm font-semibold text-[#1F2937] mb-1">
            footer_link
          </label>
          <input
            id="cfg-footer"
            type="text"
            value={draft.footer_link}
            onChange={(e) => updateField('footer_link', e.target.value)}
            placeholder="my-shop.example"
            className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-[#FAF7F2] px-3.5 text-base text-[#1F2937] focus:border-[#15803D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
          />
        </div>
      </div>

      {/* Items Array Editor */}
      <div className="mt-5 border-t border-[#EFE9DF] pt-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-extrabold text-[#1F2937]">
            items ({draft.items.length}/{MAX_ITEMS})
          </h3>
          <button
            type="button"
            onClick={addItem}
            disabled={!canAddMore}
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#EFE9DF] px-3.5 text-sm font-bold text-[#1C1917] border border-[#DDD5C7] transition hover:bg-[#E5DEC9] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            <span>Add Item</span>
          </button>
        </div>

        <div className="space-y-3">
          {draft.items.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#FAF7F2] p-3 border border-[#E6DFD3] space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#57534E]">Item #{idx + 1}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateItem(idx, { in_stock: !item.in_stock })}
                    className={`min-h-[48px] rounded-xl px-3 text-xs font-bold border transition ${
                      item.in_stock
                        ? 'bg-[#ECFDF5] text-[#15803D] border-[#BBF7D0]'
                        : 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]'
                    }`}
                  >
                    {item.in_stock ? 'In Stock' : 'Out of Stock'}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    aria-label={`Remove ${item.name}`}
                    className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl bg-white text-[#991B1B] border border-[#FECACA]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={item.name}
                onChange={(e) => updateItem(idx, { name: e.target.value })}
                placeholder="Item name"
                className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base text-[#1F2937]"
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={item.size}
                  onChange={(e) => updateItem(idx, { size: e.target.value })}
                  placeholder="Size (e.g. 250g)"
                  className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base text-[#1F2937]"
                />
                <input
                  type="number"
                  min={0}
                  value={item.price}
                  onChange={(e) =>
                    updateItem(idx, { price: Math.max(0, Number(e.target.value) || 0) })
                  }
                  placeholder="Price ₹"
                  className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base text-[#1F2937]"
                />
              </div>

              <select
                value={
                  DEMO_PHOTO_OPTIONS.some((opt) => opt.value === item.photo)
                    ? item.photo
                    : '__custom__'
                }
                onChange={(e) => {
                  if (e.target.value !== '__custom__') {
                    updateItem(idx, { photo: e.target.value });
                  }
                }}
                aria-label={`Photo preset for ${item.name}`}
                className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base text-[#1F2937]"
              >
                {DEMO_PHOTO_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    Photo: {opt.label}
                  </option>
                ))}
                <option value="__custom__">Custom URL / Image</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 space-y-2">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#15803D] px-4 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#166534]"
        >
          {savedToast ? (
            <>
              <Check className="h-5 w-5" />
              <span>Saved! Preview Updated</span>
            </>
          ) : (
            <>
              <Save className="h-5 w-5" />
              <span>Save & Preview</span>
            </>
          )}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => void handleCopyConfigSnippet()}
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-[#EFE9DF] px-3 text-sm font-bold text-[#1C1917] border border-[#DDD5C7]"
          >
            {copiedConfig ? <Check className="h-4 w-4 text-[#15803D]" /> : <Copy className="h-4 w-4" />}
            <span>{copiedConfig ? 'Copied!' : 'Copy CONFIG'}</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-white px-3 text-sm font-bold text-[#57534E] border border-[#DDD5C7]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Default</span>
          </button>
        </div>
      </div>
    </section>
  );
}
