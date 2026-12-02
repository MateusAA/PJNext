import { lusitana } from '@/app/ui/font';
import Search from '@/app/ui/search';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
import { PencilIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { fetchCustomersContact, fetchTreatmentType, fetchReturnType } from '@/app/lib/contato/data';
import  Table  from '@/app/ui/contato/table';
import { getUser } from '@/app/lib/DAL';
import { fetchUsersByIdVendedor } from '@/app/lib/users/data';
import SellerFilter from '@/app/ui/customers/seller-filter';


export default async function Page({
  searchParams,
}: {
  searchParams?: {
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

  const [contact, typeTreatment, typeReturn, sellers] = await Promise.all([
    fetchCustomersContact(query, sellerId),
    fetchTreatmentType(),
    fetchReturnType(),
    isSeller ? Promise.resolve([]) : fetchUsersByIdVendedor(),
  ]);

  return (
    <div className="w-full">
      <h1 className={`${lusitana.className} mb-8 text-xl md:text-2xl`}>
        Contatos
      </h1>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Search placeholder="Pesquisar contatos..." />
        {!isSeller && <SellerFilter sellers={sellers} />}
      </div>
      {<Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table contact={contact} typeTreatment={typeTreatment} typeReturn={typeReturn}/>
      </Suspense>}
    </div>
  );
}
