import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, RefreshCw, Sparkles } from 'lucide-react';
import { PLAN_LIMITS, ShopConfig } from '../types';
import { downloadDataUrl, drawRoundedRect, loadImageSafe, wrapTextLines } from '../utils/canvasDraw';
import { formatINR } from '../utils/whatsapp';

interface StatusCardProps {
  config: ShopConfig;
}

export function StatusCard({ config }: StatusCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [offerText, setOfferText] = useState(config.top_offer);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [rendering, setRendering] = useState(false);

  useEffect(() => {
    setOfferText(config.top_offer);
  }, [config.top_offer]);

  const effectiveLimit = config.product_limit || PLAN_LIMITS[config.plan] || PLAN_LIMITS.Free;
  const planItems = config.items.slice(0, effectiveLimit);
  const top3 = planItems.filter((i) => i.in_stock).slice(0, 3);
  const displayTop3 = top3.length >= 3 ? top3 : planItems.slice(0, 3);

  const renderCanvas = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setRendering(true);

    // 9:16 crisp WhatsApp Status resolution
    const W = 1080;
    const H = 1920;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setRendering(false);
      return;
    }

    // Warm creamy background (zero dark cards!)
    ctx.fillStyle = '#FAF7F2';
    ctx.fillRect(0, 0, W, H);

    // Soft warm decorative circles
    ctx.fillStyle = '#EFE9DF';
    ctx.beginPath();
    ctx.arc(980, 140, 260, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(100, 1780, 240, 0, Math.PI * 2);
    ctx.fill();

    // Top Forest Green accent strip
    ctx.fillStyle = '#15803D';
    ctx.fillRect(0, 0, W, 28);

    // Shop header
    const logoImg = await loadImageSafe(config.shop_photo);
    drawRoundedRect(ctx, 84, 96, 152, 152, 34);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#E6DFD3';
    ctx.stroke();

    if (logoImg) {
      ctx.save();
      drawRoundedRect(ctx, 88, 100, 144, 144, 30);
      ctx.clip();
      ctx.drawImage(logoImg, 88, 100, 144, 144);
      ctx.restore();
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1F2937';
    ctx.font = '800 56px "Plus Jakarta Sans", system-ui, sans-serif';
    const nameLines = wrapTextLines(ctx, config.shop_name, 720, 2);
    let hy = 160;
    nameLines.forEach((line) => {
      ctx.fillText(line, 268, hy);
      hy += 62;
    });
    ctx.fillStyle = '#15803D';
    ctx.font = '700 32px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(config.town, 268, hy + 2);

    // TOP OFFER card (light warm tint, Forest Green border)
    drawRoundedRect(ctx, 84, 308, W - 168, 224, 36);
    ctx.fillStyle = '#ECFDF5';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#15803D';
    ctx.stroke();

    drawRoundedRect(ctx, 128, 342, 220, 48, 24);
    ctx.fillStyle = '#15803D';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TOP OFFER', 238, 375);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1F2937';
    ctx.font = '800 40px "Plus Jakarta Sans", system-ui, sans-serif';
    const offerLines = wrapTextLines(
      ctx,
      offerText.trim() || 'Fresh stock ready — message us today!',
      W - 256,
      2
    );
    let oy = 446;
    offerLines.forEach((line) => {
      ctx.fillText(line, 128, oy);
      oy += 50;
    });

    // Section title
    ctx.fillStyle = '#57534E';
    ctx.font = '800 30px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('TOP 3 ITEMS TODAY', 84, 608);

    // Top 3 item cards (white cards on cream)
    let cy = 640;
    for (let i = 0; i < displayTop3.length; i++) {
      const item = displayTop3[i];
      const cardH = 266;

      drawRoundedRect(ctx, 84, cy, W - 168, cardH, 34);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#E6DFD3';
      ctx.stroke();

      // Thumbnail
      const thumbImg = await loadImageSafe(item.photo);
      drawRoundedRect(ctx, 114, cy + 30, 226, 206, 24);
      ctx.fillStyle = '#EFE9DF';
      ctx.fill();
      if (thumbImg) {
        ctx.save();
        drawRoundedRect(ctx, 114, cy + 30, 226, 206, 24);
        ctx.clip();
        ctx.drawImage(thumbImg, 114, cy + 30, 226, 206);
        ctx.restore();
      }

      // Item text
      ctx.textAlign = 'left';
      ctx.fillStyle = '#1F2937';
      ctx.font = '800 38px "Plus Jakarta Sans", system-ui, sans-serif';
      const itemLines = wrapTextLines(ctx, item.name, 560, 2);
      let iy = cy + 92;
      itemLines.forEach((line) => {
        ctx.fillText(line, 376, iy);
        iy += 46;
      });

      ctx.fillStyle = '#57534E';
      ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(item.size, 376, iy + 6);

      ctx.fillStyle = '#15803D';
      ctx.font = '800 46px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(formatINR(item.price), 376, cy + 216);

      cy += cardH + 34;
    }

    // Bottom CTA pill (Forest Green primary)
    const ctaY = 1580;
    drawRoundedRect(ctx, 84, ctaY, W - 168, 128, 64);
    ctx.fillStyle = '#15803D';
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 42px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Chat on WhatsApp to Order', W / 2, ctaY + 78);

    // Footer link (NO phone number ever shown on canvas)
    ctx.fillStyle = '#57534E';
    ctx.font = '700 30px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(config.footer_link || config.shop_name, W / 2, 1780);

    ctx.fillStyle = '#78716C';
    ctx.font = '600 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Advance or COD · Details inside WhatsApp', W / 2, 1832);

    setPreviewUrl(canvas.toDataURL('image/png'));
    setRendering(false);
  }, [config, displayTop3, offerText]);

  useEffect(() => {
    void renderCanvas();
  }, [renderCanvas]);

  const handleDownload = () => {
    if (!previewUrl) return;
    const slug = config.shop_name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadDataUrl(previewUrl, `${slug}-status-9x16.png`);
  };

  return (
    <section
      aria-labelledby="status-card-heading"
      className="rounded-3xl bg-white p-4 shadow-sm border border-[#E6DFD3]"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 id="status-card-heading" className="text-lg font-extrabold text-[#1F2937]">
            WhatsApp Status Card (9:16)
          </h2>
          <p className="text-xs text-[#57534E]">
            Top Offer + Top 3 items ready to post on WhatsApp Status. No phone number printed.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EFE9DF] px-2.5 py-1 text-[11px] font-bold text-[#57534E]">
          <Sparkles className="h-3 w-3 text-[#15803D]" />
          <span>1080×1920</span>
        </span>
      </div>

      <div className="mt-3">
        <label htmlFor="status-offer" className="block text-sm font-semibold text-[#1F2937] mb-1">
          Top Offer Text
        </label>
        <input
          id="status-offer"
          type="text"
          value={offerText}
          onChange={(e) => setOfferText(e.target.value)}
          placeholder="e.g. Free town delivery on 2+ jars!"
          className="w-full min-h-[48px] rounded-xl border border-[#DDD5C7] bg-[#FAF7F2] px-3.5 text-base text-[#1F2937] focus:border-[#15803D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D]/20"
        />
      </div>

      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      <div className="mt-4 flex justify-center rounded-2xl bg-[#FAF7F2] p-3 border border-[#E6DFD3]">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="9:16 WhatsApp Status Card Preview"
            className="w-full max-w-[230px] aspect-[9/16] rounded-2xl border border-[#E6DFD3] shadow-sm"
          />
        ) : (
          <div className="flex w-full max-w-[230px] aspect-[9/16] items-center justify-center rounded-2xl bg-[#EFE9DF] text-xs font-semibold text-[#57534E]">
            Rendering preview...
          </div>
        )}
      </div>

      <div className="no-print mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => void renderCanvas()}
          disabled={rendering}
          className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-[#EFE9DF] px-3 py-3 text-sm font-bold text-[#1C1917] border border-[#DDD5C7] transition hover:bg-[#E5DEC9]"
        >
          <RefreshCw className={`h-4 w-4 ${rendering ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>

        <button
          type="button"
          onClick={handleDownload}
          disabled={!previewUrl}
          className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl bg-[#15803D] px-3 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#166534] disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          <span>Download PNG</span>
        </button>
      </div>
    </section>
  );
}
