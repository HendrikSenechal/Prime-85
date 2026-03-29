// ShootTablePage.jsx
import { useState } from 'react';
import FilterCard from '../../components/FilterCard';
import ShootTable from '../../components/shoots/ShootTable';
import { getAll } from '../../api';
import useSWR from 'swr';
import AsyncData from '../../components/AsyncData';

const filterListOne = [
  { value: 'all',    label: 'All' },
  { value: 'draft',  label: 'Draft' },
  { value: 'pending',label: 'Pending' },
  { value: 'payed',  label: 'Payed' },
];

export default function ShootTablePage() {
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');
  const [filterOneState, setFilterOneState] = useState('all');
  const [filterTwoState, setFilterTwoState] = useState('all');

  const { data: shoots = [], isLoading, error } = useSWR('/shoots', getAll);
  const { data: users = [], usersIsLoading, usersError } = useSWR('/users', getAll);

  return (
    <>
      <AsyncData loading={usersIsLoading} error={usersError}>
        <FilterCard
          text={text}
          setText={setText}
          setSearch={setSearch}

          filterListOne={filterListOne}
          filterListOneLabel="Payment status"
          filterOneState={filterOneState}          // <-- add
          setFilterOneState={setFilterOneState}

          filterListTwo={users}
          filterListTwoLabel="Photographers"
          filterTwoState={filterTwoState}          // <-- add
          setFilterTwoState={setFilterTwoState}
        />
      </AsyncData>

      <div className="card p-4 mt-4 border-0 shadow-sm rounded-4">
        <div className="row g-3 align-items-end mb-3">
          <div className="col-12 col-md-8 col-lg-10">
            <h2 className="m-0">Shoots</h2>
          </div>
        </div>
        
        <ShootTable
          shoots={shoots}
          error={error}
          isLoading={isLoading}
          search={search}
          filterOneState={filterOneState}
          filterTwoState={filterTwoState}
        />
      </div>
    </>
  );
}
