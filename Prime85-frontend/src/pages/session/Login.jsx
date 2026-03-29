import { useNavigate, useLocation, NavLink } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useAuth } from '../../contexts/auth';
import Error from '../../components/Error';
import bgImg from '../../assets/loginBackground.jpg';

const initialValues = {
  email: '',
  password: '',
};

const validate = (values) => {
  const errors = {};
  if (!values.email) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!values.password) {
    errors.password = 'Password is required';
  }
  return errors;
};

export default function Login() {
  const { search } = useLocation();
  const { error, loading, login } = useAuth();
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  const onSubmit = async (values, { setSubmitting }) => {
    const loggedIn = await login(values.email.trim().toLowerCase(), values.password);
    if (loggedIn) {
      const params = new URLSearchParams(search);
      navigate({
        pathname: params.get('redirect') || '/',
        replace: true,
      });
    }
    setSubmitting(false);
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100 w-100"
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <NavLink
        to="/login/about"
        className="btn btn-info position-absolute top-0 end-0 m-4 p-1 border-white rounded-pill login-card"
        title="More information"
      >
        <i className="fas fa-info text-white" style={{ marginRight: '2px', marginLeft: '2px' }}></i>
      </NavLink>

      <div
        className="card login-card rounded-4 shadow-lg p-4 mb-5"
        style={{ maxWidth: '500px', width: '100%' }}
      >
        <Formik initialValues={initialValues} validate={validate} onSubmit={onSubmit}>
          {({ isSubmitting, touched, errors }) => (
            <Form className="d-flex flex-column">
              <h1 className="mb-3 text-center">Sign in</h1>

              <Error error={error} />

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email:
                </label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  data-cy="email_input"
                  className={`form-control ${
                    touched.email && errors.email ? 'is-invalid' : ''
                  }`}
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="invalid-feedback d-block"
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <label htmlFor="password" className="form-label">
                  Password:
                </label>
                <Field
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  data-cy="password_input"
                  className={`form-control ${
                    touched.password && errors.password ? 'is-invalid' : ''
                  }`}
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="invalid-feedback d-block"
                />
              </div>

              <div className="d-flex flex-column align-items-center">
                <button
                  type="submit"
                  className="btn btn-primary w-100 mb-3"
                  disabled={loading || isSubmitting}
                  data-cy="submit_btn"
                >
                  Sign in
                </button>
                <a
                  className="btn btn-danger w-100 mb-3"
                  href={`${API_URL}/auth/google`}
                  data-cy="google_btn"
                >
                  <i className="fab fa-google me-2" aria-hidden /> Login with Google
                </a>
                <NavLink to="/register">Register</NavLink>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
