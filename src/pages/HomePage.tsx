import { useEffect, useState } from 'react';
import { apiClient } from '../api/client';
import ProductCard from '../components/ProductCard';
import StatCard from '../components/StatCard';
import type { Product } from '../types/product';

export default function HomePage() {
  const [data, setData] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 1) ค่าค้นหาและตัวกรองหมวดหมู่: เก็บลง sessionStorage (ผูกกับแท็บปัจจุบัน)
  const [searchTerm, setSearchTerm] = useState<string>(
    () => sessionStorage.getItem('lab05_search') ?? '',
  );
  const [selectedCategory, setSelectedCategory] = useState<string>(
    () => sessionStorage.getItem('lab05_category') ?? 'ALL',
  );

  // 2) รายการสินค้าที่ถูกใจ: เก็บลง localStorage (ถาวรข้ามเซสชัน)
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('lab05_favorites') ?? '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    sessionStorage.setItem('lab05_search', searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    sessionStorage.setItem('lab05_category', selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    localStorage.setItem('lab05_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      try {
        const res = await apiClient.get<Product[]>('/products');
        if (!cancelled) {
          setData(res.data);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  function toggleFavorite(id: number) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-600">
        กำลังโหลดข้อมูล...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
        <p className="font-bold">เกิดข้อผิดพลาดในการโหลดข้อมูลสินค้า</p>
        <p className="mt-1 text-sm">
          รายละเอียด: {error} (กรุณาตรวจสอบว่า Backend พอร์ต 3000 กำลังทำงานอยู่)
        </p>
      </div>
    );
  }

  const totalProducts = data.length;
  const lowStockCount = data.filter((p) => p.stock < 5).length;
  const categories = Array.from(
    new Set(data.map((p) => p.category?.name ?? `หมวดหมู่ #${p.categoryId}`)),
  );
  const totalCategories = categories.length;

  const filteredProducts = data.filter((product) => {
    const categoryName = product.category?.name ?? `หมวดหมู่ #${product.categoryId}`;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || categoryName === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-bold text-slate-900">สถิติภาพรวมร้านค้า (จากฐานข้อมูลจริง)</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard title="จำนวนสินค้าทั้งหมด" value={totalProducts} color="blue" />
          <StatCard title="สินค้าใกล้หมด (ต่ำกว่า 5 ชิ้น)" value={lowStockCount} color="blue" />
          <StatCard title="จำนวนหมวดหมู่" value={totalCategories} color="emerald" />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            แคตตาล็อกสินค้า ({filteredProducts.length} รายการ)
          </h2>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ค้นหาชื่อสินค้า..."
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="ALL">ทุกหมวดหมู่</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
            ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}