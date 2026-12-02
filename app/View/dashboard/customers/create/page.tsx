import Form from '@/app/ui/customers/create-form';
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs';
import { fetchUsersByIdVendedor } from '@/app/lib/users/data';
import { getUser } from '@/app/lib/DAL';

export default async function Page() {
    const user = await getUser();
    const sellers = await fetchUsersByIdVendedor();
    const usersVender = user.id_grupo === 5
        ? sellers.filter((seller) => seller.id === user.id)
        : sellers;

    return (
        <main>
            <Breadcrumbs
                breadcrumbs={[
                    { label: 'Clientes', href: 'View/dashboard/customers' },
                    {
                        label: 'Criar Cliente',
                        href: 'View/dashboard/customers/create',
                        active: true,
                    },
                ]}
            />
            <Form  usersVender={usersVender} />
        </main>
    );
}

