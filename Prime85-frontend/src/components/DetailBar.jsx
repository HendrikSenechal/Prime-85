import BodyButton from './BodyButton';
import { useNavigate } from 'react-router-dom';

export default function DetailBar({ label, editBool = true, handleDelete = () => {}, editId, url = '../edit/' }) {
  const navigate = useNavigate();
  
  const handleFunction = async (e) => {
    const result = await handleDelete(e);

    if (result === false) return;

    if (url) {
      navigate(url);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="card border-0 shadow-sm p-1 rounded-4">
      <div className="card-body d-flex row g-3 align-items-end">
        <h3
          className={`col-12 col-md-12 ${editBool ? 'col-lg-6' : 'col-lg-8'} text-dark mb-0`}
        >
          {label}
        </h3>

        <BodyButton />

        {editBool && (
          <BodyButton
            icon={'fa-pen-to-square'}
            name={'Edit'}
            color={'primary'}
            url={`${url}${editId}`}
          />
        )}
        <div className="col-12 col-md-6 col-lg-2">
          <button
            type="button"
            className='btn btn-danger w-100 d-flex align-items-center justify-content-center'
            data-cy="remove_btn"
            onClick={handleFunction}
          >
            <i className={'fa-solid fa-trash my-1'}></i>
            <span className="d-block d-lg-none d-xxl-block ms-2">Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
}
