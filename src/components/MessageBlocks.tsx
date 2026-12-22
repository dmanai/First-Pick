import { useState } from 'react';
import { Check, Copy, MessageSquareText } from 'lucide-react';
import { OrderSlipData, PLAN_LIMITS, ShopConfig } from '../types';

interface MessageBlocksProps {
  config: ShopConfig;
  slipData: OrderSlipData;
}

interface BlockDef {
  id: string;
  title: string;
  tag: string;
  text: string;
}

export function MessageBlocks({ config, slipData }: MessageBlocksProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const effectiveLimit = config.product_limit || PLAN_LIMITS[config.plan] || PLAN_LIMITS.Free;
  const availableItems = config.items.slice(0, effectiveLimit);
  const selectedItem =
    availableItems.find((i) => i.id === slipData.item_id) || availableItems[0] || null;
  const buyer = slipData.buyer_name.trim() || 'there';
  const itemLabel = selectedItem ? `${selectedItem.name} (${selectedItem.size})` : 'your item';
  const deliveryDate = slipData.delivery_date || 'shortly';

  const blocks: BlockDef[] = [
    {
      id: 'confirmed-en',
      title: 'Order Confirmed (English)',
      tag: 'EN',
      text: `Hello ${buyer}, your order from ${config.shop_name} (${config.town}) is CONFIRMED!\n• Item: ${itemLabel}\n• Qty: ${slipData.qty}\n• Payment: ${slipData.payment_mode}\n• Delivery: ${deliveryDate}\nThank you for supporting local! We will update you here before dispatch.`,
    },
    {
      id: 'confirmed-nagamese',
      title: 'Order Confirmed (Nagamese)',
      tag: 'NAGAMESE',
      text: `Hello ${buyer}, apuni laga ${config.shop_name} (${config.town}) order CONFIRM hoise!\n• Saman: ${itemLabel}\n• Qty: ${slipData.qty}\n• Payment: ${slipData.payment_mode}\n• Delivery: ${deliveryDate}\nBishi dhanyabad! Pathaba agey yate message dibo.`,
    },
    {
      id: 'out-of-stock',
      title: 'Out of Stock Reply',
      tag: 'STOCK',
      text: `Hello ${buyer}, thank you for messaging ${config.shop_name}. Sorry, ${itemLabel} is currently out of stock.\nWe will message you as soon as the fresh batch is ready. Would you like to check another item from our shop page?`,
    },
  ];

  const handleCopy = async (block: BlockDef) => {
    try {
      await navigator.clipboard.writeText(block.text);
      setCopiedId(block.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = block.text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedId(block.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  return (
    <section
      aria-labelledby="message-blocks-heading"
      className="no-print rounded-3xl bg-white p-4 shadow-sm border border-[#E6DFD3]"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 id="message-blocks-heading" className="text-lg font-extrabold text-[#1F2937]">
            Quick Reply Blocks
          </h2>
          <p className="text-xs text-[#57534E]">
            Copy ready replies in English & Nagamese for WhatsApp.
          </p>
        </div>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EFE9DF] text-[#15803D]">
          <MessageSquareText className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {blocks.map((block) => {
          const isCopied = copiedId === block.id;
          return (
            <div
              key={block.id}
              className="rounded-2xl bg-[#FAF7F2] p-3 border border-[#E6DFD3]"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-sm font-bold text-[#1F2937]">{block.title}</h3>
                <span className="rounded-full bg-[#EFE9DF] px-2 py-0.5 text-[10px] font-extrabold text-[#57534E]">
                  {block.tag}
                </span>
              </div>

              <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#374151] bg-white rounded-xl p-3 border border-[#EFE9DF]">
                {block.text}
              </pre>

              <button
                type="button"
                onClick={() => void handleCopy(block)}
                className={`mt-2.5 inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition ${
                  isCopied
                    ? 'bg-[#15803D] text-white'
                    : 'bg-[#EFE9DF] text-[#1C1917] border border-[#DDD5C7] hover:bg-[#E5DEC9]'
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
