// components/BarChart.js
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

const BarChart = ({ labels, datasets, title }) => {
  const data = { labels, datasets };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: title,
        color: "#1f2937",
        font: { size: 20, weight: "bold" },
      },
      legend: {
        labels: {
          color: "#1f2937",
          font: { size: 16 },
        },
      },
    },
    layout: {
      padding: 20,
    },
    scales: {
      x: {
        ticks: { color: "#1f2937", font: { size: 14 } },
        grid: { color: "#e5e7eb" },
        beginAtZero: true,
      },
      y: {
        ticks: { color: "#1f2937", font: { size: 14 } },
        grid: { color: "#e5e7eb" },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded shadow h-[550px]">
      <Bar data={data} options={options} />
    </div>
  );
};

export default BarChart;
