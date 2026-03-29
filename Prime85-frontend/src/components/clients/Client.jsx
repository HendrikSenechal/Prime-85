import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function Client({id, name, email, phone_number, vat_number}) {
  const navigate = useNavigate();
  const handleRowClick = () => {
    navigate('/clients/' + id);
  };
  
  const phone = parsePhoneNumberFromString('+' + phone_number);

  return (
    <tr onClick={handleRowClick} style={{ cursor: 'pointer' }} data-cy="client_table">
      <td data-cy="client_name">{name}</td>
      <td data-cy="client_email" className="d-none d-xl-table-cell">{email}</td>
      <td data-cy="client_phone_number" className="d-none d-lg-table-cell text-center">
        {phone.formatInternational()}
      </td>
      <td data-cy="client_vat_number" className="d-none d-xxl-table-cell text-center pe-5">{vat_number}</td>
      <td className="pe-4">
        <NavLink
          className={'btn btn-primary fs-6 w-100 p-0'}
          onClick={(e) => e.stopPropagation()}
          to={'./edit/' + id}>
          <i className="fa-regular fa-pen-to-square"></i>
        </NavLink >
      </td>
    </tr>
  );
}