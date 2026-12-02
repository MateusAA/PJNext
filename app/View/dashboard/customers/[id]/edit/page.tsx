import Form from '@/app/ui/customers/edit-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomersById } from '@/app/lib/customers/data';
import { fetchUsersByIdVendedor } from '@/app/lib/users/data';
import { getUser } from '@/app/lib/DAL';
import { notFound } from 'next/navigation';

export default async function Page({ params }: { params: { id: string } }) {
    const id = params.id;
    const user = await getUser();
    const sellerId = user.id_grupo === 5 ? user.id : null;
    const [customer, allSellers] = await Promise.all([
        fetchCustomersById(id, sellerId),
        fetchUsersByIdVendedor(),
    ]);
    if (!customer) notFound();
    const usersVender = user.id_grupo === 5
        ? allSellers.filter((seller) => seller.id === user.id)
        : allSellers;


    return (
        <main>
            <Breadcrumbs
                breadcrumbs={[
                    { label: 'Cliente', href: '/dashboard/customers' },
                    {
                        label: 'Editar Cliente',
                        href: `/dashboard/customers/${id}/edit`,
                        active: true,
                    },
                ]}
            />
            <Form customer={customer} usersVender={usersVender} />
        </main>
    );
}

