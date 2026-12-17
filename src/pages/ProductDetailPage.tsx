import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiClient } from '../api/client';
import type { Product } from '../types/product';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    const fetchProduct = async () => {
      try {
        const res = await apiClient.get<Product>(`/products/${id}`);
        if (!cancelled) {
          setData(res.data);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const message = axios.isAxiosError<{ message?: string }>(err)
            ? err.response?.data?.message
            : err instanceof Error
              ? err.message
              : null;
          setError(message || 'ไม่พบข้อมูลสินค้า');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <div className="p-8 text-center text-slate-600">กำลังโหลดข้อมูล...</div>
    );
  }

  if (error || !data) {
    return (
      <div className="space-y-4 rounded-xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
        <p className="font-bold">ไม่สามารถโหลดรายละเอียดสินค้าได้: {error}</p>
        <Link to="/" className="inline-block text-sm font-semibold underline">
          ← กลับหน้าแรก
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Link
        to="/"
        className="inline-block text-sm font-medium text-indigo-600 hover:underline"
      >
        ← กลับไปแคตตาล็อกสินค้า
      </Link>

      <div className="flex items-center justify-between">
        <span className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {data.category?.name ?? `หมวดหมู่ #${data.categoryId}`}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            data.stock > 0
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-rose-100 text-rose-700'
          }`}
        >
          {data.stock > 0
            ? `พร้อมขาย (คงเหลือ ${data.stock} ชิ้น)`
            : 'สินค้าหมด'}
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">{data.name}</h1>
        <p className="mt-2 text-sm text-slate-500">รหัสสินค้า: #{data.id}</p>
        {data.description && (
          <p className="mt-4 text-slate-700">{data.description}</p>
        )}
      </div>

      <div className="flex items-baseline justify-between border-t border-slate-100 pt-4">
        <span className="text-sm text-slate-500">ราคาสุทธิ</span>
        <span className="text-2xl font-bold text-indigo-700">
          ฿{Number(data.price).toLocaleString()}
        </span>
      </div>
    </div>
  );
}