import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage, useFormikContext } from 'formik';
import * as Yup from 'yup';
import 'react-datepicker/dist/react-datepicker.css';
import BodyButton from '../BodyButton';

const ONE_MINUTE = 60 * 1000;

function toDatetimeLocalString(d) {
  const pad = (n) => String(n).padStart(2, '0');
  const yyyy = d.getFullYear();
  const mm = pad(d.getMonth() + 1);
  const dd = pad(d.getDate());
  const hh = pad(d.getHours());
  const mi = pad(d.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
}

function toDate(value) {
  if (!value) return null;
  return value instanceof Date ? value : new Date(value);
}

const EMPTY_SHOOT = {
  id: undefined,
  start: new Date(),
  end: new Date(Date.now() + ONE_MINUTE * 60),
  details: undefined,
  status: undefined,
  commissionId: undefined,
  user: { id: '', name: '' },
};

function AutoFixEndAtLeastOneMinute() {
  const { values, setFieldValue } = useFormikContext();
  const { start, end } = values;

  useEffect(() => {
    const s = toDate(start);
    const e = toDate(end);
    if (!s) return;
    const minEnd = new Date(s.getTime() + ONE_MINUTE);
    if (!e || e <= s) {
      setFieldValue('end', toDatetimeLocalString(minEnd), true);
    }
  }, [start, end, setFieldValue]);

  return null;
}

export default function ShootForm({
  shoot = EMPTY_SHOOT,
  saveShoot,
  photographers,
  commissionId,
}) {
  const navigate = useNavigate();

  const initialValues = useMemo(() => {
    const startDate = shoot?.start ? new Date(shoot.start) : new Date();
    const endDate = shoot?.end
      ? new Date(shoot.end)
      : new Date(startDate.getTime() + ONE_MINUTE);

    return {
      start: toDatetimeLocalString(startDate),
      end: toDatetimeLocalString(endDate),
      status: shoot?.status ?? '',
      details: shoot?.details ?? '',
      userId:
        shoot?.user?.id != null
          ? String(shoot.user.id)
          : shoot?.userId != null
            ? String(shoot.userId)
            : '',
    };
  }, [shoot]);

  const Schema = Yup.object({
    start: Yup.string().required('Start is required'),
    end: Yup.string()
      .required('End is required')
      .test('after-start', 'End must be after start', function (value) {
        const { start } = this.parent;
        const s = toDate(start);
        const e = toDate(value);
        if (!s || !e) return true;
        return e > s;
      }),
    status: Yup.string().required('Status is required'),
    userId: Yup.string().required('Photographer is required'),
  });

  const statusOptions = ['draft', 'pending', 'payed'];

  const photographerOptions = useMemo(() => {
    if (!Array.isArray(photographers)) return [];
    return photographers.map((p) =>
      typeof p === 'string'
        ? { value: p, label: p }
        : {
          value: String(p.id ?? p.value ?? ''),
          label:
              p.name ??
              p.label ??
              String(p.id ?? p.value ?? ''),
        },
    );
  }, [photographers]);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const startDate = toDate(values.start);
      const endDate = toDate(values.end);

      const payload = {
        ...values,
        start: startDate ? startDate.toISOString() : null,
        end: endDate ? endDate.toISOString() : null,
      };

      const finalCommissionId = shoot?.commission?.id ?? commissionId;

      await saveShoot(
        { id: shoot?.id, ...payload, commissionId: finalCommissionId },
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
          <AutoFixEndAtLeastOneMinute />

          <div className="card border-0 shadow-sm p-1 rounded-4">
            <div className="card-body d-flex row g-3 align-items-end">
              <h3 className="col-12 col-md-12 col-lg-8 text-dark mb-0">
                {shoot.id ? 'Edit shoot' : 'Add shoot'}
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
                  <span className="d-block d-lg-none d-xxl-block ms-2">
                    confirm
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm mt-4 p-2 rounded-4">
            <div className="card-body pb-0">
              <div className="row">
                <div className="col-12 col-lg-6">
                  {/* Start */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="start">Start</label>
                    <Field
                      id="start"
                      name="start"
                      type="datetime-local"
                      className="form-control"
                      data-cy="start_input"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="start" />
                    </div>
                  </div>

                  {/* End */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="end">End</label>
                    <Field
                      id="end"
                      name="end"
                      type="datetime-local"
                      className="form-control"
                      data-cy="end_input"
                    />
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="end" />
                    </div>
                  </div>

                  {/* Status */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="status">Payment status</label>
                    <Field as="select" id="status" name="status" className="form-select">
                      <option value="">-- Select a status --</option>
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </Field>
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="status" />
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-6">
                  {/* Photographer */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="userId">Photographer</label>
                    <Field as="select" id="userId" name="userId" className="form-select">
                      <option value="">-- Select a photographer --</option>
                      {photographerOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </Field>
                    <div className="invalid-feedback d-block">
                      <ErrorMessage name="userId" />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="mb-3">
                    <label className="form-label" htmlFor="details">Details</label>
                    <Field
                      as="textarea"
                      id="details"
                      name="details"
                      className="form-control"
                      rows={4}
                      placeholder="lorem ipsum dolor sit amet ..."
                      data-cy="details_input"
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
