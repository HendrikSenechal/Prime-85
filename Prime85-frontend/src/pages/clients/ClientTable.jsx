import { useState, useMemo, useCallback } from 'react';
import FilterCard from '../../components/FilterCard';
import Client from '../../components/clients/Client';
import { getAll, deleteById } from '../../api';
import AsyncData from '../../components/AsyncData';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';
import BodyButton from '../../components/BodyButton';

export default function ClientTable() {
  const {
    data: clients = [],
    isLoading,
    error,
  } = useSWR('/clients', getAll);

  const { trigger: deleteClient, error: deleteError } = useSWRMutation(
    '/clients',
    deleteById,
  );

  const handleDeleteClient = useCallback(async (id) => {
    await deleteClient(id);
    alert('Client is removed');
  }, [deleteClient]);

  const [text, setText] = useState('');
  const [search, setSearch] = useState('');

  const filteredClients = useMemo(() => {
    const q = (search || '').toLowerCase();
    return clients.filter((client) => (client?.name || '').toLowerCase().includes(q));
  }, [search, clients]);

  return (
    <>
      <FilterCard text={text} setText={setText} setSearch={setSearch} filtersBool={false}/>
      <div className="card p-4 mt-4 border-0 shadow-sm rounded-4"  style={{ maxHeight: 'calc(100vh - 275px)' }}>
        <div className="row g-3 align-items-end mb-3">
          <div className="col-12 col-md-8 col-lg-10">
            <h2 className="m-0">Clients</h2>
          </div>
          <BodyButton icon={'fa-plus'}
            name={'New'}
            color={'primary'}
            url={'./add'}/>
        </div>
        <SimpleBar style={{ maxHeight: 'calc(100vh - 377px)', borderRadius: '0.4rem', overflow: 'auto' }}
          autoHide={false} >
          <table className="table table-striped rounded-3 m-0 table-hover overflow-hidden m-0">
            <thead className="table-dark">
              <tr  className="position-sticky top-0 bg-dark">
                <th className="text-center">Name</th>
                <th className="d-none d-xl-table-cell text-center">E-mail</th>
                <th className="d-none d-lg-table-cell text-center">Phone-number</th>
                <th className="d-none d-xxl-table-cell text-center pe-5" style={{width: '150px'}}>Vat-number</th>
                <th className="text-center pe-4" style={{width: '88px'}}>Edit</th>
              </tr>
            </thead>
            <tbody>
              <AsyncData loading={isLoading} error={error || deleteError}>
                { filteredClients.sort((a,b) => a.name.localeCompare(b.name)).map((client) =>
                  <Client key={client.id} {...client} onDelete={handleDeleteClient}/>)
                }
              </AsyncData>
            </tbody>
          </table>
        </SimpleBar>
      </div>
    </>
  );
}