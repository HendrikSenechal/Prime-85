import { useParams } from 'react-router-dom';
import { getById, save, getAll } from '../../api';
import useSWRMutation from 'swr/mutation';

import useSWR from 'swr';
import AsyncData from '../../components/AsyncData';
import ShootForm from '../../components/shoots/ShootForm';

export default function ShootAddOrEditPage() {
  const { shootId, commissionId } = useParams();

  const shootIdConst = Number(shootId);

  const {
    data: shoot,
    error: shootError,
    isLoading: shootLoading,
  } = useSWR(shootIdConst ? `shoots/${shootIdConst}` : null, getById);

  const {
    data: users = [],
    error: usersError,
    isLoading: usersLoading,
  } = useSWR('users', getAll);

  const { trigger: saveShoot, error: saveError } = useSWRMutation(
    'shoots',
    save,
  );

  return (
    <div className="container-fluid p-0">
      <AsyncData loading={shootLoading || usersLoading} error={usersError || saveError || shootError}>
        <ShootForm shoot={shoot} saveShoot={saveShoot} commissionId={commissionId} photographers={users}/>
      </AsyncData>
    </div>
  );
}
