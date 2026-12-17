import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';
import type { CategoryItem } from '../types/product';

const DRAFT_KEY = 'lab05_product_draft';

export default function ManageProductPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<CategoryItem[]>([]);

  const savedDraft = (() => {
    try {
      return JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}');
    } catch {
      return {};
    }
  })();

  const [name, setName] = useState<string>(savedDraft.name ?? '');
  const [price, setPrice] = useState<string>(savedDraft.price ?? '');
  const [stock, setStock] = useState<string>(savedDraft.stock ?? '1');
  const [categoryId, setCategoryId] = useState<string>(savedDraft.categoryId ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ name, price, stock, categoryId }),
    );
  }, [name, price, stock, categoryId]);

  useEffect(() => {
    apiClient.get<CategoryItem[]>('/categories').then((res) => {
      setCategories(res.data);
      if (!savedDraft.categoryId && res.data.length > 0) {
        setCategoryId(String(res.data[0].id));
      }
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await apiClient.post('/products', {
        name: name.trim(),
        price: Number(price),
        stock: Number(stock),
        categoryId: Number(categoryId),
      });
      sessionStorage.removeItem(DRAFT_KEY);
      navigate('/');
    } catch (err: unknown) {
      const response = typeof err === 'object' && err !== null && 'response' in err
        ? (err as { response?: { data?: { message?: unknown } } }).response
        : undefined;
      const msg = response?.data?.message;
      setError(
        Array.isArray(msg)
          ? msg.map(String).join(', ')
          : typeof msg === 'string'
            ? msg
            : 'บันทึกข้อมูลไม่สำเร็จ',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-xl font-bold text-slate-900">เพิ่มสินค้าใหม่เข้าร้านค้า</h1>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">ชื่อสินค้า</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="เช่น Mechanical Keyboard RGB"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">ราคา (บาท)</label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">จำนวนสต็อก</label>
            <input
              type="number"
              required
              min="1"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">หมวดหมู่สินค้า</label>
          <select
            required
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="" disabled>
              -- เลือกหมวดหมู่ --
            </option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'กำลังบันทึก...' : 'บันทึกสินค้าใหม่'}
        </button>
      </form>
    </div>
  );
}