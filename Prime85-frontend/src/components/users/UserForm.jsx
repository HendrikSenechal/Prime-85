import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import BodyButton from '../BodyButton';

const EMPTY_USER = {
  id: undefined,
  name: undefined,
  email: undefined,
  phone_number: undefined,
  rate: undefined,
};

const Schema = Yup.object({
  name: Yup.string().required('Name is required'),
  email: Yup.string()
    .required('E-mail is required')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid e-mail address'),
  phone_number: Yup.string()
    .required('Phone-number is required')
    .matches(/^\+?[0-9()\-\s]+$/, 'Use digits, spaces, (), - and optional leading +')
    .test('len-min', 'Phone number is too short', (val) => {
      const digits = String(val ?? '').replace(/\D/g, '');
      return digits.length >= 8;
    })
    .test('len-max', 'Phone number is too long', (val) => {
      const digits = String(val ?? '').replace(/\D/g, '');
      return digits.length <= 15;
    }),
  rate: Yup.number()
    .typeError('Rate must be a number')
    .required('Rate is required'),
});

export default function UserForm({ user = EMPTY_USER, saveUser }) {
  const navigate = useNavigate();

  const initialValues = useMemo(
    () => ({
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone_number: user?.phone_number
        ? `+${String(user.phone_number).replace(/^\+/, '')}`
        : '+32',
      rate: user?.rate ?? '',
    }),
    [user],
  );

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const sanitizedPhone = String(values.phone_number ?? '')
        .trim()
        .replace(/^\++/, '');

      await saveUser(
        {
          id: user?.id,
          ...values,
          phone_number: sanitizedPhone,
        },
        { throwOnError: false, onSuccess: () => navigate(-1) },
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={Schema}
      onSubmit={handleSubmit}
      validateOnBlur
      validateOnChange={false}
    >
      {({ isSubmitting }) => (
        <Form>
          <div className="card border-0 shadow-sm p-1 rounded-4">
            <div className="card-body d-flex row g-3 align-items-end">
              <h3 className="col-12 col-md-12 col-lg-8 text-dark mb-0">
                {user.id ? `Edit client: ${user.name}` : 'Add'}
              </h3>
              <BodyButton
                icon="fa-xmark"
                name="Cancel"
                color="danger text-black"
                disabled={isSubmitting}
              />
              <div className="col-12 col-md-6 col-lg-2">
                <button
                  type="submit"
                  className="btn btn-success w-100 d-flex align-items-center justify-content-center"
                  data-cy="submit_client"
                  disabled={isSubmitting}
                >
                  <i className="fa-solid fa-check my-1"></i>
                  <span className="d-block d-lg-none d-xxl-block ms-2">confirm</span>
                </button>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm mt-4 p-2 rounded-4">
            <div className="card-body">
              <div className="row">
                <div className="col-12 col-lg-6">
                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="name">Name:</label>
                    <Field
                      id="name"
                      name="name"
                      type="text"
                      className="form-control"
                      data-cy="name_input"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="name" />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="email">E-mail</label>
                    <Field
                      id="email"
                      name="email"
                      type="text"
                      className="form-control"
                      data-cy="email_input"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="email" />
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-6">
                  <div className="mb-3">
                    {/* Phone number */}
                    <label className="form-label" htmlFor="phone_number">Phone-number</label>
                    <Field
                      id="phone_number"
                      name="phone_number"
                      type="text"
                      className="form-control"
                      data-cy="phone_number_input"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="phone_number" />
                    </div>

                    {/* Rate */}
                    <label className="form-label mt-3" htmlFor="rate">Rate</label>
                    <Field
                      id="rate"
                      name="rate"
                      type="number"
                      className="form-control"
                      data-cy="rate"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="rate" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
