import { Link, useParams } from 'react-router-dom';

export default function ProductDetailPage() {
    const { id } = useParams<{ id: string }>();
    console.log('Product ID from useParams:', id);
    return(
        <div className='space-y-4'>
            <Link to="/" className='text-sm font-medium text-indigo-600 hover:underline'>← กลับไปหน้าแรก</Link>
            <h1 className='text-2xl font-bold text-slate-900'>หน้ารายละเอียดสินค้า ID: {id}</h1>
        </div>
    );
}