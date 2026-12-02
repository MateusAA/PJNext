'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { UsersRespon } from '@/app/lib/definitions';

export default function SellerFilter({ sellers }: { sellers: UsersRespon[] }) {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const handleChange = (sellerId: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', '1');
        if (sellerId) params.set('seller', sellerId);
        else params.delete('seller');
        router.replace(`${pathname}?${params.toString()}`);
    };

    return (
        <label className="block min-w-48">
            <span className="sr-only">Filtrar clientes por vendedor</span>
            <select
                value={searchParams.get('seller') ?? ''}
                onChange={(event) => handleChange(event.target.value)}
                className="block w-full rounded-md border border-gray-200 bg-white px-7 py-[9px] text-sm outline-2"
            >
                <option value="">Todos os vendedores</option>
                {sellers.map((seller) => (
                    <option key={seller.id} value={seller.id}>{seller.name}</option>
                ))}
            </select>
        </label>
    );
}
