'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ShoppingCart, X, ArrowLeft, LayoutGrid, Plus, Minus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { showNotification } from '@/components/Notification';

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  imageUrl?: string;
  discount?: string;
  discountedPrice?: string;
}

interface Category {
  id: string;
  name: string;
  imageUrl?: string;
  items: MenuItem[];
}

interface PriceListData {
  brandName: string;
  brandDescription: string;
  currency: string;
  logoUrl?: string;
  categories: Category[];
}

const currencySymbols: Record<string, string> = { TL: '₺', USD: '$', EUR: '€', GBP: '£' };

const fallbackImg = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect fill="#f3f4f6" width="400" height="300"/><circle cx="200" cy="130" r="45" fill="#e5e7eb"/><text x="50%" y="210" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="18">Görsel yüklenemedi</text></svg>`
)}`;

export default function MenuItemsPage({ params }: { params: { id: string } }) {
  const [pl, setPl] = useState<PriceListData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState<(MenuItem & { categoryName?: string }) | null>(null);
  const [cart, setCart] = useState<Record<string, { item: MenuItem & { categoryName?: string }; qty: number }>>({});
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/qr/${params.id}`);
        const json = await res.json();
        if (json.success && json.data?.contentType === 'price-list') {
          setPl(JSON.parse(json.data.content));
        } else {
          setError('Menü bulunamadı.');
        }
      } catch {
        setError('Bir hata oluştu.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    try {
      const raw = sessionStorage.getItem(`menu-cart:${params.id}`);
      if (raw) setCart(JSON.parse(raw));
    } catch {}
  }, [params.id]);

  useEffect(() => {
    try {
      sessionStorage.setItem(`menu-cart:${params.id}`, JSON.stringify(cart));
    } catch {}
  }, [cart, params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1b1b1b] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !pl) {
    return (
      <div className="min-h-screen bg-[#1b1b1b] flex items-center justify-center">
        <p className="text-gray-400">{error || 'Menü yüklenemedi.'}</p>
      </div>
    );
  }

  const symbol = currencySymbols[pl.currency] || pl.currency;

  const formatPrice = (value: string | number) => {
    const num = Number(value);
    if (Number.isNaN(num)) return `${symbol}${value}`;
    return `${symbol}${num.toFixed(2).replace(/\.00$/, '')}`;
  };

  const getDiscountedPrice = (item: MenuItem) => {
    if (!item.discount || Number(item.discount) <= 0) return null;
    return (Number(item.price) * (1 - Number(item.discount) / 100)).toFixed(2).replace(/\.00$/, '');
  };

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = fallbackImg;
  };

  const itemUnitPrice = (item: MenuItem) => Number(getDiscountedPrice(item) ?? item.price) || 0;
  const cartList = Object.values(cart);
  const cartCount = cartList.reduce((a, c) => a + c.qty, 0);
  const cartTotal = cartList.reduce((a, c) => a + itemUnitPrice(c.item) * c.qty, 0);

  const addToCart = (item: MenuItem & { categoryName?: string }) => {
    setCart((prev) => ({ ...prev, [item.id]: { item, qty: (prev[item.id]?.qty || 0) + 1 } }));
    showNotification(`${item.name} sepete eklendi`, 'success');
  };

  const changeCartQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = { ...prev };
      const entry = next[id];
      if (!entry) return prev;
      const qty = entry.qty + delta;
      if (qty <= 0) delete next[id];
      else next[id] = { ...entry, qty };
      return next;
    });
  };

  const scrollToCat = (id: string) => {
    const el = document.getElementById(`cat-${id}`);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 130;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#1b1b1b] pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#1b1b1b]/95 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-2xl md:max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link
            href={`/menu/${params.id}`}
            className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
            aria-label="Geri"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2.5 min-w-0">
            {pl.logoUrl ? (
              <img src={pl.logoUrl} alt={pl.brandName} className="w-9 h-9 rounded-xl object-cover border border-white/10 flex-shrink-0" onError={handleImgError} />
            ) : (
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
            )}
            <div className="min-w-0">
              <h1 className="text-white font-bold text-sm truncate">{pl.brandName || 'Menü'}</h1>
              <p className="text-gray-500 text-[10px]">Tüm Ürünler</p>
            </div>
          </div>
        </div>

        {/* Category chips */}
        <div className="max-w-2xl md:max-w-4xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {pl.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => scrollToCat(cat.id)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs font-medium text-gray-300 hover:text-white hover:border-orange-500/40 transition-colors"
            >
              {cat.name}
              <span className="text-[10px] text-gray-500">{cat.items.length}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Category sections */}
      <main className="max-w-2xl md:max-w-4xl mx-auto px-4 pt-6 space-y-8">
        {pl.categories.map((cat) => (
          <section key={cat.id} id={`cat-${cat.id}`}>
            <div className="flex items-center gap-3 mb-4">
              {cat.imageUrl ? (
                <img src={cat.imageUrl} alt={cat.name} className="w-11 h-11 rounded-xl object-cover border border-white/10" onError={handleImgError} />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-orange-500/15 border border-orange-500/20 flex items-center justify-center">
                  <LayoutGrid className="w-5 h-5 text-orange-400" />
                </div>
              )}
              <div>
                <h2 className="text-lg font-bold text-white">{cat.name}</h2>
                <p className="text-gray-500 text-xs">{cat.items.length} ürün</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {cat.items.map((item, i) => {
                const discountedPrice = getDiscountedPrice(item);
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(i * 0.04, 0.3) }}
                    onClick={() => setSelectedItem({ ...item, categoryName: cat.name })}
                    className="text-left bg-[#262626] border border-white/10 hover:border-orange-300 rounded-lg overflow-hidden transition-all duration-300 shadow-lg hover:shadow-lg hover:-translate-y-1"
                  >
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt={item.name} className="w-full h-36 object-cover" onError={handleImgError} />
                    )}
                    <div className="p-4">
                      <p className="text-white font-bold text-sm mb-1 leading-tight">{item.name}</p>
                      {item.description && (
                        <p className="text-gray-400 text-xs mb-2 line-clamp-2 leading-relaxed">{item.description}</p>
                      )}
                      <div className="flex items-center gap-2 flex-wrap">
                        {discountedPrice ? (
                          <>
                            <span className="text-gray-400 text-xs line-through">{formatPrice(item.price)}</span>
                            <span className="inline-block bg-orange-500/10 text-orange-400 text-xs font-bold px-2 py-1 rounded-full">
                              {formatPrice(discountedPrice)}
                            </span>
                            <span className="text-[10px] font-bold text-red-500">%{item.discount}</span>
                          </>
                        ) : (
                          <span className="inline-block bg-orange-500/10 text-orange-400 text-xs font-bold px-2 py-1 rounded-full">
                            {formatPrice(item.price)}
                          </span>
                        )}
                        <span
                          role="button"
                          aria-label="Sepete ekle"
                          onClick={(e) => { e.stopPropagation(); addToCart({ ...item, categoryName: cat.name }); }}
                          className="ml-auto w-7 h-7 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 hover:bg-orange-500 hover:text-white transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>
        ))}
      </main>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg max-h-[75vh] bg-[#262626] rounded-xl shadow-lg overflow-y-auto"
              >
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-3 right-3 z-10 p-2.5 bg-[#262626]/90 backdrop-blur rounded-full shadow-lg hover:bg-white/10 transition-all"
                >
                  <X className="w-5 h-5 text-gray-300" />
                </button>

                {selectedItem.imageUrl && (
                  <div className="relative">
                    <img
                      src={selectedItem.imageUrl}
                      alt={selectedItem.name}
                      className="w-full h-64 object-cover"
                      onError={handleImgError}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                )}

                <div className="px-6 pb-8 pt-4">
                  <div className="w-12 h-1.5 bg-white/15 rounded-full mx-auto mb-5" />
                  <p className="text-[11px] font-bold uppercase tracking-widest text-orange-500 mb-2">
                    {selectedItem.categoryName}
                  </p>
                  <h3 className="text-3xl font-black text-white leading-tight mb-4">{selectedItem.name}</h3>
                  {selectedItem.description && (
                    <p className="text-gray-400 text-base leading-relaxed mb-6">{selectedItem.description}</p>
                  )}

                  <div className="flex items-center gap-4 bg-orange-500/10 rounded-lg p-5">
                    {(() => {
                      const dp = getDiscountedPrice(selectedItem);
                      return dp ? (
                        <>
                          <div>
                            <p className="text-gray-400 text-sm line-through">{formatPrice(selectedItem.price)}</p>
                            <p className="text-3xl font-black text-orange-400">{formatPrice(dp)}</p>
                          </div>
                          <span className="ml-auto text-sm font-bold text-red-500 bg-[#262626] px-3 py-1 rounded-full shadow-sm">
                            %{selectedItem.discount} İndirim
                          </span>
                        </>
                      ) : (
                        <p className="text-3xl font-black text-orange-400">{formatPrice(selectedItem.price)}</p>
                      );
                    })()}
                  </div>

                  <button
                    onClick={() => addToCart(selectedItem)}
                    className="mt-4 w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold py-3.5 rounded-xl transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Sepete Ekle
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Cart Button */}
      <AnimatePresence>
        {cartCount > 0 && !cartOpen && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={() => setCartOpen(true)}
            className="fixed bottom-6 right-4 z-40 flex items-center gap-2.5 bg-orange-500 hover:bg-orange-400 text-white font-bold pl-4 pr-5 py-3 rounded-2xl shadow-xl shadow-orange-500/30 transition-colors"
            aria-label="Sepeti aç"
          >
            <span className="relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-0.5 rounded-full bg-[#262626] text-orange-400 text-[10px] font-black flex items-center justify-center border border-orange-500/40">
                {cartCount}
              </span>
            </span>
            {formatPrice(cartTotal)}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Cart Sheet */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed inset-x-0 bottom-0 z-50 bg-[#262626] border-t border-white/10 rounded-t-2xl shadow-2xl max-h-[80vh] flex flex-col"
            >
              <div className="max-w-2xl md:max-w-4xl w-full mx-auto flex flex-col min-h-0">
                <div className="w-12 h-1.5 bg-white/15 rounded-full mx-auto mt-3 mb-2 shrink-0" />
                <div className="flex items-center gap-3 px-5 pb-3 border-b border-white/[0.08] shrink-0">
                  <ShoppingCart className="w-5 h-5 text-orange-400" />
                  <h3 className="text-lg font-bold text-white">Sipariş Listesi</h3>
                  <span className="text-xs text-gray-400">{cartCount} ürün</span>
                  {cartCount > 0 && (
                    <button
                      onClick={() => setCart({})}
                      className="ml-auto flex items-center gap-1.5 text-xs font-medium text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Temizle
                    </button>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-3 min-h-0">
                  {cartList.length === 0 ? (
                    <p className="text-gray-500 text-sm text-center py-10">Sepetiniz boş — ürün kartlarındaki + butonu ile ekleyin.</p>
                  ) : (
                    <div className="divide-y divide-white/[0.06]">
                      {cartList.map(({ item, qty }) => (
                        <div key={item.id} className="flex items-center gap-3 py-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-semibold text-sm leading-tight">{item.name}</p>
                            {item.categoryName && (
                              <p className="text-gray-500 text-[10px] uppercase tracking-wide mt-0.5">{item.categoryName}</p>
                            )}
                            <p className="text-orange-400 text-xs font-bold mt-1">
                              {formatPrice(itemUnitPrice(item))}
                              {qty > 1 && <span className="text-gray-500 font-normal"> × {qty}</span>}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => changeCartQty(item.id, -1)}
                              className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-gray-300 hover:bg-white/10 transition-colors"
                              aria-label="Azalt"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center text-white font-bold text-sm">{qty}</span>
                            <button
                              onClick={() => changeCartQty(item.id, 1)}
                              className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 hover:bg-orange-500 hover:text-white transition-colors"
                              aria-label="Artır"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="w-16 text-right text-white font-bold text-sm shrink-0">
                            {formatPrice(itemUnitPrice(item) * qty)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {cartList.length > 0 && (
                  <div className="px-5 py-4 border-t border-white/[0.08] shrink-0 pb-6">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-gray-400 text-sm">Toplam</span>
                      <span className="text-2xl font-black text-orange-400">{formatPrice(cartTotal)}</span>
                    </div>
                    <p className="text-gray-500 text-xs text-center mt-2">
                      Bu listeyi garsona göstererek siparişinizi iletebilirsiniz.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
