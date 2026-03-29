import { useParams } from 'react-router-dom';
import { deleteById, getById  } from '../../api';
import { useNavigate } from 'react-router-dom';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { dateFormat } from '../../utils/dateFormat';
import PaymentStatusPill from '../../components/shoots/PaymentStatusPill';
import TimePill from '../../components/shoots/TimePill';
import DetailElement from '../../components/DetailElement';
import useSWR from 'swr';
import AsyncData from '../../components/AsyncData';
import IdNotFound from '../../components/IdNotFound';
import DetailBar from '../../components/DetailBar';

export default function ShootDetail() {
  const { shootId } = useParams();
  const idAsNumber = Number(shootId);
  const navigate = useNavigate();

  const {
    data: shoot,
    error: shootError,
    isLoading: shootLoading,
  } = useSWR(shootId ? `shoots/${idAsNumber}` : null, getById);

  if (!shoot) {
    return <IdNotFound objectName='Shoot'/>;
  }

  const handleDelete = async () => {
    await deleteById('shoots', { arg: idAsNumber });
    navigate(-1);
  };

  const phone = parsePhoneNumberFromString(
    '+' + shoot.commission.client.phone_number,
  );

  return (
    <AsyncData loading={shootLoading} error={shootError}>
      <div className="container-fluid p-0">
        <DetailBar label={shoot.commission.name} editId={shootId} handleDelete={handleDelete}/>
        
        <div className="card border-0 shadow-sm mt-4 p-2 rounded-4">
          <div className="card-body">
            <div className="row">
              {/* Client */}
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 text-dark mt-4 mt-lg-0">Client</h4>
                <DetailElement label="Name" value={shoot.commission.client.name} />
                <DetailElement label="Phone-number" value={phone.formatInternational()} />
                <DetailElement label="E-mail" value={shoot.commission.client.email} />
                <DetailElement label="Website" value="TODO" />
                <DetailElement label="Contactperson" value="TODO" />
                <DetailElement label="Address" value={shoot.commission.client.address} />
              </div>

              {/* Commission */}
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 text-dark  mt-4 mt-lg-0">Commission</h4>
                <DetailElement label="Name" value={shoot.commission.name} />
                <DetailElement label="Type" value={shoot.commission.type} />
                <DetailElement label="Location" value={shoot.commission.location} />
                <DetailElement label="Description" value={shoot.commission.description} scroll />
              </div>

              {/* Shoot */}
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 mt-4 mt-xxl-0">Shoot</h4>
                <DetailElement label="Start" value={dateFormat.format(new Date(shoot.start))} />
                <DetailElement label="End" value={dateFormat.format(new Date(shoot.end))} />
                <DetailElement label="Status" value={<TimePill start={shoot.start} end={shoot.end} />} />
                <DetailElement label="Invoice number" value={`INV-2024-0${shoot.id}`} />
                <DetailElement label="Status" value={<PaymentStatusPill status={shoot.status} />} />
                <DetailElement label="Details" value={shoot.details} scroll/>
              </div>

              {/* Photographer */}
              <div className="col-12 col-lg-6 col-xxl-3">
                <h4 className="mb-4 mt-4 mt-xxl-0">Photographer</h4>
                <DetailElement label="Name" value={shoot.user.name} />
                <DetailElement label="Phone-number" value={phone.formatInternational()} />
                <DetailElement label="Rate" value={`€${shoot.user.rate.toFixed(2)}/h`} />
                <DetailElement label="Hours worked" value={`${shoot.calc.hoursWorked}h`}/>
                <DetailElement label="Income" value={`€${shoot.calc.earnings.toFixed(2)}`} />
                <DetailElement label="incl. VAT" value={`€${shoot.calc.earnings*1.21}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AsyncData>
  );
}
