import React, { useState, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import uploadIcon from "../assets/upload.png"; // Adjust path as needed

const Prescriptions = () => {
  const [pendingFilters, setPendingFilters] = useState({
    fromDate: null,
    toDate: null,
    source: "",
  });
  const [activeFilters, setActiveFilters] = useState({
    fromDate: null,
    toDate: null,
    source: "",
  });

  const [showUploadBox, setShowUploadBox] = useState(false);
  const [prescriptionName, setPrescriptionName] = useState("");
  const [prescriptionSource, setPrescriptionSource] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [clinicName, setClinicName] = useState("");
  const [category, setCategory] = useState("");
  const [droppedFile, setDroppedFile] = useState(null);
  const dropRef = useRef(null);

  const prescriptions = [
    {
      id: 201,
      source: "Oeja",
      date: "2025-08-20",
      name: "Amoxicillin 500mg",
      doctor: "Dr. Mehta",
      clinic: "Oeja Clinic",
      category: "Infection",
    },
    {
      id: 202,
      source: "External",
      date: "2025-08-18",
      name: "Metformin 1000mg",
      doctor: "Dr. Sharma",
      clinic: "Apollo Hospitals",
      category: "Diabetes",
    },
    {
      id: 203,
      source: "Oeja",
      date: "2025-08-15",
      name: "Ibuprofen 400mg",
      doctor: "Dr. Mehta",
      clinic: "Oeja Clinic",
      category: "Pain Relief",
    },
    {
  id: 206,
  source: "External",
  date: "2025-08-03",
  name: "Losartan 50mg",
  doctor: "Dr. Nair",
  clinic: "CareWell Clinic",
  category: "Hypertension",
},
{
  id: 207,
  source: "Oeja",
  date: "2025-07-30",
  name: "Levothyroxine 75mcg",
  doctor: "Dr. Mehta",
  clinic: "Oeja Clinic",
  category: "Thyroid",
},
{
  id: 208,
  source: "External",
  date: "2025-07-28",
  name: "Cetirizine 10mg",
  doctor: "Dr. Kapoor",
  clinic: "CityCare",
  category: "Allergy",
},
{
  id: 209,
  source: "Oeja",
  date: "2025-07-25",
  name: "Omeprazole 20mg",
  doctor: "Dr. Mehta",
  clinic: "Oeja Clinic",
  category: "Acidity",
},
{
  id: 210,
  source: "External",
  date: "2025-07-22",
  name: "Insulin Glargine",
  doctor: "Dr. Reddy",
  clinic: "EndoPlus",
  category: "Diabetes",
},
{
  id: 211,
  source: "Oeja",
  date: "2025-07-20",
  name: "Paracetamol 650mg",
  doctor: "Dr. Mehta",
  clinic: "Oeja Clinic",
  category: "Fever",
},
{
  id: 212,
  source: "External",
  date: "2025-07-18",
  name: "Clopidogrel 75mg",
  doctor: "Dr. Joshi",
  clinic: "HeartCare",
  category: "Cardiac",
},
{
  id: 213,
  source: "Oeja",
  date: "2025-07-15",
  name: "Salbutamol Inhaler",
  doctor: "Dr. Mehta",
  clinic: "Oeja Clinic",
  category: "Respiratory",
},
{
  id: 214,
  source: "External",
  date: "2025-07-12",
  name: "Calcium + Vitamin D",
  doctor: "Dr. Singh",
  clinic: "BoneWell",
  category: "Orthopedic",
},
{
  id: 215,
  source: "Oeja",
  date: "2025-07-10",
  name: "Ranitidine 150mg",
  doctor: "Dr. Mehta",
  clinic: "Oeja Clinic",
  category: "Gastro",
}

  ];

  const applyFilters = () => {
    setActiveFilters({ ...pendingFilters });
  };

  const clearFilters = () => {
    setPendingFilters({ fromDate: null, toDate: null, source: "" });
    setActiveFilters({ fromDate: null, toDate: null, source: "" });
  };

  const filteredPrescriptions = prescriptions.filter((p) => {
    const { fromDate, toDate, source } = activeFilters;
    const matchSource = source ? p.source === source : true;
    const matchFrom = fromDate ? new Date(p.date) >= new Date(fromDate) : true;
    const matchTo = toDate ? new Date(p.date) <= new Date(toDate) : true;
    return matchSource && matchFrom && matchTo;
  });

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    setDroppedFile(file);
  };

  const preventDefaults = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleUpload = () => {
    console.log("Uploading prescription:", {
      name: prescriptionName,
      source: prescriptionSource,
      doctor: doctorName,
      clinic: clinicName,
      category,
      file: droppedFile,
    });
    alert("Prescription uploaded (placeholder)");
    setShowUploadBox(false);
    setPrescriptionName("");
    setPrescriptionSource("");
    setDoctorName("");
    setClinicName("");
    setCategory("");
    setDroppedFile(null);
  };

  return (
  <div className="px-8">
    {/* Header */}
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-3xl font-semibold">Your Prescriptions</h2>
      <button
        onClick={() => setShowUploadBox(true)}
        className="flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-lg"
      >
        <img src={uploadIcon} alt="Upload" className="w-6 h-6" />
        Upload Prescription
      </button>
    </div>

    {/* Upload Box */}
    {showUploadBox && (
      <div className="border-2 border-blue-600 rounded-md p-6 mb-8">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">
          Upload New Prescription
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-2 font-medium">Prescription Name</label>
            <input
              type="text"
              value={prescriptionName}
              onChange={(e) => setPrescriptionName(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="e.g. Metformin 1000mg"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Prescribing Doctor</label>
            <input
              type="text"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="e.g. Dr. Sharma"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Clinic/Hospital</label>
            <input
              type="text"
              value={clinicName}
              onChange={(e) => setClinicName(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="e.g. Apollo Hospitals"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Prescription Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="e.g. Diabetes, Pain Relief"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Source</label>
            <select
              value={prescriptionSource}
              onChange={(e) => setPrescriptionSource(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
            >
              <option value="">Select Source</option>
              <option value="Oeja">Oeja</option>
              <option value="External">External</option>
            </select>
          </div>
        </div>

        <div
          ref={dropRef}
          onDrop={handleDrop}
          onDragOver={preventDefaults}
          onDragEnter={preventDefaults}
          className="w-full h-32 mt-6 border-2 border-dashed border-blue-400 rounded-md flex items-center justify-center text-blue-600 bg-blue-50"
        >
          {droppedFile ? (
            <span className="text-md font-medium">File: {droppedFile.name}</span>
          ) : (
            <span className="text-md font-medium">
              Drag & drop your prescription file here
            </span>
          )}
        </div>

        <div className="mt-6 flex gap-4">
          <button
            onClick={handleUpload}
            className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            disabled={
              !prescriptionName ||
              !prescriptionSource ||
              !doctorName ||
              !clinicName ||
              !category ||
              !droppedFile
            }
          >
            Upload
          </button>
          <button
            onClick={() => setShowUploadBox(false)}
            className="px-5 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    )}

    {/* Filters */}
    <div className="flex flex-wrap gap-6 items-end mb-8">
      <div>
        <label className="block mb-2 font-medium text-lg">From</label>
        <DatePicker
          selected={pendingFilters.fromDate}
          onChange={(date) =>
            setPendingFilters((prev) => ({ ...prev, fromDate: date }))
          }
          className="px-4 py-2 border rounded-md text-md"
          placeholderText="Start date"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium text-lg">To</label>
        <DatePicker
          selected={pendingFilters.toDate}
          onChange={(date) =>
            setPendingFilters((prev) => ({ ...prev, toDate: date }))
          }
          className="px-4 py-2 border rounded-md text-md"
          placeholderText="End date"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium text-lg">Source</label>
        <select
          value={pendingFilters.source}
          onChange={(e) =>
            setPendingFilters((prev) => ({ ...prev, source: e.target.value }))
          }
          className="px-4 py-2 border rounded-md text-md"
        >
          <option value="">All</option>
          <option value="Oeja">Oeja</option>
          <option value="External">External</option>
        </select>
      </div>

      <div className="flex gap-4">
        <button
          onClick={applyFilters}
          className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Filter
        </button>
        <button
          onClick={clearFilters}
          className="px-5 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
        >
          Clear Filters
        </button>
      </div>
    </div>

    {/* Prescription Table */}
    <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-md shadow-sm text-md">
          <thead className="bg-blue-800 text-white">
    <tr>
      <th className="p-3">Prescription ID</th>
      <th className="p-3">Upload Date</th>
      <th className="p-3">Name</th>
      <th className="p-3">Doctor</th>
      <th className="p-3">Clinic</th>
      <th className="p-3">Category</th>
      <th className="p-3">Source</th>
      <th className="p-3">Action</th>
    </tr>
  </thead>
  <tbody>
    {filteredPrescriptions.map((p) => (
      <tr key={p.id} className="border-b hover:bg-blue-50">
        <td className="p-3">{p.id}</td>
        <td className="p-3">{p.date}</td>
        <td className="p-3">{p.name}</td>
        <td className="p-3">{p.doctor}</td>
        <td className="p-3">{p.clinic}</td>
        <td className="p-3">{p.category}</td>
        <td className="p-3">{p.source}</td>
        <td className="p-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                    Download
                  </button>
        </td>
      </tr>
    ))}
    {filteredPrescriptions.length === 0 && (
      <tr>
        <td colSpan="8" className="p-4 text-center text-gray-500">
          No prescriptions found for selected filters.
        </td>
      </tr>
    )}
  </tbody>
</table>
</div>
  </div>
);
};

export default Prescriptions;
