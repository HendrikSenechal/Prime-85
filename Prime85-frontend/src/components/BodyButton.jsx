import { useNavigate } from 'react-router-dom';

export default function BodyButton({
  icon = 'fa-arrow-rotate-left',
  name = 'Return',
  color = 'dark',
  url = '',
  handleClick = () => {},
}) {
  const navigate = useNavigate();

  const handleFunction = async (e) => {
    const result = await handleClick(e);

    if (result === false) return;

    if (url) {
      navigate(url);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="col-12 col-md-6 col-lg-2">
      <button
        type="button"
        className={`btn btn-${color} w-100 d-flex align-items-center justify-content-center`}
        onClick={handleFunction}
      >
        <i className={`fa-solid ${icon} my-1`}></i>
        <span className="d-block d-lg-none d-xxl-block ms-2">{name}</span>
      </button>
    </div>
  );
}
