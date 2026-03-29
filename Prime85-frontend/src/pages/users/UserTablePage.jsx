import { useState } from 'react';
import FilterCard from '../../components/FilterCard';
import UserTable from '../../components/users/UserTable';
import { getAll  } from '../../api';
import useSWR from 'swr';

import 'simplebar-react/dist/simplebar.min.css';

export default function UserTablePage() {
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');
  
  const {
    data: users = [],
    isLoading,
    error,
  } = useSWR('/users', getAll);

  return (
    <>
      <FilterCard text={text} setText={setText} setSearch={setSearch} filtersBool={false}/>
      <div className="card p-4 mt-4 border-0 shadow-sm rounded-4">
        <div className="row g-3 align-items-end mb-3">
          <div className="col-12 col-md-8 col-lg-10">
            <h2 className="m-0">Users</h2>
          </div>
        </div>
        <UserTable users={users} isLoading={isLoading} error={error} search={search}/>
      </div>
    </>
  );
}