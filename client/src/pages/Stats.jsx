import React, { useState } from "react";
import LineChart from "../components/LineChart";
import BarChart from "../components/BarChart";

const metricConfig = {
  blood_pressure: {
    label: "Blood Pressure",
    unit: "mmHg",
    type: "line",
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Systolic",
        data: [120, 125, 130, 128],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
      },
      {
        label: "Diastolic",
        data: [80, 82, 85, 83],
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.2)",
      },
    ],
  },
  heart_rate: {
    label: "Heart Rate",
    unit: "bpm",
    type: "line",
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Heart Rate",
        data: [72, 75, 78, 76],
        borderColor: "#f59e0b",
        backgroundColor: "rgba(245,158,11,0.2)",
      },
    ],
  },
  weight: {
    label: "Weight",
    unit: "kg",
    type: "line",
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Weight",
        data: [70, 71, 70.5, 70.2],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239,68,68,0.2)",
      },
    ],
  },
  bmi: {
    label: "BMI",
    unit: "kg/m²",
    type: "line",
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "BMI",
        data: [22.8, 23.0, 22.9, 22.7],
        borderColor: "#ec4899",
        backgroundColor: "rgba(236,72,153,0.2)",
      },
    ],
  },
  blood_sugar: {
    label: "Blood Sugar",
    unit: "mg/dL",
    type: "line",
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Glucose",
        data: [95, 100, 98, 97],
        borderColor: "#0ea5e9",
        backgroundColor: "rgba(14,165,233,0.2)",
      },
    ],
  },
  cholesterol: {
    label: "Cholesterol",
    unit: "mg/dL",
    type: "bar",
    labels: ["HDL", "LDL", "Total"],
    datasets: [
      {
        label: "Cholesterol Levels",
        data: [55, 130, 190],
        backgroundColor: ["#4ade80", "#f87171", "#60a5fa"],
      },
    ],
  },
  oxygen_saturation: {
    label: "Oxygen Saturation",
    unit: "%",
    type: "line",
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "SpO₂",
        data: [98, 97, 99, 98],
        borderColor: "#6366f1",
        backgroundColor: "rgba(99,102,241,0.2)",
      },
    ],
  },
  temperature: {
    label: "Temperature",
    unit: "°C",
    type: "line",
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Body Temp",
        data: [36.6, 36.7, 36.5, 36.8],
        borderColor: "#f43f5e",
        backgroundColor: "rgba(244,63,94,0.2)",
      },
    ],
  },
  respiratory_rate: {
    label: "Respiratory Rate",
    unit: "breaths/min",
    type: "line",
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Respiratory Rate",
        data: [16, 17, 15, 16],
        borderColor: "#14b8a6",
        backgroundColor: "rgba(20,184,166,0.2)",
      },
    ],
  },
  sleep_duration: {
    label: "Sleep Duration",
    unit: "hours",
    type: "bar",
    labels: ["Mon", "Tue", "Wed", "Thu"],
    datasets: [
      {
        label: "Sleep",
        data: [7, 6.5, 8, 7.5],
        backgroundColor: "#a78bfa",
      },
    ],
  },
  activity_level: {
    label: "Activity Level",
    unit: "steps/day",
    type: "line",
    labels: ["Mon", "Tue", "Wed", "Thu"],
    datasets: [
      {
        label: "Steps",
        data: [5000, 7000, 6500, 8000],
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.2)",
      },
    ],
  },
};

const Stats = () => {
  const [selectedMetric, setSelectedMetric] = useState("blood_pressure");
  const config = metricConfig[selectedMetric];

  return (
    <div className="px-8 py-6">
      <h2 className="text-3xl font-semibold mb-6">Health Stats Overview</h2>

      {/* Dropdown Selector */}
      <div className="mb-6">
        <label className="block mb-2 font-medium text-lg">Select Metric</label>
        <select
          value={selectedMetric}
          onChange={(e) => setSelectedMetric(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-md"
        >
          {Object.entries(metricConfig).map(([key, cfg]) => (
            <option key={key} value={key}>
              {cfg.label}
            </option>
          ))}
        </select>
      </div>

      {/* Chart Display */}
      <div className="border rounded-lg p-4 shadow-sm bg-white">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">{config.label}</h3>
        {config.type === "line" ? (
          <LineChart
            labels={config.labels}
            datasets={config.datasets}
            title={`${config.label} (${config.unit})`}
          />
        ) : (
          <BarChart
            labels={config.labels}
            datasets={config.datasets}
            title={`${config.label} (${config.unit})`}
          />
        )}
      </div>
    </div>
  );
};

export default Stats;
