import { useState } from 'react';
import { getAll } from '../../api';
import useSWR from 'swr';
import FilterCard from '../../components/FilterCard';
import CommissionTable from '../../components/commissions/CommissionTable';
import AsyncData from '../../components/AsyncData';

const filterListOne = [
  { value: 'all',    label: 'All' },
  { value: 'Portrait',  label: 'Portrait' },
  { value: 'Landscape',label: 'Landscape' },
  { value: 'Street',  label: 'Street' },
  { value: 'Sports',  label: 'Sports' },
  { value: 'Event',label: 'Event' },
  { value: 'Wedding',  label: 'Wedding' },
  { value: 'Commercial',  label: 'Commercial' },
  { value: 'Product',label: 'Product' },
  { value: 'Nightlife',  label: 'Nightlife' },
  { value: 'Concert',  label: 'Concert' },
  { value: 'Festival',label: 'Festival' },
  { value: 'Theatre',  label: 'Theatre' },
];

export default function CommissionTablePage() {
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');

  const [filterOneState, setFilterOneState] = useState('all');
  const [filterTwoState, setFilterTwoState] = useState('all');

  const { data: commissions = [], isLoading, error } = useSWR('/commissions', getAll);
  const { data: clients = [], clientsIsLoading, clientsError } = useSWR('/clients', getAll);

  return (
    <>
      <AsyncData loading={clientsIsLoading} error={clientsError}>
        <FilterCard
          text={text}
          setText={setText}
          setSearch={setSearch}

          filterListOne={filterListOne}
          filterListOneLabel="Type"
          filterOneState={filterOneState}
          setFilterOneState={setFilterOneState}

          filterListTwo={clients}
          filterListTwoLabel="Clients"
          filterTwoState={filterTwoState}
          setFilterTwoState={setFilterTwoState}
        />
      </AsyncData>
      <div className="card p-4 mt-4 border-0 shadow-sm rounded-4">
        <div className="row g-3 align-items-end mb-3">
          <div className="col-12 col-md-8 col-lg-10">
            <h2 className="m-0">Commissions</h2>
          </div>
        </div>
        {/* SimpleBar wrapper for overlay scrollbar */}
        <CommissionTable
          commissions={commissions}
          error={error}
          isLoading={isLoading}
          search={search}
          filterOneState={filterOneState}
          filterTwoState={filterTwoState}/>
      </div>
    </>
  );
}
