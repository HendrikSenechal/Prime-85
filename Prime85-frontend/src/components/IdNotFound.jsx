export default function IdNotFound ({objectName = 'Object'}) {
  return (
    <div className="card p-4 mt-4 border-0 shadow-sm rounded-4"  style={{ height: 'calc(100vh - 157px)' }}>
      <h1>{objectName} not found</h1>
      <p>There is no {objectName} with this id.</p>
    </div>
  );
};