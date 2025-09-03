import React, { useState, useEffect } from "react";
import Section from "../components/Section";
import Grid from "../components/Grid";
import Detail from "../components/Detail";
import ClaimsTable from "../components/ClaimsTable";
import InsuranceOfferCard from "../components/InsuranceOfferCard";

const Insurance = () => {
  const [hasInsurance, setHasInsurance] = useState(false);
  const [insuranceDetails, setInsuranceDetails] = useState(null);

  useEffect(() => {
    const mockInsurance = {
      policyNumber: "HSI-2025-987654",
      provider: "SwasthCare Insurance",
      coverage: "Comprehensive Health + OPD",
      expiry: "2026-12-31",
      premium: "₹8,500/year",
      renewal: "Auto-renewal enabled",
      claims: [
        { date: "2025-03-12", type: "OPD", amount: "₹1,200", status: "Approved" },
        { date: "2024-11-05", type: "Hospitalization", amount: "₹18,000", status: "Approved" },
      ],
      dependents: ["Spouse: Anika Sharma", "Child: Aarav Sharma"],
      policyLink: "https://swasthcare.in/policies/HSI-2025-987654.pdf",
      supportContact: "support@swasthcare.in",
    };

    const userHasInsurance = true;

    if (userHasInsurance) {
      setHasInsurance(true);
      setInsuranceDetails(mockInsurance);
    }
  }, []);

  const partneredBrands = [
    {
      name: "HealthShield",
      insuranceName: "Wellness Plus Plan",
      description: "Premium coverage with wellness benefits and OPD.",
      coverage: "Full Health + Wellness",
      premium: "₹9,800/year",
      benefits: [
        "Free annual health checkup",
        "Cashless hospitalization",
        "Mental wellness sessions",
      ],
      contact: "support@healthshield.co",
      website: "https://healthshield.co",
      logo: "https://static.pbcdn.in/cdn/images/insurer-logo/maxlife.png",
    },
    {
      name: "MediSecure",
      insuranceName: "Essential Care Plan",
      description: "Affordable plans with OPD and emergency coverage.",
      coverage: "OPD + Hospitalization",
      premium: "₹5,200/year",
      benefits: [
        "24/7 emergency support",
        "OPD reimbursements",
        "Digital claim tracking",
      ],
      contact: "help@medisecure.in",
      website: "https://medisecure.in",
      logo: "https://seekvectorlogo.com/wp-content/uploads/2022/02/sbi-life-insurance-vector-logo-2022-small.png",
    },
    {
      name: "CarePlus",
      insuranceName: "Family First Plan",
      description: "Family-focused plans with maternity and pediatric care.",
      coverage: "Family + Maternity",
      premium: "₹7,400/year",
      benefits: [
        "Maternity coverage",
        "Child wellness checkups",
        "Dedicated family advisor",
      ],
      contact: "carecareplus.org",
      website: "https://careplus.org",
      logo: "https://th.bing.com/th/id/R.9114e0c4709cf690a9b4d62fa3f2a059?rik=CVCC1cGJ%2flX8Dg&riu=http%3a%2f%2fwww.bankbazaar.com%2fimages%2fcommon%2fbank-logo%2fhdfclife.png&ehk=dhQaq08GHAY%2fX%2bO%2bwsIAaPX7TRTwuvMYokK8NxZf6vo%3d&risl=&pid=ImgRaw&r=0",
    },
  ];

  return (
    <div className="px-8 py-6">
      <h2 className="text-3xl font-semibold mb-6">Insurance</h2>

      {hasInsurance && insuranceDetails ? (
        <div className="border rounded-lg p-6 bg-white shadow-md space-y-6 mb-12">
          <div className="mb-4">
            <Section title="Your Insurance Details">
              <Grid>
                <Detail label="Policy Number" value={insuranceDetails.policyNumber} />
                <Detail label="Provider" value={insuranceDetails.provider} />
                <Detail label="Coverage" value={insuranceDetails.coverage} />
                <Detail label="Expiry Date" value={insuranceDetails.expiry} />
                <Detail label="Premium Amount" value={insuranceDetails.premium} />
                <Detail label="Renewal Status" value={insuranceDetails.renewal} />
              </Grid>
            </Section>
          </div>

          <Section title="Linked Dependents">
            {Array.isArray(insuranceDetails.dependents) && insuranceDetails.dependents.length > 0 ? (
              <ul className="list-disc pl-6 text-gray-700">
                {insuranceDetails.dependents.map((dep, i) => (
                  <li key={i}>{dep}</li>
                ))}
              </ul>
            ) : (
              <div className="text-gray-500">No dependents linked.</div>
            )}
          </Section>

          <Section title="Claim History">
            <ClaimsTable claims={insuranceDetails.claims} />
          </Section>

          <Section title="Documents & Support">
            <Grid>
              <Detail
                label="Download Policy"
                value={
                  <a
                    href={insuranceDetails.policyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View PDF
                  </a>
                }
              />
              <Detail label="Support Contact" value={insuranceDetails.supportContact} />
            </Grid>
          </Section>
        </div>
      ) : (
        <div className="text-gray-600 mb-6">No insurance data available.</div>
      )}

      {/* Partnered Offers — no white background */}
      <div className="mb-6">
        <h3 className="text-black text-xl font-semibold mb-4">Explore Partnered Insurance Plans</h3>
        <div className="flex flex-wrap gap-6">
          {partneredBrands.slice(0, 3).map((brand) => (
            <InsuranceOfferCard key={brand.name} brand={brand} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Insurance;
