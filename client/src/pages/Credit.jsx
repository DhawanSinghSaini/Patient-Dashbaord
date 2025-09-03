import React, { useState, useEffect } from "react";

const initialFormData = {
  age: "",
  gender: "",
  bmi: "",
  blood_pressure_systolic: "",
  blood_pressure_diastolic: "",
  heart_rate: "",
  blood_sugar: "",
  cholesterol_total: "",
  lifestyle_score: "",
  insurance_status: "",
  checkup_frequency: "",
  medication_adherence: "",
};

const Credit = () => {
  const [mode, setMode] = useState("local");
  const [formData, setFormData] = useState(initialFormData);
  const [score, setScore] = useState(null);
  const [fillWidth, setFillWidth] = useState("0%");
  const [showBar, setShowBar] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setFormData(initialFormData);
    setScore(null);
    setFillWidth("0%");
    setShowBar(false);
  };

  const handleSubmit = () => {
    const randomScore = Math.floor(Math.random() * 41) + 60;
    setScore(randomScore);
    setFillWidth("0%");
    setShowBar(true);
  };

  useEffect(() => {
    if (score !== null) {
      const timeout = setTimeout(() => {
        setFillWidth(`${score}%`);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [score]);

  const getHealthMessage = (score) => {
    if (score < 10) return "Critical health risk. Immediate action is essential.";
    if (score < 20) return "Very poor health credit. Begin with foundational changes.";
    if (score < 30) return "Below average. Small lifestyle shifts can help.";
    if (score < 40) return "Moderate risk. You're on the path — stay consistent.";
    if (score < 50) return "Fair health credit. Preventive care is key now.";
    if (score < 60) return "Average score. Good time to optimize routines.";
    if (score < 70) return "Healthy zone entered. Keep up the momentum.";
    if (score < 80) return "Strong indicators. Your habits are paying off.";
    if (score < 90) return "Excellent health credit. Stay proactive and inspired.";
    if (score < 100) return "Elite health profile. You're setting a great example.";
    return "Perfect score. You're the gold standard of wellness.";
  };

  return (
    <div className="px-8">
      <h2 className="text-3xl font-semibold mb-6">Health Credit</h2>

      {/* Mode Toggle */}
      <div className="flex gap-4 mb-8">
        {["local", "global"].map((m) => (
          <button
            key={m}
            onClick={() => handleModeChange(m)}
            className={`w-full py-3 rounded-lg text-white text-lg font-medium ${
              mode === m ? "bg-blue-600" : "bg-blue-300"
            }`}
          >
            {m === "local" ? "Local Credit" : "Global Credit"}
          </button>
        ))}
      </div>

      {/* Form */}
      <div className="border-2 border-blue-600 rounded-md p-6 mb-8">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">
          {mode === "local" ? "Local Health Assessment" : "Global Health Assessment"}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input label="Age" name="age" type="number" value={formData.age} onChange={handleChange} />
          <Select label="Gender" name="gender" value={formData.gender} onChange={handleChange} options={["male", "female", "other"]} />
          <Input label="BMI" name="bmi" type="number" value={formData.bmi} onChange={handleChange} />
          <Input label="Systolic BP" name="blood_pressure_systolic" type="number" value={formData.blood_pressure_systolic} onChange={handleChange} />
          <Input label="Diastolic BP" name="blood_pressure_diastolic" type="number" value={formData.blood_pressure_diastolic} onChange={handleChange} />
          <Input label="Heart Rate" name="heart_rate" type="number" value={formData.heart_rate} onChange={handleChange} />
          <Input label="Blood Sugar" name="blood_sugar" type="number" value={formData.blood_sugar} onChange={handleChange} />
          <Input label="Total Cholesterol" name="cholesterol_total" type="number" value={formData.cholesterol_total} onChange={handleChange} />
          <Input label="Lifestyle Score" name="lifestyle_score" type="number" value={formData.lifestyle_score} onChange={handleChange} />
          <Select label="Insurance Status" name="insurance_status" value={formData.insurance_status} onChange={handleChange} options={["true", "false"]} />
          <Input label="Checkup Frequency" name="checkup_frequency" type="number" value={formData.checkup_frequency} onChange={handleChange} />
          <Select label="Medication Adherence" name="medication_adherence" value={formData.medication_adherence} onChange={handleChange} options={["true", "false"]} />
        </div>

        {/* Centered Submit */}
        <div className="flex justify-center mt-8">
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-lg"
          >
            Submit
          </button>
        </div>

        {/* Animated Score Bar + Message */}
        {showBar && (
          <div className="mt-8 flex flex-col items-center animate-fade-in">
            <div className="text-xl font-semibold text-blue-700 mb-2">
              Your Health Credit Score: {score}%
            </div>
            <div className="w-1/2 bg-gray-200 rounded-full h-8 overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-1000 ease-out"
                style={{ width: fillWidth }}
              />
            </div>
            <div className="mt-4 text-center text-gray-700 text-base italic transition-opacity duration-700 ease-in opacity-100">
              {getHealthMessage(score)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Modular Input Component
const Input = ({ label, name, type, value, onChange }) => (
  <div>
    <label className="block mb-2 font-medium">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-2 border rounded-md"
      placeholder={`Enter ${label.toLowerCase()}`}
    />
  </div>
);

// Modular Select Component
const Select = ({ label, name, value, onChange, options }) => (
  <div>
    <label className="block mb-2 font-medium">{label}</label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-2 border rounded-md"
    >
      <option value="">Select</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt.charAt(0).toUpperCase() + opt.slice(1)}
        </option>
      ))}
    </select>
  </div>
);

export default Credit;
