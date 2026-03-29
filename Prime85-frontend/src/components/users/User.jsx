import { useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { useAuth } from '../../contexts/auth';

export default function Shoot({ id, name, email, phone_number, rate, url='./'}) {
  const navigate = useNavigate();
  const handleRowClick = () => {
    navigate('/users/' + id);
  };

  const { user } = useAuth();

  const phone = parsePhoneNumberFromString('+' + phone_number);

  return (
    <tr onClick={handleRowClick} style={{ cursor: 'pointer' }}>
      <td className="text-center">{name}</td>
      <td className="d-none d-xl-table-cell text-center">{email}</td>
      <td className="d-none d-lg-table-cell text-center">{phone.formatInternational()}</td>
      <td className="d-none d-md-table-cell text-center">€{rate.toFixed(2)}/h</td>
      <td className="pe-3 pe-md-0 pe-3">

        {user.id ==id && (
          <NavLink
            className={'btn btn-primary fs-6 w-100 p-0'}
            onClick={(e) => e.stopPropagation()}
            to={url + 'edit/' + id}>
            <i className="fa-regular fa-pen-to-square"></i>
          </NavLink >
        )}
      </td>
    </tr>
  );
}
