import { useParams, useLocation } from 'react-router-dom';
import { getById, save } from '../../api';
import useSWRMutation from 'swr/mutation';

//import { parsePhoneNumberFromString } from 'libphonenumber-js';

import useSWR from 'swr';
import AsyncData from '../../components/AsyncData';
import CommissionForm from '../../components/commissions/CommissionForm';

export default function CommissionAddOrEditPage() {
  const { clientId, commissionId } = useParams();
  const location = useLocation();

  let clientIdLet = null;
  const commissionIdConst = Number(commissionId);

  if (location.pathname.includes('/clients/')) {
    clientIdLet = Number(clientId);
  } else {
    clientIdLet = null;
  }

  const {
    data: commission,
    error: commissionError,
    isLoading: commissionLoading,
  } = useSWR(commissionIdConst ? `commissions/${commissionIdConst}` : null, getById);

  const { trigger: saveCommission, error: saveError } = useSWRMutation(
    'commissions',
    save,
  );

  return (
    <div className="container-fluid p-0">
      <AsyncData loading={commissionLoading} error={commissionError || saveError}>
        <CommissionForm commission={commission} saveCommission={saveCommission} clientId={clientIdLet}/>
      </AsyncData>
    </div>
  );
}
