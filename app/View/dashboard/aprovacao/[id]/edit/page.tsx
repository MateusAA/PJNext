import Form from '@/app/ui/aprovacao/form-ap';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchCustomersById } from '@/app/lib/customers/data';
import { fetchUsersByIdVendedor } from '@/app/lib/users/data';
import { notFound } from 'next/navigation';
import { getUser } from '@/app/lib/DAL';

export default async function Page({ params }: { params: { id: string } }) {
    const id = params.id;
    const user = await getUser();
    const customer = await fetchCustomersById(id, user.id_grupo === 5 ? user.id : null);
    if (!customer) notFound();
    const allSellers = await fetchUsersByIdVendedor();
    const usersVender = user.id_grupo === 5
        ? allSellers.filter((seller) => seller.id === user.id)
        : allSellers;


    return (
        <main>
            <Breadcrumbs
                breadcrumbs={[
                    { label: 'Aprovação de Cliente', href: '/dashboard/customers' },
                    {
                        label: 'Aprovar x Reprovar',
                        href: `/dashboard/customers/${id}/edit`,
                        active: true,
                    },
                ]}
            />
            <Form customer={customer} usersVender={usersVender} />
        </main>
    );
}

