import React, { useEffect, useState } from 'react';

const DoctorCard = ({ doctorId, onSchedule }) => {
  const [doctor, setDoctor] = useState(null);

  const placeholderDoctors = [
  // 🫀 Cardiologists
  { id: "D001", name: "Dr. Ayesha Mehta", speciality: "Cardiologist", consultType: ["Virtual", "In-Person"] },
  { id: "D002", name: "Dr. Ramesh Kulkarni", speciality: "Cardiologist", consultType: ["Virtual"] },
  { id: "D003", name: "Dr. Sneha Rao", speciality: "Cardiologist", consultType: ["In-Person"] },
  { id: "D004", name: "Dr. Arvind Nair", speciality: "Cardiologist", consultType: ["Virtual", "In-Person"] },

  // 🧠 Neurologists
  { id: "D005", name: "Dr. Vikram Desai", speciality: "Neurologist", consultType: ["In-Person"] },
  { id: "D006", name: "Dr. Neha Sinha", speciality: "Neurologist", consultType: ["Virtual"] },
  { id: "D007", name: "Dr. Karan Patel", speciality: "Neurologist", consultType: ["Virtual", "In-Person"] },
  { id: "D008", name: "Dr. Priya Shah", speciality: "Neurologist", consultType: ["In-Person"] },

  // 🧬 Oncologists
  { id: "D009", name: "Dr. Meera Sinha", speciality: "Oncologist", consultType: ["In-Person"] },
  { id: "D010", name: "Dr. Rajeev Menon", speciality: "Oncologist", consultType: ["Virtual", "In-Person"] },
  { id: "D011", name: "Dr. Tanya Bhatia", speciality: "Oncologist", consultType: ["Virtual"] },
  { id: "D012", name: "Dr. Mohit Agarwal", speciality: "Oncologist", consultType: ["Virtual", "In-Person"] },

  // 👶 Pediatricians
  { id: "D013", name: "Dr. Sneha Iyer", speciality: "Pediatrician", consultType: ["In-Person"] },
  { id: "D014", name: "Dr. Anjali Rao", speciality: "Pediatrician", consultType: ["Virtual"] },
  { id: "D015", name: "Dr. Harsh Vardhan", speciality: "Pediatrician", consultType: ["Virtual", "In-Person"] },
  { id: "D016", name: "Dr. Kavita Singh", speciality: "Pediatrician", consultType: ["In-Person"] },

  // 🧘‍♀️ Psychiatrists
  { id: "D017", name: "Dr. Priya Nair", speciality: "Psychiatrist", consultType: ["Virtual", "In-Person"] },
  { id: "D018", name: "Dr. Suresh Patil", speciality: "Psychiatrist", consultType: ["Virtual"] },
  { id: "D019", name: "Dr. Ritu Jain", speciality: "Psychiatrist", consultType: ["In-Person"] },
  { id: "D020", name: "Dr. Deepak Malhotra", speciality: "Psychiatrist", consultType: ["Virtual", "In-Person"] },
];



  useEffect(() => {
    const found = placeholderDoctors.find((doc) => doc.id === doctorId);
    setDoctor(found || null);
  }, [doctorId]);

  if (!doctor) return null;

  return (
    <div className="mt-6 w-full p-6 bg-white shadow-md rounded-xl">
      <h3 className="text-xl font-bold text-gray-900 mb-2">{doctor.name}</h3>
      <p className="text-gray-700 mb-1">Speciality: {doctor.speciality}</p>
      <p className="text-gray-700 mb-4">Consultation: {doctor.consultType.join(", ")}</p>
      <button
        className="px-6 py-2 bg-blue-600 text-white text-lg font-medium rounded-full hover:bg-blue-700 transition"
        onClick={onSchedule}
      >
        Schedule Appointment
      </button>
    </div>
  );
};

export default DoctorCard;

