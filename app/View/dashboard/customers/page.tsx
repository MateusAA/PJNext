import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/customers/table';
import { CreateCustomers } from '@/app/ui/invoices/buttons';
import { lusitana } from '@/app/ui/font';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
import { fetchFilteredCustomers } from '@/app/lib/customers/data';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import { getUser } from '@/app/lib/DAL';
import { fetchUsersByIdVendedor } from '@/app/lib/users/data';
import SellerFilter from '@/app/ui/customers/seller-filter';

export default async function Page ({
    searchParams,
}: {
    searchParams ?: {
        query?: string;
        page?: string;
        seller?: string;
    };
}) {
    const query = searchParams?.query || '';
    const currentPage = Number(searchParams?.page) || 1;
    const user = await getUser();
    const isSeller = user.id_grupo === 5;
    const sellerId = isSeller ? user.id : searchParams?.seller || null;

    const [customers, sellers] = await Promise.all([
        fetchFilteredCustomers(query, sellerId),
        isSeller ? Promise.resolve([]) : fetchUsersByIdVendedor(),
    ]);

    return (
        <div className="w-full">
            <div className="mb-8 flex items-center justify-between gap-4">
                <h1 className={`${lusitana.className} text-xl md:text-2xl`}>
                    Clientes
                </h1>
                <Link
                    href="/View/cadastro-cliente"
                    className="flex h-10 items-center gap-2 rounded-lg border border-blue-600 px-4 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    <span>Formulário de Cadastro</span>
                    <ArrowTopRightOnSquareIcon className="h-5 w-5" />
                </Link>
            </div>
            <div className="mt-4 flex flex-col gap-2 md:mt-8 md:flex-row md:items-center">
                <Search placeholder="Pesquisar clientes..." />
                {!isSeller && <SellerFilter sellers={sellers} />}
                <CreateCustomers />
            </div>
            {<Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
            <Table customers={customers} />
            </Suspense>}
        </div>
    );
}
