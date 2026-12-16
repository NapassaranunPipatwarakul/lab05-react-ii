import { Link } from 'react-router-dom';
import type { Product } from "../types/product";

export interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const isAvailable = product.stock > 0;
    const categoryLabel = product.category ?.name ?? `หมวดหมู่ #${product.categoryId}`;

    return (
        <article className="flex flex-col justify-between rounded-x1 border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md">
            <div>
                <div className="flex item-col justify-between gap-2">
                    <span className="rounded-mg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                        {categoryLabel}
                    </span>
                    {isAvailable ? (
                        <span>
                            พร้อมขาย ({product.stock})
                        </span>
                    ) : (
                        <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                            สินค้าหมด
                        </span>
                    )}
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">{product.name}</h3>
                {product.description && (
                    <p className="mt-1 text-sm text-slate-500">{product.description}</p>
                )}
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-3">
                <span className="text-xs text-slate-400">ราคาสุทธิ</span>
                <span className="text-xl font-bold text-green-600"> {Number(product.price).toLocaleString()} บาท</span>
                <br />
                <span className="text-xs text-slate-400">จากปกติ</span>
                <span className="text-sm font-bold text-yellow-600 italic line-through"> {Math.round(Number(product.price) * 1.25).toLocaleString()} บาท</span>
            </div>
        </article>



    )



}