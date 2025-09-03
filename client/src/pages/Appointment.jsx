import React, { useState } from 'react';
import DoctorCard from '../components/DoctorCard';
import SlotSelector from '../components/SlotSelector';
import AppointmentCard from '../components/AppointmentCard';

const Appointment = () => {
  const [mode, setMode] = useState(null);
  const [patientID, setPatientID] = useState('');
  const [speciality, setSpeciality] = useState('');
  const [consultType, setConsultType] = useState('Virtual');
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);
  const [matchedDoctors, setMatchedDoctors] = useState([]);
  const [showScheduleCard, setShowScheduleCard] = useState(false);
  const [appointmentDetails, setAppointmentDetails] = useState(null);

  const doctorsList = [
    { id: "D001", name: "Dr. Ayesha Mehta", speciality: "Cardiologist", consultType: ["Virtual", "In-Person"] },
    { id: "D002", name: "Dr. Ramesh Kulkarni", speciality: "Cardiologist", consultType: ["Virtual"] },
    { id: "D003", name: "Dr. Sneha Rao", speciality: "Cardiologist", consultType: ["In-Person"] },
    { id: "D004", name: "Dr. Arvind Nair", speciality: "Cardiologist", consultType: ["Virtual", "In-Person"] },
    { id: "D005", name: "Dr. Vikram Desai", speciality: "Neurologist", consultType: ["In-Person"] },
    { id: "D006", name: "Dr. Neha Sinha", speciality: "Neurologist", consultType: ["Virtual"] },
    { id: "D007", name: "Dr. Karan Patel", speciality: "Neurologist", consultType: ["Virtual", "In-Person"] },
    { id: "D008", name: "Dr. Priya Shah", speciality: "Neurologist", consultType: ["In-Person"] },
    { id: "D009", name: "Dr. Meera Sinha", speciality: "Oncologist", consultType: ["In-Person"] },
    { id: "D010", name: "Dr. Rajeev Menon", speciality: "Oncologist", consultType: ["Virtual", "In-Person"] },
    { id: "D011", name: "Dr. Tanya Bhatia", speciality: "Oncologist", consultType: ["Virtual"] },
    { id: "D012", name: "Dr. Mohit Agarwal", speciality: "Oncologist", consultType: ["Virtual", "In-Person"] },
    { id: "D013", name: "Dr. Sneha Iyer", speciality: "Pediatrician", consultType: ["In-Person"] },
    { id: "D014", name: "Dr. Anjali Rao", speciality: "Pediatrician", consultType: ["Virtual"] },
    { id: "D015", name: "Dr. Harsh Vardhan", speciality: "Pediatrician", consultType: ["Virtual", "In-Person"] },
    { id: "D016", name: "Dr. Kavita Singh", speciality: "Pediatrician", consultType: ["In-Person"] },
    { id: "D017", name: "Dr. Priya Nair", speciality: "Psychiatrist", consultType: ["Virtual", "In-Person"] },
    { id: "D018", name: "Dr. Suresh Patil", speciality: "Psychiatrist", consultType: ["Virtual"] },
    { id: "D019", name: "Dr. Ritu Jain", speciality: "Psychiatrist", consultType: ["In-Person"] },
    { id: "D020", name: "Dr. Deepak Malhotra", speciality: "Psychiatrist", consultType: ["Virtual", "In-Person"] },
  ];

  const handleSearchID = () => {
    const found = doctorsList.find((doc) => doc.id === patientID.trim());
    setSelectedDoctorId(found?.id || null);
    setMatchedDoctors([]);
    setShowScheduleCard(false);
    setAppointmentDetails(null);
  };

  const handleSearchSpeciality = () => {
    const matches = doctorsList.filter(
      (doc) =>
        doc.speciality.toLowerCase() === speciality.trim().toLowerCase() &&
        doc.consultType.includes(consultType)
    );
    setMatchedDoctors(matches);
    setSelectedDoctorId(null);
    setShowScheduleCard(false);
    setAppointmentDetails(null);
  };

  const handleScheduleClick = (doctorId) => {
    setSelectedDoctorId(doctorId);
    setMatchedDoctors([]);
    setShowScheduleCard(true);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Book Appointment</h2>

      {/* Mode Toggle */}
      <div className="flex gap-4 mb-8">
        {["ID", "Speciality"].map((type) => (
          <button
            key={type}
            onClick={() => {
              setMode(type);
              setSelectedDoctorId(null);
              setMatchedDoctors([]);
              setShowScheduleCard(false);
              setAppointmentDetails(null);
            }}
            className={`w-full py-3 rounded-lg text-white text-lg font-medium ${
              mode === type ? "bg-blue-600" : "bg-blue-300"
            }`}
          >
            {`Search by ${type}`}
          </button>
        ))}
      </div>

      {/* Search by ID */}
      {mode === "ID" && (
        <div className="flex items-center gap-4 mb-6">
          <input
            type="text"
            value={patientID}
            onChange={(e) => setPatientID(e.target.value)}
            placeholder="Enter Doctor ID"
            className="flex-grow px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSearchID}
            className="px-6 py-2 bg-blue-600 text-white text-lg font-medium rounded-full hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
      )}

      {/* Search by Speciality */}
      {mode === "Speciality" && (
        <div className="flex items-center gap-4 mb-6">
          <input
            type="text"
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
            placeholder="Enter Speciality"
            className="flex-grow px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={consultType}
            onChange={(e) => setConsultType(e.target.value)}
            className="px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Virtual">Virtual</option>
            <option value="In-Person">In-Person</option>
          </select>
          <button
            onClick={handleSearchSpeciality}
            className="px-6 py-2 bg-blue-600 text-white text-lg font-medium rounded-full hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
      )}

      {/* Doctor Cards for Speciality Matches */}
      {matchedDoctors.length > 0 && !appointmentDetails && (
        <div className="grid grid-cols-1 gap-4">
          {matchedDoctors.map((doc) => (
            <DoctorCard
              key={doc.id}
              doctorId={doc.id}
              onSchedule={() => handleScheduleClick(doc.id)}
            />
          ))}
        </div>
      )}

      {/* Doctor Card for ID Search */}
      {selectedDoctorId && !appointmentDetails && matchedDoctors.length === 0 && (
        <DoctorCard doctorId={selectedDoctorId} onSchedule={() => handleScheduleClick(selectedDoctorId)} />
      )}

      {/* Slot Selector */}
      {showScheduleCard && !appointmentDetails && (
        <SlotSelector
          doctorId={selectedDoctorId}
          onConfirm={(details) => {
            setAppointmentDetails(details);
            setShowScheduleCard(false);
          }}
        />
      )}

      {/* Appointment Card */}
      {appointmentDetails && (
        <AppointmentCard appointment={appointmentDetails} />
      )}
    </div>
  );
};

export default Appointment;
