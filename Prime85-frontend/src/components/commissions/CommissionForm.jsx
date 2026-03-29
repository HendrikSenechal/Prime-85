import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import BodyButton from '../BodyButton';

const EMPTY_COMMISSION = {
  id: undefined,
  name: undefined,
  description: undefined,
  type: undefined,
  location: undefined,
  clientId: undefined,
};

const photographyTypes = [
  'Portrait',
  'Landscape',
  'Street',
  'Sports',
  'Event',
  'Wedding',
  'Commercial',
  'Product',
  'Nightlife',
  'Concert',
  'Festival',
  'Theatre',
];

const Schema = Yup.object({
  name: Yup.string().required('Name is required'),
  type: Yup.string().required('Type is required'),
  location: Yup.string().nullable(),
  description: Yup.string().nullable(),
});

export default function CommissionForm({
  commission = EMPTY_COMMISSION,
  saveCommission,
  clientId,
}) {
  const navigate = useNavigate();

  const initialValues = useMemo(
    () => ({
      name: commission?.name ?? '',
      description: commission?.description ?? '',
      type: commission?.type ?? '',
      location: commission?.location ?? '',
    }),
    [commission],
  );

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const finalClientId = commission?.client?.id ?? clientId;

      await saveCommission(
        { id: commission?.id, ...values, clientId: finalClientId },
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
                {commission.id ? `Edit commission: ${commission.name}` : 'Add commission'}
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
                  <i className="fa-solid fa-check my-1" />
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
                      data-cy="name_input"
                      className="form-control"
                      placeholder="Commission name"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="name" />
                    </div>
                  </div>

                  {/* Type */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="type">Type</label>
                    <Field as="select" id="type" name="type" className="form-select">
                      <option value="">-- Select a photography type --</option>
                      {photographyTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </Field>
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="type" />
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-6">
                  <div className="mb-3">
                    {/* Location (optional) */}
                    <label className="form-label" htmlFor="location">Location</label>
                    <Field
                      id="location"
                      name="location"
                      type="text"
                      className="form-control"
                      placeholder="Location name"
                      data-cy="location_input"
                    />

                    {/* Description (optional) */}
                    <label className="form-label mt-3" htmlFor="description">Description</label>
                    <Field
                      id="description"
                      name="description"
                      type="text"
                      className="form-control"
                      placeholder="lorem ipsum dolor sit amet ..."
                      data-cy="description"
                    />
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
