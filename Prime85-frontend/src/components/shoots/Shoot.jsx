import { dateFormat } from '../../utils/dateFormat';
import { useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import PaymentStatusPill from './PaymentStatusPill';
import TimePill from './TimePill';

export default function Shoot({ id, start, end, status, commission, user, calc, showClient=true, url = './'}) {
  const navigate = useNavigate();
  const handleRowClick = () => {
    navigate(url + id);
  };

  const endHour = new Date(end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false  });

  return (
    <tr onClick={handleRowClick} style={{ cursor: 'pointer' }}>
      <td className="d-none d-lg-table-cell text-left">{`${dateFormat.format(new Date(start))}-${endHour}`}</td>
      <td className="d-table-cell d-lg-none text-center">{`${dateFormat.format(new Date(start))}-${endHour}`}</td>

      <td className="fw-semibold d-none d-xl-table-cell text-center ps-5">
        <TimePill start={start} end={end} />
      </td>
      {showClient  && (
        <td className="d-none d-lg-table-cell text-center">
          {commission.client.name}
        </td>
      )}
      {user !== undefined  && (
        <td className="d-none d-lg-table-cell text-center">
          {user.name}
        </td>
      )}
      {user !== undefined  && (
        <td className="d-none d-lg-table-cell text-center">
          {`€${calc.earnings.toFixed(2)}`}
        </td>
      )}
      <td className="d-none d-xl-table-cell text-center pe-3 pe-xl-4">
        <PaymentStatusPill status={status} />
      </td>
      <td className="pe-3">
        <NavLink
          className={'btn btn-primary fs-6 w-100 p-0'}
          onClick={(e) => e.stopPropagation()}
          to={url + 'edit/' + id}>
          <i className="fa-regular fa-pen-to-square"></i>
        </NavLink >
      </td>
    </tr>
  );
}
