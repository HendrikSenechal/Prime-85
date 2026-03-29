import { useParams } from 'react-router-dom';
import { getById, save } from '../../api';
import useSWRMutation from 'swr/mutation';

//import { parsePhoneNumberFromString } from 'libphonenumber-js';

import useSWR from 'swr';
import AsyncData from '../../components/AsyncData';
import ClientForm from '../../components/clients/ClientForm';

export default function ClientAddOrEditPage() {
  const { clientId } = useParams();
  const idAsNumber = Number(clientId);

  const {
    data: client,
    error: clientError,
    isLoading: clientLoading,
  } = useSWR(clientId ? `clients/${idAsNumber}` : null, getById);

  console.log(client);

  const { trigger: saveClient, error: saveError } = useSWRMutation(
    'clients',
    save,
  );

  /*const phone = parsePhoneNumberFromString(
    '+' + shoot.commission.client.phone_number,
  );*/

  return (
    <div className="container-fluid p-0">
      <AsyncData loading={clientLoading} error={clientError || saveError}>
        <ClientForm client={client} saveClient={saveClient}/>
      </AsyncData>

    </div>
  );
}
