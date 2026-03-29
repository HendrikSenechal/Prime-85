import { useParams } from 'react-router-dom';
import { getById, save } from '../../api';
import useSWRMutation from 'swr/mutation';
import useSWR from 'swr';
import AsyncData from '../../components/AsyncData';
import UserForm from '../../components/users/UserForm';

export default function UserAddOrEditPage() {
  const { userId } = useParams();
  const idAsNumber = Number(userId);

  const {
    data: user,
    error: userError,
    isLoading: userLoading,
  } = useSWR(userId ? `users/${idAsNumber}` : null, getById);

  const { trigger: saveUser, error: saveError } = useSWRMutation(
    'users',
    save,
  );

  console.log('USER: ', user);

  return (
    <div className="container-fluid p-0">
      <AsyncData loading={userLoading} error={userError || saveError}>
        <UserForm user={user} saveUser={saveUser}/>
      </AsyncData>
    </div>
  );
}
