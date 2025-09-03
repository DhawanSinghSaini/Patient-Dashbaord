const ClaimsTable = ({ claims }) => {
  if (!Array.isArray(claims) || claims.length === 0) {
    return <div className="text-gray-500">No claims found.</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm border">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Type</th>
            <th className="px-4 py-2">Amount</th>
            <th className="px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {claims.map((claim, i) => (
            <tr key={i} className="border-t">
              <td className="px-4 py-2">{claim.date}</td>
              <td className="px-4 py-2">{claim.type}</td>
              <td className="px-4 py-2">{claim.amount}</td>
              <td className="px-4 py-2">{claim.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClaimsTable;
