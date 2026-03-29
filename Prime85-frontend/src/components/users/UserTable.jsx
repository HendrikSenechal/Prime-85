import User from '../users/User'; 
import AsyncData from '../AsyncData';
import { useMemo  } from 'react';

import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';

export default function UserTable ({users = [], error = null, isLoading = false, search = ''}) {
  const filteredUsers = useMemo(() => {
    const q = (search || '').toLowerCase();
    return users.filter((c) => (c?.details || '').toLowerCase().includes(q));
  }, [search, users]);

  if ('commission' in users) {
    console.log('Shoot has a commission property (may be undefined)');
  }

  return(
    <SimpleBar
      style={{ maxHeight: '534px',
        borderRadius: '0.4rem', overflow: 'auto' }}
      autoHide={false} >
      <table className="table table-striped m-0 table-hover m-0">
        <thead className="table-dark">
          <tr  className="position-sticky top-0 bg-dark">
            <th className="d-table-cell d-lg-table-cell text-center">Name</th>
            <th className="d-none d-xl-table-cell text-center">E-mail</th>
            <th className="d-none d-lg-table-cell text-center">Phone-number</th>
            <th className="d-none d-md-table-cell text-center">Rate</th>
            <th className="text-center pe-3 pe-md-0 pe-4" style={{ width: '88px' }}>Edit</th>
          </tr>
        </thead>
        <tbody className='overflow-auto'>
          <AsyncData loading={isLoading} error={error}>
            { filteredUsers.sort((a,b) => a.name.localeCompare(b.name)).map((user) =>
              <User key={user.id} {...user}/>)
            }
          </AsyncData>
        </tbody>
      </table>
    </SimpleBar>
  );
}

