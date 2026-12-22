import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ORDER_STATUSES, OrderStatus, ShopItem, TrackerEntry } from '../types';

interface TrackerProps {
  entries: TrackerEntry[];
  items: ShopItem[];
  onAdd: (entry: Omit<TrackerEntry, 'id' | 'updated_at'>) => void;
  onUpdateStatus: (id: string, status: OrderStatus) => void;
  onDelete: (id: string) => void;
}

const STATUS_BADGE_STYLES: Record<OrderStatus, string> = {
  NEW: 'bg-[#EFE9DF] text-[#1F2937] border-[#DDD5C7]',
  INTERESTED: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  CONFIRMED: 'bg-[#ECFDF5] text-[#15803D] border-[#BBF7D0]',
  DELIVERED: 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]',
  CLOSED: 'bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB]',
};

export function Tracker({ entries, items, onAdd, onUpdateStatus, onDelete }: TrackerProps) {
  const [filter, setFilter] = useState<OrderStatus | 'ALL'>('ALL');
  const [buyerName, setBuyerName] = useState('');
  const [itemName, setItemName] = useState(items[0]?.name || '');
  const [qty, setQty] = useState(1);
  const [paymentMode, setPaymentMode] = useState<'Advance' | 'COD'>('COD');
  const [note, setNote] = useState('');

  const visibleEntries =
    filter === 'ALL' ? entries : entries.filter((entry) => entry.status === filter);

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim()) return;
    onAdd({
      buyer_name: buyerName.trim(),
      item_name: itemName || items[0]?.name || 'Order Item',
      qty: Math.max(1, qty),
      payment_mode: paymentMode,
      delivery_date: '',
      status: 'NEW',
      note: note.trim(),
    });
    setBuyerName('');
    setQty(1);
    setNote('');
  };

  return (
    <section
      aria-labelledby="tracker-heading"
      className="no-print rounded-3xl bg-white p-4 shadow-sm border border-[#E6DFD3]"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 id="tracker-heading" className="text-lg font-extrabold text-[#1F2937]">
            Order Tracker (v1)
          </h2>
          <p className="text-xs text-[#57534E]">
            Saved locally on this phone (localStorage). No phone numbers stored.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[#EFE9DF] px-2.5 py-1 text-xs font-bold text-[#57534E]">
          {entries.length}
        </span>
      </div>

      {/* Quick Add Form */}
      <form
        onSubmit={handleQuickAdd}
        className="mt-4 rounded-2xl bg-[#FAF7F2] p-3 border border-[#E6DFD3] space-y-2.5"
      >
        <input
          type="text"
          value={buyerName}
          onChange={(e) => setBuyerName(e.target.value)}
          placeholder="Buyer name (e.g. Temsu)"
          className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3.5 text-base text-[#1F2937] focus:border-[#15803D] focus:outline-none"
        />

        <div className="grid grid-cols-3 gap-2">
          <select
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            aria-label="Item"
            className="col-span-2 min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base text-[#1F2937]"
          >
            {items.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value, 10) || 1))}
            aria-label="Quantity"
            className="min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base text-[#1F2937]"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={paymentMode}
            onChange={(e) => setPaymentMode(e.target.value as 'Advance' | 'COD')}
            aria-label="Payment Mode"
            className="min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base text-[#1F2937]"
          >
            <option value="COD">COD</option>
            <option value="Advance">Advance</option>
          </select>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Area / note"
            className="min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base text-[#1F2937]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full min-h-[48px] items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-4 text-sm font-bold text-white transition hover:bg-[#166534]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Lead / Order</span>
        </button>
      </form>

      {/* Filter Chips */}
      <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1">
        {(['ALL', ...ORDER_STATUSES] as const).map((status) => {
          const count =
            status === 'ALL'
              ? entries.length
              : entries.filter((e) => e.status === status).length;
          const active = filter === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`min-h-[48px] shrink-0 rounded-xl px-3 text-xs font-bold border transition ${
                active
                  ? 'bg-[#15803D] text-white border-[#15803D]'
                  : 'bg-[#EFE9DF] text-[#1C1917] border-[#E6DFD3]'
              }`}
            >
              {status} ({count})
            </button>
          );
        })}
      </div>

      {/* Entry List */}
      <div className="mt-3 space-y-2.5">
        {visibleEntries.length === 0 ? (
          <p className="rounded-2xl bg-[#FAF7F2] px-4 py-5 text-center text-xs font-medium text-[#57534E] border border-[#E6DFD3]">
            No orders in this status yet.
          </p>
        ) : (
          visibleEntries.map((entry) => (
            <div
              key={entry.id}
              className="rounded-2xl bg-[#FAF7F2] p-3 border border-[#E6DFD3] space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#1F2937] truncate">
                    {entry.buyer_name}
                  </p>
                  <p className="text-xs text-[#57534E]">
                    {entry.item_name} × {entry.qty} · {entry.payment_mode}
                  </p>
                  {entry.note && <p className="mt-0.5 text-xs text-[#57534E]">{entry.note}</p>}
                </div>

                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                    STATUS_BADGE_STYLES[entry.status]
                  }`}
                >
                  {entry.status}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={entry.status}
                  onChange={(e) => onUpdateStatus(entry.id, e.target.value as OrderStatus)}
                  aria-label={`Change status for ${entry.buyer_name}`}
                  className="min-w-0 flex-1 min-h-[48px] rounded-xl border border-[#DDD5C7] bg-white px-3 text-base font-semibold text-[#1F2937]"
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => onDelete(entry.id)}
                  aria-label={`Delete ${entry.buyer_name}`}
                  className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-xl bg-white text-[#991B1B] border border-[#FECACA]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
