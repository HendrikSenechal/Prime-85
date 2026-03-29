import { useParams } from 'react-router-dom';
import useSWR from 'swr';
import ShootTable from '../../components/shoots/ShootTable';
import AsyncData from '../../components/AsyncData';
import { deleteById, getById } from '../../api';
import { useNavigate } from 'react-router-dom';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import BodyButton from '../../components/BodyButton';
import DetailElement from '../../components/DetailElement';
import IdNotFound from '../../components/IdNotFound';
import DetailBar from '../../components/DetailBar';
import { useState, useCallback } from 'react';

export default function CommissionDetail() {
  const { commissionId } = useParams();
  const idAsNumber = Number(commissionId);
  const navigate = useNavigate();

  const {
    data: commission,
    error: commissionError,
    isLoading: commissionLoading,
  } = useSWR(commissionId ? `commissions/${idAsNumber}` : null, getById);

  const [deleteError, setDeleteError] = useState(null);

  // Declare callbacks before any early return to satisfy rules-of-hooks
  const handleDelete = useCallback(async () => {
    const hasShoots = Array.isArray(commission?.shoots) && commission.shoots.length > 0;

    if (hasShoots) {
      setDeleteError(
        'Cannot delete this commission because it still has shoots. Please remove or reassign those shoots first.',
      );
      return;
    }

    try {
      setDeleteError(null);
      await deleteById('commissions', { arg: idAsNumber });
      navigate(-1);
    } catch (err) {
      setDeleteError(err?.message || 'An unexpected error occurred while deleting the commission.');
    }
  }, [commission, idAsNumber, navigate]);

  if (!commission) {
    return <IdNotFound objectName="Commission" />;
  }

  const phone =
    parsePhoneNumberFromString('+' + commission.client.phone_number) || null;

  return (
    <AsyncData loading={commissionLoading} error={commissionError}>
      <div className="container-fluid p-0">
        <DetailBar label={commission.name} editId={commissionId} handleDelete={handleDelete} />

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
                <DetailElement label="Name" value={commission.client.name} />
                <DetailElement
                  label="PhoneNumber"
                  value={phone ? phone.formatInternational() : commission.client.phone_number}
                />
                <DetailElement label="E-mail" value={commission.client.email} />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="invisible mb-4 d-none d-lg-block">Client</h4>
                <DetailElement label="Website" value="TODO" />
                <DetailElement label="Contactperson" value="TODO" />
                <DetailElement label="Address" value={commission.client.address} />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 mt-4 mt-xxl-0">Commission</h4>
                <DetailElement label="Name" value={commission.name} />
                <DetailElement label="Type" value={commission.type} />
                <DetailElement label="Location" value={commission.location} />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="invisible mb-4 mt-4 mt-xxl-0 d-none d-lg-block">Commission</h4>
                <DetailElement label="Description" value={commission.description} scroll />
              </div>
            </div>
          </div>
        </div>

        <div className="card p-4 mt-4 border-0 shadow-sm rounded-4">
          <div className="row g-3 align-items-end mb-3">
            <div className="col-12 col-md-6 col-lg-10">
              <h2 className="m-0">Shoots</h2>
            </div>
            <BodyButton icon={'fa-plus'} name={'New'} color={'primary'} url={'./shoots/add'} />
          </div>
          <ShootTable
            shoots={commission.shoots}
            showClient={false}
            largeTable={false}
            filterBool={false}
          />
        </div>
      </div>
    </AsyncData>
  );
}
