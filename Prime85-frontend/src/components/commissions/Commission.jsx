import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function Commission({id, name, type, location, client, _count, showClient=true, url ='./'}) {
  const navigate = useNavigate();
  const handleRowClick = () => {
    navigate(url + id);
  };

  return (
    <tr onClick={handleRowClick} style={{ cursor: 'pointer' }}>
      <td>{name}</td>
      {showClient && (
        <td className="d-none d-lg-table-cell">{client.name}</td>
      )}
      <td className="d-none d-xxl-table-cell text-center">{type}</td>
      <td className="d-none d-xl-table-cell text-center">{location}</td>
      {showClient && (
        <td className="d-none d-md-table-cell pe-5 text-center">{_count?.shoots }</td>
      )}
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