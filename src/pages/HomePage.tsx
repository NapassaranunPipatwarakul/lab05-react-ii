import { useEffect, useState } from 'react';
import { apiClient } from '../api/client';
import ProductCard from '../components/ProductCard';
import StatCard from '../components/StatCard';
import { Product } from '../types/product';

export default function HomePage() {
    const [data, setData] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setIsLoading(true);
        setError(null);
        apiClient
            .get<Product[]>('/products')
            .then((res) => setData(res.data))
            .catch((err) => setError(err.message || 'เกิดข้อผิดพลาดในการโหลดข้อมูล'))
            .finally(() => setIsLoading(false));
    }, []);

    if (isLoading) {
        return <div className='text-center rounded-xl border border-slate-200 bg-white p-10 text-slate-600'>กำลังโหลด...</div>;
    }

    if (error) {
        return (
        <div className='text-center text-rose-700 bg-rose-50 border-rose-200 rounded-xl border border-slate-200 bg-white p-6'>
        <p className='mt-2 font-bold text-sm text-slate-500'>เกิดข้อผิดพลาด</p>
        <p className='mt-2 font-bold text-sm text-slate-500'>รายละเอียด: {error} (กรุณาตรวจสอบ Backend)</p>
        </div>

        );
    }

    return(
        <div className='space-y-4'>
            <h1 className='text-2xl font-bold text-slate-900'>หน้าแรก: แคตตาล็อกสินค้า</h1>
            <p className='text-slate-600'>ทดลองคลิกไปหน้ารายละเอียดสินค้าตัวอย่าง:</p>
            <Link to="/products/5" className='inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white'>
                ดูรายละเอียดสินค้า ID 5
            </Link>
        </div>
    );
}