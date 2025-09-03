import React, { useState, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import uploadIcon from "../assets/upload.png"; // Adjust path as needed

const Reports = () => {
  // Filter states
  const [pendingFilters, setPendingFilters] = useState({
    fromDate: null,
    toDate: null,
    reportType: "",
  });
  const [activeFilters, setActiveFilters] = useState({
    fromDate: null,
    toDate: null,
    reportType: "",
  });

  // Upload box states
  const [showUploadBox, setShowUploadBox] = useState(false);
  const [reportName, setReportName] = useState("");
  const [reportType, setReportType] = useState("");
  const [droppedFile, setDroppedFile] = useState(null);
  const dropRef = useRef(null);

  const reports = [
    { id: 101, type: "Lab", date: "2025-08-20", name: "Blood Test" },
    { id: 102, type: "Imaging", date: "2025-08-18", name: "X-Ray Chest" },
    { id: 103, type: "Lab", date: "2025-08-20", name: "Liver Panel" },
    { id: 104, type: "Lab", date: "2025-08-15", name: "CBC Panel" },
    { id: 105, type: "Imaging", date: "2025-08-10", name: "MRI Brain" },
    { id: 106, type: "Lab", date: "2025-08-05", name: "Thyroid Profile" },
    { id: 107, type: "Imaging", date: "2025-07-30", name: "CT Abdomen" },
    { id: 108, type: "Lab", date: "2025-07-25", name: "Glucose Tolerance" },
    { id: 109, type: "Lab", date: "2025-07-20", name: "Vitamin D" },
    { id: 110, type: "Imaging", date: "2025-07-18", name: "Ultrasound Pelvis" },
    { id: 111, type: "Lab", date: "2025-07-15", name: "Lipid Profile" },
    { id: 112, type: "Imaging", date: "2025-07-10", name: "X-Ray Spine" },
  ];

  const applyFilters = () => {
    setActiveFilters({ ...pendingFilters });
  };

  const clearFilters = () => {
    setPendingFilters({ fromDate: null, toDate: null, reportType: "" });
    setActiveFilters({ fromDate: null, toDate: null, reportType: "" });
  };

  const filteredReports = reports.filter((report) => {
    const { fromDate, toDate, reportType } = activeFilters;
    const matchType = reportType ? report.type === reportType : true;
    const matchFrom = fromDate
      ? new Date(report.date) >= new Date(fromDate)
      : true;
    const matchTo = toDate
      ? new Date(report.date) <= new Date(toDate)
      : true;
    return matchType && matchFrom && matchTo;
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
    console.log("Uploading report:", {
      name: reportName,
      type: reportType,
      file: droppedFile,
    });
    alert("Report uploaded (placeholder)");
    setShowUploadBox(false);
    setReportName("");
    setReportType("");
    setDroppedFile(null);
  };

  return (
    <div className="px-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold">Health Report History</h2>
        <button
          onClick={() => setShowUploadBox(true)}
          className="flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-lg"
        >
          <img src={uploadIcon} alt="Upload" className="w-6 h-6" />
          Upload Report
        </button>
      </div>

      {/* Upload Box */}
      {showUploadBox && (
        <div className="border-2 border-blue-600 rounded-md p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4 text-blue-700">
            Upload New Report
          </h3>

          <div className="mb-4">
            <label className="block mb-2 font-medium">Report Name</label>
            <input
              type="text"
              value={reportName}
              onChange={(e) => setReportName(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="e.g. Liver Panel"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
            >
              <option value="">Select Type</option>
              <option value="Lab">Lab</option>
              <option value="Imaging">Imaging</option>
            </select>
          </div>

          <div
            ref={dropRef}
            onDrop={handleDrop}
            onDragOver={preventDefaults}
            onDragEnter={preventDefaults}
            className="w-full h-32 border-2 border-dashed border-blue-400 rounded-md flex items-center justify-center text-blue-600 bg-blue-50"
          >
            {droppedFile ? (
              <span className="text-md font-medium">
                File: {droppedFile.name}
              </span>
            ) : (
              <span className="text-md font-medium">
                Drag & drop your report file here
              </span>
            )}
          </div>

          <div className="mt-6 flex gap-4">
            <button
              onClick={handleUpload}
              className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              disabled={!reportName || !reportType || !droppedFile}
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
          <label className="block mb-2 font-medium text-lg">Type</label>
          <select
            value={pendingFilters.reportType}
            onChange={(e) =>
              setPendingFilters((prev) => ({
                ...prev,
                reportType: e.target.value,
              }))
            }
            className="px-4 py-2 border rounded-md text-md"
          >
            <option value="">All</option>
            <option value="Lab">Lab</option>
            <option value="Imaging">Imaging</option>
          </select>
        </div>

        <button
          onClick={clearFilters}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
        >
          Clear Filters
        </button>

        
        <button
          onClick={applyFilters}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-md shadow-sm text-md">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Report ID</th>
              <th className="px-6 py-3 text-left">Upload Date</th>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map((report) => (
              <tr key={report.id} className="hover:bg-blue-100 transition">
                <td className="px-6 py-4 border-b">{report.id}</td>
                <td className="px-6 py-4 border-b">{report.date}</td>
                <td className="px-6 py-4 border-b">{report.name}</td>
                <td className="px-6 py-4 border-b">{report.type}</td>
                <td className="px-6 py-4 border-b">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                    Download
                  </button>
                </td>
              </tr>
            ))}
            {filteredReports.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-6 text-center text-gray-500">
                  No reports found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
