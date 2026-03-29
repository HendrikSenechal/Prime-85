import { useParams } from 'react-router-dom';
import { useAuth } from '../../contexts/auth';
import { getById, deleteById } from '../../api';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { useNavigate } from 'react-router-dom';
import useSWR from 'swr';
import { useState, useCallback } from 'react';
import ShootTable from '../../components/shoots/ShootTable';
import AsyncData from '../../components/AsyncData';
import DetailElement from '../../components/DetailElement';
import IdNotFound from '../../components/IdNotFound';
import DetailBar from '../../components/DetailBar';

export default function UserDetail({ me = false }) {
  const { userId } = useParams();
  const { user } = useAuth();

  const resolvedId =
    me ? 'me' : userId != null && !Number.isNaN(Number(userId)) ? Number(userId) : null;

  const navigate = useNavigate();

  const {
    data: viewUser,
    error: userError,
    isLoading,
  } = useSWR(resolvedId != null ? `users/${resolvedId}` : null, getById);

  const [deleteError, setDeleteError] = useState(null);

  // Define hook-based callbacks BEFORE any early return
  const handleDelete = useCallback(async () => {
    const hasShoots = Array.isArray(viewUser?.shoots) && viewUser.shoots.length > 0;

    if (hasShoots) {
      setDeleteError(
        'Cannot delete this user because they still have shoots. Please remove or reassign those shoots first.',
      );
      return;
    }

    try {
      setDeleteError(null);
      await deleteById('users', { arg: resolvedId });
      navigate(-1);
    } catch (err) {
      setDeleteError(err?.message || 'An unexpected error occurred while deleting the user.');
    }
  }, [viewUser, resolvedId, navigate]);

  if (!viewUser) {
    return <IdNotFound objectName="User" />;
  }

  const phone = parsePhoneNumberFromString('+' + viewUser.phone_number);

  const editBool = user.id === viewUser.id;

  return (
    <AsyncData loading={isLoading} error={userError}>
      <div className="container-fluid p-0">
        <DetailBar
          label={viewUser.name}
          editId={viewUser.id}
          editBool={editBool}
          handleDelete={handleDelete}
          url={resolvedId === 'me' ? './edit/' : '../edit'}

        />

        {deleteError && (
          <div className="alert rounded-4 alert-danger mt-3" role="alert">
            {deleteError}
          </div>
        )}

        <div className="card border-0 shadow-sm mt-4 p-2 rounded-4">
          <div className="card-body">
            <div className="row">
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 text-dark">User</h4>
                <DetailElement label="Name" value={viewUser.name} />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="invisible mb-4 d-none d-lg-block">User</h4>
                <DetailElement label="E-mail" value={viewUser.email} />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 mt-4 mt-xxl-0 invisible d-none d-xxl-block">User</h4>
                <DetailElement
                  label="Phone-number"
                  value={phone ? phone.formatInternational() : viewUser.phone_number}
                />
              </div>
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 mt-4 mt-xxl-0 invisible d-none d-xxl-block">User</h4>
                <DetailElement label="rate" value={`€${viewUser.rate.toFixed(2)}/h`} scroll />
              </div>
            </div>
          </div>
        </div>

        <div className="card p-4 mt-4 border-0 shadow-sm rounded-4">
          <div className="row g-3 align-items-end mb-3">
            <div className="col-12 col-md-8 col-lg-10">
              <h2 className="m-0">Shoots</h2>
            </div>
          </div>
          <ShootTable shoots={viewUser.shoots} showClient={true} largeTable={false} />
        </div>
      </div>
    </AsyncData>
  );
}
