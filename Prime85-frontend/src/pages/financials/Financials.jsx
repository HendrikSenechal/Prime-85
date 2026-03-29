import { getAll  } from '../../api';
import useSWR from 'swr';
import AsyncData from '../../components/AsyncData';

export default function Financials() {
  const {
    data: financials = [],
    isLoading,
    error,
  } = useSWR('/financials', getAll);

  return (
    <>
      <div className="card p-4 mt-4 border-0 shadow-sm rounded-4"  style={{ height: 'calc(100vh - 157px)' }}>
        <h1 className="mb-3">Financials - error 404 afhandeling</h1>
        <AsyncData loading={isLoading} error={error}>
          <p>{financials.text}</p>
        </AsyncData>
      </div>
    </>
  );
}