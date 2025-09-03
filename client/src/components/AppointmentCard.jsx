import React from 'react';

const AppointmentCard = ({ appointment }) => {
  if (!appointment) return null;

  const { doctorId, doctorName, date, time, type } = appointment;

  return (
    <div className="bg-white shadow-md rounded-xl p-4 mb-4 border border-gray-200">
      <h4 className="text-lg font-bold text-blue-700 mb-2">Appointment Confirmed</h4>

      <div className="text-gray-800 space-y-1">
        <p><span className="font-semibold">Doctor ID:</span> {doctorId}</p>
        <p><span className="font-semibold">Doctor Name:</span> {doctorName}</p>
        <p><span className="font-semibold">Date:</span> {new Date(date).toDateString()}</p>
        <p><span className="font-semibold">Time:</span> {time}</p>
        <p><span className="font-semibold">Consult Type:</span> {type}</p>
      </div>
    </div>
  );
};

export default AppointmentCard;
