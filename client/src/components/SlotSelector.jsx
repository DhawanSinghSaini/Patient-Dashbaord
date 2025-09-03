import React, { useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './SlotSelector.css';

const SlotSelector = ({ doctorId, onConfirm }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [doctorName, setDoctorName] = useState('');

  const placeholderDoctors = [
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

  const slotData = {
    "2025-09-01": [
      { time: "10:00 AM", seats: 3, type: "Virtual" },
      { time: "2:00 PM", seats: 1, type: "In-Person" },
    ],
    "2025-09-03": [
      { time: "11:30 AM", seats: 2, type: "Virtual" },
    ],
    "2025-09-05": [
      { time: "9:00 AM", seats: 2, type: "In-Person" },
      { time: "3:00 PM", seats: 3, type: "Virtual" },
    ],
  };

  const availableDates = Object.keys(slotData).map((dateStr) => new Date(dateStr));

  useEffect(() => {
    const doc = placeholderDoctors.find((d) => d.id === doctorId);
    setDoctorName(doc?.name || `Doctor ${doctorId}`);
  }, [doctorId]);

  const getDateKey = (date) => date.toLocaleDateString("en-CA");

  const tileClassName = ({ date, view }) => {
    if (view === 'month') {
      const isAvailable = availableDates.some(
        (available) => available.toDateString() === date.toDateString()
      );
      return isAvailable ? 'available-date' : '';
    }
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const handleSchedule = () => {
    const details = {
      doctorId,
      doctorName,
      date: selectedDate,
      time: selectedSlot.time,
      type: selectedSlot.type,
    };
    onConfirm(details);
  };

  return (
    <div className="mt-6 w-full p-6 bg-white shadow-md rounded-xl">
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Select Slot for {doctorName}
      </h3>

      <div className="rounded-xl border-2 border-blue-600 p-4">
        <Calendar
          onChange={handleDateClick}
          value={selectedDate}
          tileClassName={tileClassName}
          className="w-full text-sm"
        />
      </div>

      {selectedDate && (
        <div className="mt-6">
          <p className="text-lg font-bold text-gray-900 mb-2">
            Selected Date: {selectedDate.toDateString()}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-4">
            {(slotData[getDateKey(selectedDate)] || []).map((slot, index) => (
              <button
                key={index}
                onClick={() => setSelectedSlot(slot)}
                className={`slot-button ${
                  selectedSlot?.time === slot.time && selectedSlot?.type === slot.type ? 'slot-selected' : ''
                }`}
              >
                <p>{slot.time} <span className="text-xs text-blue-600">({slot.type})</span></p>
                <p className="text-sm text-gray-600">Seats Available: {slot.seats}</p>
              </button>
            ))}
          </div>

          {(slotData[getDateKey(selectedDate)] || []).length === 0 && (
            <p className="text-gray-500 italic">No slots available for this date.</p>
          )}

          {selectedSlot && (
            <button onClick={handleSchedule} className="schedule-button">
              Schedule Appointment
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SlotSelector;
