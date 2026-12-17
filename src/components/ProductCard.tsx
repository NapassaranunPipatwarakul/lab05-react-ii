import { Link } from 'react-router-dom';
import type { Product } from '../types/product';

export interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  const isAvailable = product.stock > 0;
  const categoryLabel = product.category?.name ?? `หมวดหมู่ #${product.categoryId}`;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {categoryLabel}
          </span>
          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-label="ถูกใจสินค้า"
            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold transition ${
              isFavorite
                ? 'border-rose-200 bg-rose-50 text-rose-600'
                : 'border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:text-rose-500'
            }`}
          >
            {isFavorite ? '♥ ถูกใจแล้ว' : '♡ ถูกใจ'}
          </button>
        </div>
        <h3 className="mt-3 text-base font-bold text-slate-900">
          <Link to={`/products/${product.id}`} className="hover:text-indigo-600 hover:underline">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2">
          {isAvailable ? (
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              พร้อมขาย ({product.stock})
            </span>
          ) : (
            <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
              สินค้าหมด
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-3">
        <span className="text-xs text-slate-400">ราคาสุทธิ</span>
        <span className="text-lg font-bold text-indigo-700">
          ฿{Number(product.price).toLocaleString()}
        </span>
        <span className="text-xs text-slate-400">จากราคาปกติ</span>
        <span className="text-sm font-bold text-yellow-600 italic line-through">
          ฿{Number(Math.round(product.price * 1.25)).toLocaleString()}
        </span>
      </div>
    </article>
  );
}