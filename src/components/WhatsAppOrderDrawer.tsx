import React from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { MenuItem, MilkOption, QAFFA_BRAND } from '../data/qaffaData';

export interface OrderBagItem {
  key: string;
  item: MenuItem;
  milk?: MilkOption;
  quantity: number;
}

interface WhatsAppOrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  items: OrderBagItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onClearBag: () => void;
  isDarkTheme: boolean;
}

export const WhatsAppOrderDrawer: React.FC<WhatsAppOrderDrawerProps> = ({
  isOpen,
  onClose,
  onOpen,
  items,
  onUpdateQuantity,
  onClearBag,
  isDarkTheme,
}) => {
  const totalCount = items.reduce((acc, entry) => acc + entry.quantity, 0);
  const subtotalPkr = items.reduce(
    (acc, entry) => acc + entry.item.pricePkr * entry.quantity,
    0
  );

  const buildWhatsAppCheckoutUrl = () => {
    if (items.length === 0) {
      return `${QAFFA_BRAND.whatsappUrl}?text=${encodeURIComponent(
        'Hi QAFFA! I would like to place a delivery/pickup order from DHA Phase 8.'
      )}`;
    }

    const lines = [
      'Hi QAFFA, I would like to place an order:',
      '',
      ...items.map(
        (entry) =>
          `• ${entry.quantity}x ${entry.item.name}${
            entry.milk ? ` (${entry.milk} Milk)` : ''
          } — PKR ${(entry.item.pricePkr * entry.quantity).toLocaleString('en-PK')}`
      ),
      '',
      `Estimated Total: PKR ${subtotalPkr.toLocaleString('en-PK')}`,
      'Pickup / Delivery Address:',
    ];

    return `${QAFFA_BRAND.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <>
      {/* Compact Sticky WhatsApp Action Button (respects mobile 15% sticky height cap) */}
      <div className="fixed bottom-5 right-5 z-40">
        {totalCount > 0 ? (
          <button
            type="button"
            onClick={onOpen}
            className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-full shadow-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-transform duration-150 hover:scale-[1.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B87B] ${
              isDarkTheme
                ? 'bg-[#E5B87B] text-[#1E201D]'
                : 'bg-[#545E46] text-[#F7F5F0]'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="tabular-nums">
              Order via WhatsApp ({totalCount}) · PKR {subtotalPkr.toLocaleString('en-PK')}
            </span>
          </button>
        ) : (
          <a
            href={buildWhatsAppCheckoutUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-3 rounded-full shadow-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B87B] ${
              isDarkTheme
                ? 'bg-[#E5B87B] text-[#1E201D]'
                : 'bg-[#545E46] text-[#F7F5F0]'
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Order via WhatsApp</span>
          </a>
        )}
      </div>

      {/* Slide-Over Order Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={onClose}
            className="fixed inset-0 bg-[#1E201D]/60 backdrop-blur-xs"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Your QAFFA WhatsApp Order"
            className="relative z-10 w-full max-w-md bg-[#F7F5F0] text-[#1E201D] h-full shadow-2xl flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#1E201D]/10 flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#1E201D]">
                  WhatsApp Order Bag
                </h2>
                <p className="text-xs text-[#545E46] tabular-nums">
                  DHA Phase 8 · {QAFFA_BRAND.phoneLocal}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="w-9 h-9 rounded-md flex items-center justify-center text-[#1E201D]/70 hover:bg-[#1E201D]/6 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-8 h-8 text-[#545E46]/60 mb-3" strokeWidth={1.5} />
                  <p className="font-display text-lg font-semibold text-[#1E201D]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 text-sm text-[#1E201D]/65 max-w-xs">
                    Select drinks and plant-milk bases from the menu, or send a direct
                    delivery message to {QAFFA_BRAND.phoneLocal}.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#1E201D]/10">
                  {items.map((entry) => (
                    <li
                      key={entry.key}
                      className="py-4 flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-[#1E201D]">
                          {entry.item.name}
                        </p>
                        <p className="text-xs text-[#545E46] mt-0.5">
                          {entry.milk ? `${entry.milk} Milk · ` : ''}
                          <span className="tabular-nums">
                            PKR {entry.item.pricePkr.toLocaleString('en-PK')}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.key, -1)}
                          aria-label={`Decrease quantity of ${entry.item.name}`}
                          className="w-7 h-7 rounded border border-[#1E201D]/15 flex items-center justify-center hover:bg-[#1E201D]/5 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(entry.key, 1)}
                          aria-label={`Increase quantity of ${entry.item.name}`}
                          className="w-7 h-7 rounded border border-[#1E201D]/15 flex items-center justify-center hover:bg-[#1E201D]/5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="p-6 border-t border-[#1E201D]/10 bg-white space-y-4">
              {items.length > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#1E201D]/70">Estimated Subtotal</span>
                  <span className="font-display text-lg font-semibold text-[#1E201D] tabular-nums">
                    PKR {subtotalPkr.toLocaleString('en-PK')}
                  </span>
                </div>
              )}

              <a
                href={buildWhatsAppCheckoutUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-[#545E46] text-[#F7F5F0] text-sm font-semibold hover:bg-[#434C37] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {items.length > 0
                  ? 'Send Order via WhatsApp'
                  : `Message QAFFA (${QAFFA_BRAND.phoneLocal})`}
              </a>

              {items.length > 0 && (
                <button
                  type="button"
                  onClick={onClearBag}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs text-[#1E201D]/60 hover:text-[#1E201D] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear Order Bag
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
