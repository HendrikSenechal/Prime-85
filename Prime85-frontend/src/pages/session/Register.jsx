import { useCallback } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useAuth } from '../../contexts/auth';
import Error from '../../components/Error';
import bgImg from '../../assets/loginBackground.jpg';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[0-9\-()\s]{7,}$/;

const RegisterSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string().matches(emailRegex, 'Enter a valid email').required('Email is required'),
  phone_number: Yup.string()
    .matches(phoneRegex, 'Enter a valid phone number')
    .required('Phone-number is required'),
  rate: Yup.number()
    .typeError('Rate must be a number')
    .min(0, 'Rate must be positive')
    .required('Rate is required'),
  password: Yup.string().required('Password is required'),
  confirmPassword: Yup.string()
    .required('Password confirmation is required')
    .oneOf([Yup.ref('password')], 'Passwords do not match'),
});

export default function Register() {
  const { error, loading, register } = useAuth();
  const navigate = useNavigate();

  const handleCancel = useCallback(() => {
    navigate(-1);
  }, [navigate]);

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
        className="btn btn-info position-absolute top-0 end-0 m-4 p-1 border-white rounded-pill bg-transparent"
        title="More information"
      >
        <i
          className="fas fa-info text-white"
          style={{ marginRight: '2px', marginLeft: '2px' }}
        />
      </NavLink>

      <div
        className="card border-white rounded-4 shadow-lg p-4 mb-5"
        style={{ maxWidth: '900px', backgroundColor: 'rgba(255, 255, 255, 0.90)', width: '100%' }}
      >
        <div className="container">
          <Formik
            initialValues={{
              name: '',
              email: '',
              phone_number: '',
              rate: '',
              password: '',
              confirmPassword: '',
            }}
            validationSchema={RegisterSchema}
            onSubmit={async (values, { setSubmitting }) => {
              const { name, email, phone_number, rate, password } = values;

              // Remove '+' if present at the start of phone_number
              const sanitizedPhone = phone_number.startsWith('+')
                ? phone_number.slice(1)
                : phone_number;

              try {
                const loggedIn = await register({
                  name,
                  email,
                  phone_number: sanitizedPhone,
                  rate,
                  password,
                });

                if (loggedIn) {
                  navigate({ pathname: '/', replace: true });
                }
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ touched, errors, isSubmitting }) => (
              <Form className="d-flex flex-column">
                <h1 className="text-center">Register</h1>

                <Error error={error} />

                <div className="row">
                  <div className="col">
                    {/* Name */}
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">Name</label>
                      <Field
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your Name"
                        autoComplete="name"
                        className={`form-control ${touched.name && errors.name ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">
                        <ErrorMessage name="name" />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Email</label>
                      <Field
                        id="email"
                        name="email"
                        type="text"
                        placeholder="your@email.com"
                        autoComplete="email"
                        className={`form-control ${touched.email && errors.email ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">
                        <ErrorMessage name="email" />
                      </div>
                    </div>

                    {/* Phone-number */}
                    <div className="mb-3">
                      <label htmlFor="phone_number" className="form-label">Phone-number</label>
                      <Field
                        id="phone_number"
                        name="phone_number"
                        type="text"
                        placeholder="+32478683011"
                        autoComplete="tel"
                        className={`form-control ${touched.phone_number && errors.phone_number ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">
                        <ErrorMessage name="phone_number" />
                      </div>
                    </div>
                  </div>

                  <div className="col">
                    {/* Rate */}
                    <div className="mb-3">
                      <label htmlFor="rate" className="form-label">Rate</label>
                      <Field
                        id="rate"
                        name="rate"
                        type="number"
                        placeholder="100"
                        autoComplete="off"
                        className={`form-control ${touched.rate && errors.rate ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">
                        <ErrorMessage name="rate" />
                      </div>
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">Password</label>
                      <Field
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        className={`form-control ${touched.password && errors.password ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">
                        <ErrorMessage name="password" />
                      </div>
                    </div>

                    {/* Confirm password */}
                    <div className="mb-3">
                      <label htmlFor="confirmPassword" className="form-label">Confirm password</label>
                      <Field
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        className={`form-control ${touched.confirmPassword
                          && errors.confirmPassword ? 'is-invalid' : ''}`}
                      />
                      <div className="invalid-feedback">
                        <ErrorMessage name="confirmPassword" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="clearfix">
                  <div className="btn-group float-end">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={loading || isSubmitting}
                    >
                      Register
                    </button>
                    <button
                      type="button"
                      className="btn btn-light"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}
