import { Link, useLocation } from 'react-router-dom';
import '@fontsource/kanit/300.css';
import '@fontsource/kanit/400.css';
import '@fontsource/kanit/500.css';
import '@fontsource/kanit/700.css';

export default function Navbar() {
    const { pathname } = useLocation();

    const linkClass = (path: string) => (
        pathname === path
            ? 'font-semibold text-white underline underline-offset-4'
            : 'text-slate-300 transition-colors hover:text-white'
    );
    return(
        <header className="bg-slate-900 text-white shadow-sm">
            <div style={{ fontFamily: "'Kanit', sans-serif" }} className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <Link to="/" className="flex items-center gap-2">
                    <span className="rounded-md bg-sky-500 px-2.5 py-1 text-sm font-bold text-white">
                        PC
                    </span>
                    <span className="text-lg font-bold tracking-tight">TechGear Store</span>
                </Link>
                <nav className="flex gap-6 text-sm font-medium text-slate-300">
                    <Link to="/" className={linkClass('/')}>หน้าสินค้า</Link>
                    <Link to="/manage" className={linkClass('/manage')}>เพิ่มสินค้า</Link>   
                    </nav>
            </div>
        </header>
    );
}