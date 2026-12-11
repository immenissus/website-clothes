'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { productById, type Product, type SizeCode } from './catalogue';

export interface BagLine {
  productId: string;
  size: SizeCode;
  qty: number;
}

export interface BagLineDetail extends BagLine {
  key: string;
  product: Product;
  lineTotal: number;
  available: boolean;
}

interface BagContextValue {
  lines: BagLine[];
  details: BagLineDetail[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  isOpen: boolean;
  lastError: string | null;
  add: (productId: string, size: SizeCode, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

const STORAGE_KEY = 'ostrelle.bag.v1';

const BagContext = createContext<BagContextValue | null>(null);

const lineKey = (productId: string, size: string) => `${productId}:${size}`;

const read = (raw: string | null): BagLine[] => {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const clean: BagLine[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const { productId, size, qty } = item as Record<string, unknown>;
      if (typeof productId !== 'string' || typeof size !== 'string') continue;
      const product = productById(productId);
      if (!product) continue;
      if (!product.sizes.some((s) => s.code === size)) continue;
      if (typeof qty !== 'number' || !Number.isFinite(qty) || qty < 1) continue;
      clean.push({
        productId,
        size: size as SizeCode,
        qty: Math.min(9, Math.floor(qty)),
      });
    }
    return clean;
  } catch {
    return [];
  }
};

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    setLines(read(window.localStorage.getItem(STORAGE_KEY)));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be full or blocked; the bag still works for this page.
    }
  }, [lines, hydrated]);

  const add = useCallback((productId: string, size: SizeCode, qty = 1) => {
    const product = productById(productId);
    const stock = product?.sizes.find((s) => s.code === size);
    if (!product || !stock?.available) {
      setLastError('That size is not available.');
      return;
    }
    setLastError(null);
    setLines((prev) => {
      const key = lineKey(productId, size);
      const existing = prev.find((l) => lineKey(l.productId, l.size) === key);
      if (existing) {
        return prev.map((l) =>
          lineKey(l.productId, l.size) === key ? { ...l, qty: Math.min(9, l.qty + qty) } : l,
        );
      }
      return [...prev, { productId, size, qty: Math.min(9, qty) }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev
        .map((l) => (lineKey(l.productId, l.size) === key ? { ...l, qty: Math.max(0, Math.min(9, qty)) } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => lineKey(l.productId, l.size) !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const open = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setLastError(null);
  }, []);

  const details = useMemo<BagLineDetail[]>(() => {
    return lines.flatMap((line) => {
      const product = productById(line.productId);
      if (!product) return [];
      const stock = product.sizes.find((s) => s.code === line.size);
      return [
        {
          ...line,
          key: lineKey(line.productId, line.size),
          product,
          lineTotal: product.price * line.qty,
          available: Boolean(stock?.available),
        },
      ];
    });
  }, [lines]);

  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);
  const subtotal = useMemo(() => details.reduce((sum, l) => sum + l.lineTotal, 0), [details]);

  const value = useMemo<BagContextValue>(
    () => ({
      lines,
      details,
      count,
      subtotal,
      hydrated,
      isOpen,
      lastError,
      add,
      setQty,
      remove,
      clear,
      open,
      close,
    }),
    [lines, details, count, subtotal, hydrated, isOpen, lastError, add, setQty, remove, clear, open, close],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useBag must be used inside BagProvider');
  return ctx;
}
