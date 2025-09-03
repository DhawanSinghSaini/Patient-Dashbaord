const InsuranceOfferCard = ({ brand }) => {
  if (!brand) return null;

  const {
    name,
    insuranceName,
    description,
    coverage,
    premium,
    benefits,
    contact,
    website,
    logo,
  } = brand;

  return (
    <div className="bg-blue-700 text-white rounded-xl p-6 shadow-lg w-[400px] min-h-[440px] flex flex-col justify-between transition duration-300 transform hover:scale-[1.02] hover:bg-[#0B1E3C] hover:shadow-2xl">
      {/* Header Row: Name + Logo */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex flex-col justify-start">
          <div className="text-2xl font-bold tracking-wide leading-tight">{name}</div>
          {insuranceName && (
            <div className="text-lg font-semibold italic text-blue-100 leading-snug mt-1">
              {insuranceName}
            </div>
          )}
        </div>
        {logo && (
          <img
            src={logo}
            alt={`${name} logo`}
            className="h-[56px] w-auto object-contain ml-4"
          />
        )}
      </div>

      {/* Description */}
      <div className="text-sm mb-4 text-blue-50">{description}</div>

      {/* Coverage & Premium */}
      <div className="space-y-2 mb-4">
        <div>
          <span className="font-medium text-white">Coverage:</span>{" "}
          <span className="text-blue-100">{coverage}</span>
        </div>
        <div>
          <span className="font-medium text-white">Premium:</span>{" "}
          <span className="text-blue-100">{premium}</span>
        </div>
      </div>

      {/* Benefits */}
      {Array.isArray(benefits) && benefits.length > 0 && (
        <ul className="list-disc pl-5 text-blue-100 text-sm mb-4">
          {benefits.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}

      {/* Contact */}
      {contact && (
        <div className="text-xs text-blue-200">
          <span className="font-medium text-white">Contact:</span> {contact}
        </div>
      )}

      {/* CTA */}
      <div className="mt-6">
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-blue-700 font-semibold px-4 py-2 rounded-md hover:bg-blue-100 transition"
        >
          Visit Provider
        </a>
      </div>
    </div>
  );
};

export default InsuranceOfferCard;
