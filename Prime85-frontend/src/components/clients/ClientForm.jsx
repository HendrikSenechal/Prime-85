// src/components/transactions/TransactionForm.jsx
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import BodyButton from '../BodyButton';

const EMPTY_CLIENT = {
  id: undefined,
  name: undefined,
  email: undefined,
  phone_number: undefined,
  address: undefined,
  vat_number: undefined,
};

// Yup schema matching your original validationRules
const Schema = Yup.object({
  name: Yup.string().required('Name is required'),

  email: Yup.string()
    .required('E-mail is required')
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid e-mail address'),

  phone_number: Yup.string()
    .required('Phone-number is required')
    .matches(/^\+?[0-9()\-\s]+$/, 'Use digits, spaces, (), - and optional leading +')
    .test('len-digits', 'Phone number is too short', (val) => {
      const digits = String(val ?? '').replace(/\D/g, '');
      return digits.length >= 8;
    })
    .test('len-digits-max', 'Phone number is too long', (val) => {
      const digits = String(val ?? '').replace(/\D/g, '');
      return digits.length <= 15;
    }),

  address: Yup.string().nullable(),
  
  vat_number: Yup.string()
    .required('VAT-number is required')
    .matches(/^\d{8,12}$/, 'VAT number should contain only 8–12 digits')
    .test('vat-min', 'VAT number is too short', (val) => {
      const digitsOnly = String(val ?? '').replace(/\D/g, '');
      return digitsOnly.length >= 8;
    })
    .test('vat-max', 'VAT number is too long', (val) => {
      const digitsOnly = String(val ?? '').replace(/\D/g, '');
      return digitsOnly.length <= 12;
    }),
});

export default function ShootForm({ client = EMPTY_CLIENT, saveClient }) {
  const navigate = useNavigate();

  const initialValues = useMemo(
    () => ({
      name: client?.name ?? '',
      email: client?.email ?? '',
      phone_number: client?.phone_number ?? '',
      address: client?.address ?? '',
      vat_number: client?.vat_number ?? '',
    }),
    [client],
  );

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      // Remove any leading "+" before sending
      const sanitizedPhone = String(values.phone_number ?? '').trim().replace(/^\+/, '');

      await saveClient(
        {
          id: client?.id,
          ...values,
          phone_number: sanitizedPhone,
        },
        {
          throwOnError: false,
          onSuccess: () => navigate(-1),
        },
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
                {client.id ? `Edit client: ${client.name}` : 'Add'}
              </h3>
              <BodyButton
                icon="fa-xmark"
                name="Cancel"
                color="danger text-black"
                disabled={isSubmitting}
                data-cy="cancel_client"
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
                      placeholder="Client Name"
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
                      placeholder="client@email.com"
                      data-cy="email_input"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="email" />
                    </div>
                  </div>

                  {/* Phone number */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="phone_number">Phone-number</label>
                    <Field
                      id="phone_number"
                      name="phone_number"
                      type="text"
                      className="form-control"
                      placeholder="+32478683011"
                      data-cy="phone_number_input"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="phone_number" />
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-6">
                  <div className="mb-3">
                    {/* Address (optional) */}
                    <label className="form-label" htmlFor="address">Address</label>
                    <Field
                      id="address"
                      name="address"
                      type="text"
                      className="form-control"
                      placeholder="Kunstlaan 9, 9000 Gent"
                      data-cy="address_input"
                    />

                    {/* VAT number */}
                    <label className="form-label mt-3" htmlFor="vat_number">VAT-number</label>
                    <Field
                      id="vat_number"
                      name="vat_number"
                      type="text"
                      className="form-control"
                      placeholder="1023786005"
                      data-cy="vat_number"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="vat_number" />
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
