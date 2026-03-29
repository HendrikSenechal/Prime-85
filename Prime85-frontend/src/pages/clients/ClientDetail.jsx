import { useParams } from 'react-router-dom';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { deleteById, getById } from '../../api';
import { useNavigate } from 'react-router-dom';
import useSWR from 'swr';
import { useState, useCallback } from 'react';
import CommissionTable from '../../components/commissions/CommissionTable';
import AsyncData from '../../components/AsyncData';
import BodyButton from '../../components/BodyButton';
import DetailElement from '../../components/DetailElement';
import IdNotFound from '../../components/IdNotFound';
import DetailBar from '../../components/DetailBar';

export default function ClientDetail() {
  const { clientId } = useParams();
  const idAsNumber = Number(clientId);
  const navigate = useNavigate();

  const [deleteError, setDeleteError] = useState(null);

  const {
    data: client,
    error: clientError,
    isLoading: clientLoading,
  } = useSWR(clientId ? `clients/${idAsNumber}` : null, getById);
  
  const handleDelete = useCallback(async () => {
    const hasChildren =
      Array.isArray(client.commissions) && client.commissions.length > 0;

    if (hasChildren) {
      setDeleteError(
        `Cannot delete this client because they still have commissions.
        Please remove those commissions first.`,
      );
      return;
    }

    try {
      setDeleteError(null);
      await deleteById('clients', { arg: idAsNumber });
      navigate(-1);
    } catch (err) {
      setDeleteError(
        err?.message || 'An unexpected error occurred while deleting the client.',
      );
    }
  }, [client, idAsNumber, navigate]);

  if (!client) {
    return <IdNotFound objectName="Client" />;
  }

  const phone = parsePhoneNumberFromString('+' + client.phone_number);

  return (
    <AsyncData loading={clientLoading} error={clientError}>
      <div className="container-fluid p-0">
        <DetailBar label={client.name} editId={clientId} handleDelete={handleDelete} />

        {deleteError && (
          <div className="alert rounded-4 alert-danger mt-3" role="alert">
            {deleteError}
          </div>
        )}

        <div className="card border-0 shadow-sm mt-4 p-2 rounded-4">
          <div className="card-body">
            <div className="row">
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 text-dark">Client</h4>
                <DetailElement label="Name" value={client.name} />
                <DetailElement
                  label="Phone-number"
                  value={phone ? phone.formatInternational() : client.phone_number}
                />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="invisible mb-4 d-none d-lg-block">Client</h4>
                <DetailElement label="E-mail" value={client.email} />
                <DetailElement label="Website" value={'TODO'} />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="invisible mb-4 d-none d-xxl-block">Client</h4>
                <DetailElement label="Contactperson" value={'TODO'} />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="invisible mb-4 d-none d-xxl-block">Client</h4>
                <DetailElement label="Address" value={client.address} />
              </div>
            </div>
          </div>
        </div>

        <div className="card p-4 mt-4 border-0 shadow-sm rounded-4">
          <div className="row g-3 align-items-end mb-3">
            <div className="col-12 col-md-8 col-lg-10">
              <h2 className="m-0">Commissions</h2>
            </div>
            <BodyButton icon={'fa-plus'} name={'New'} color={'primary'} url={'./commissions/add'} />
          </div>
          <CommissionTable
            commissions={client.commissions}
            showClient={false}
            filterBool={false}
          />
        </div>
      </div>
    </AsyncData>
  );
}
