import { useMemo } from 'react';
import AsyncData from '../AsyncData';
import Commission from './Commission';

import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';

export default function CommissionTable( {
  commissions = [],
  error = null,
  isLoading = false,
  search ='',
  showClient=true,
  filterOneState,
  filterTwoState,
  filterBool = true,
} ) {

  const url = showClient ? './' : './commissions/';

  const filteredCommissions = useMemo(() => {
    if (!filterBool) {
      return commissions;
    }

    const q = (search || '').trim().toLowerCase();
    const statusOneFilter = String(filterOneState ?? 'all').toLowerCase(); // be robust to 'ALL'
    const statusTwoFilter = String(filterTwoState ?? 'all').toLowerCase(); // be robust to 'ALL'
    
    console.log('One ', statusOneFilter, ' Two ', statusTwoFilter);

    return commissions.filter((c) => {
      // 1) status filter (if not "all")
      const commissionType = String(c?.type || '').toLowerCase();
      const matchesType =
          statusOneFilter === 'all' ? true : commissionType === statusOneFilter;
  
      const clientFilter = String(c?.client.name || '').toLowerCase();
      const matchesClient =
          statusTwoFilter === 'all' ? true : clientFilter === statusTwoFilter;
  
      if (!matchesType) return false;
      if (!matchesClient) return false;
  
      // 2) text search
      if (!q) return true;
      
      //name client type location

      const name = (c?.name || '').toLowerCase();
      const client = (c?.client?.name || c?.client || '').toLowerCase();
      const type = (c?.type || '').toLowerCase();
      const location = (c?.location || '').toLowerCase();

      // Make a couple of searchable date strings (guard invalid dates)

      return [name, client, type, location]
        .some((field) => field.includes(q));
    });
  }, [commissions, search, filterOneState, filterTwoState]);

  return (
    <SimpleBar
      style={{ maxHeight: showClient ? '534px' : '385px', borderRadius: '0.4rem', overflow: 'auto' }}
      autoHide={false} >
      <table className="table table-striped table-hover m-0" >
        <thead className="table-dark">
          <tr>
            <th className="text-center">Name</th>
            {showClient && (
              <th className="d-none d-lg-table-cell text-center">Client</th>
            )}
            <th className="d-none d-xxl-table-cell text-center" style={{ width: '150px' }}>Type</th>
            <th className="d-none d-xl-table-cell text-center">Location</th>
            {showClient && (
              <th className="d-none d-md-table-cell text-center pe-5">Shoots</th>
            )}
            <th className="text-center pe-4" style={{ width: '88px' }}>Edit</th>
          </tr>
        </thead>
        <tbody>
          <AsyncData loading={isLoading} error={error}>
            { filteredCommissions.sort((a,b) => a.name.localeCompare(b.name)).map((commission) =>
              <Commission key={commission.id} {...commission} showClient={showClient} url={url}/>)
            }
          </AsyncData>
        </tbody>
      </table>
    </SimpleBar>

  );
}
