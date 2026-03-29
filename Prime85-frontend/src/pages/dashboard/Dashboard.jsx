import { useMemo } from 'react';
import { getAll } from '../../api';
import useSWR from 'swr';
import AsyncData from '../../components/AsyncData';
import BodyButton from '../../components/BodyButton';
import DashboardIncome from '../../components/Dashboard/DashboardIncome';
import ShootTable from '../../components/shoots/ShootTable';

export default function Dashboard() {

  const { data: earnings = [], error, isLoading } =
    useSWR('/users/earnings', getAll); // returns data.items

  const sorted = useMemo(
    () => [...earnings].sort((a, b) => b.pastEarnings - a.pastEarnings),
    [earnings],
  );
  const top = sorted.slice(0, 3);

  const {
    data: shoots = [],
    shootsLoading,
    shootsError,
  } = useSWR('/shoots', getAll);

  const upcomingShoots = shoots.filter((shoot) => {
    const endDate = new Date(shoot.end);
    return endDate > new Date(); // only keep if end is in the future
  });

  const totalIncome  = earnings.reduce((s, u) => s + u.pastEarnings, 0);
  const futureIncome = earnings.reduce((s, u) => s + u.futureEarnings, 0);
  const unPaid       = earnings.reduce((s, u) => s + u.unpaidIncome, 0);

  // src/components/BodyButtons/bodyButtonData.jsx

  const bodyButtonData = [
    { to: '/clients',     label: 'Clients',     iconClass: 'fa-users' },
    { to: '/commissions', label: 'Commissions', iconClass: 'fa-briefcase' },
    { to: '/shoots',      label: 'Shoots',      iconClass: 'fa-camera' },
    { to: '/users',       label: 'Users',       iconClass: 'fa-solid fa-users' },
  ];
  
  const createButtonData = [
    { to: '/clients/add',     label: 'Client',     iconClass: 'fa-users' },
    { to: '/users/add',       label: 'User',       iconClass: 'fa-solid fa-users' },
  ];

  return (
    <>
      <div className={'card border-0 shadow-sm p-1 rounded-4'}>
        <div className="card-body d-flex row g-3 align-items-end bg-theme">
          <h3 className="col-12 col-md-12 col-lg-4 text-dark mb-0">Dashboard</h3>
          {bodyButtonData.map((btn) => (
            <BodyButton
              key={btn.to}
              icon={btn.iconClass}
              name={btn.label}
              url={btn.to}
            />
          ))}
        </div>
      </div>
      <div className="card border-0 shadow-sm p-1 rounded-4 mt-4">
        <div className="card-body d-flex row g-3 align-items-end">
          <h3 className="col-12 col-md-12 col-lg-8 text-dark mb-0">Create</h3>
          {createButtonData.map((btn) => (
            <BodyButton
              key={btn.to}
              icon={btn.iconClass}
              name={btn.label}
              color={'primary'}
              url={btn.to}
            />
          ))}
        </div>
      </div>

      <AsyncData loading={isLoading} error={error}>
        <div className="row g-3 mt-2 text-center">
          <DashboardIncome label="Total income" income={totalIncome} />
          <DashboardIncome label="Unpaid income" income={unPaid} />
          <DashboardIncome label="Future income" income={futureIncome} />

          {/* Render top earners only if we have any */}
          {top.length > 0 &&
          top.map((u) => (
            <DashboardIncome
              key={u.id}
              label={u.name}
              income={u.pastEarnings}
            />
          ))}
        </div>
      </AsyncData>
      <div className="card p-4 mt-4 border-0 shadow-sm rounded-4"  style={{ maxHeight: 'calc(100vh - 275px)' }}>
        <ShootTable shoots={upcomingShoots} error={shootsError} isLoading={shootsLoading} showClient={true}
          largeTable={false}/>
      </div>

    </>
  );
}
