import Shoot from './Shoot'; 
import AsyncData from '../AsyncData';
import { dateFormat } from '../../utils/dateFormat';
import { useMemo } from 'react';

import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';

export default function ShootTable ({
  shoots = [],
  error = null,
  isLoading = false,
  search = '',
  showClient = true,
  largeTable = true,
  filterBool = true,
  filterOneState,
  filterTwoState,
}) {
  const url = largeTable ? './' : './shoots/';

  const filteredShoots = useMemo(() => {
    if (!filterBool) {
      return shoots;
    }

    const q = (search || '').trim().toLowerCase();
    const statusOneFilter = String(filterOneState ?? 'all').toLowerCase(); // be robust to 'ALL'
    const statusTwoFilter = String(filterTwoState ?? 'all').toLowerCase(); // be robust to 'ALL'

    return shoots.filter((s) => {
    // 1) status filter (if not "all")
      const shootStatus = String(s?.status || '').toLowerCase();
      const matchesStatus =
      statusOneFilter === 'all' ? true : shootStatus === statusOneFilter;

      const photographer = String(s?.user?.name || '').toLowerCase();
      const matchesPhotographer =
      statusTwoFilter === 'all' ? true : photographer === statusTwoFilter;

      if (!matchesStatus) return false;
      if (!matchesPhotographer) return false;

      // 2) text search
      if (!q) return true;

      const details = (s?.details || '').toLowerCase();
      const client = (s?.client?.name || s?.client || '').toLowerCase();

      // Make a couple of searchable date strings (guard invalid dates)
      const startDate = new Date(s?.start);
      const startValid = !isNaN(startDate);
      const startLocale = startValid ? dateFormat.format(startDate).toLowerCase() : '';
      const startISO = startValid
        ? startDate.toISOString().slice(0, 16).replace('T', ' ').toLowerCase()
        : '';

      return [details, client, photographer, shootStatus, startLocale, startISO]
        .some((field) => field.includes(q));
    });
  }, [shoots, search, filterBool, filterOneState, filterTwoState]);

  if ('commission' in shoots) {
    console.log('Shoot has a commission property (may be undefined)');
  }

  return (
    <SimpleBar
      style={{ maxHeight: largeTable ? '534px' : '353px',
        borderRadius: '0.4rem', overflow: 'auto' }}
      autoHide={false}
    >
      <table className="table table-striped m-0 table-hover m-0">
        <thead className="table-dark">
          <tr className="position-sticky top-0 bg-dark">
            <th className="d-table-cell d-lg-none text-center">Date</th>
            <th className="d-none d-lg-table-cell text-center" style={{ width: '188px' }}>Date</th>
            <th className="d-none d-xl-table-cell text-center ps-5"></th>
            {showClient && (
              <th className="d-none d-lg-table-cell text-center">Client</th>
            )}
            {shoots[1]?.user !== undefined && (
              <th className="d-none d-lg-table-cell text-center">Photographer</th>
            )}
            {shoots[1]?.user !== undefined && (
              <th className="d-none d-lg-table-cell text-center">Earnings</th>
            )}
            <th className="d-none d-xl-table-cell text-center pe-3 pe-xl-4" style={{ width: '80px' }}></th>
            <th className="text-center" style={{ width: '80px' }}>Edit</th>
          </tr>
        </thead>
        <tbody className="overflow-auto">
          <AsyncData loading={isLoading} error={error}>
            {filteredShoots
              .sort((a, b) => String(a.start).localeCompare(String(b.start)))
              .map((shoot) => (
                <Shoot key={shoot.id} {...shoot} showClient={showClient} url={url} />
              ))}
          </AsyncData>
        </tbody>
      </table>
    </SimpleBar>
  );
}
