import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,

  LinearScale,

  PointElement,

  LineElement,

  Tooltip,

  Legend,

  Filler,
);

function VisitorChart({ data }) {

    const maxValue = Math.max(...data.map(item => item.total), 0);


const maxY =
  maxValue <= 5
    ? 5
    : Math.ceil(maxValue / 5) * 5;


const stepSize =
  maxY <= 10
    ? 1
    : maxY <= 50
    ? 5
    : 10;
  const hariMinggu = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

const chartData = {
  labels: hariMinggu,

  datasets: [
    {
      label: "Jumlah Pengunjung",

      data: hariMinggu.map((hari) => {
        const item = data.find((item) => item.hari === hari);

        return item ? item.total : 0;
      }),

      borderColor: "#4A90E2",

      backgroundColor: "rgba(74,144,226,.15)",

      fill: true,

      tension: 0.4,
    },
  ],
};

  return (
    <Line
      data={chartData}
      options={{
  responsive: true,

  maintainAspectRatio: false,

  layout: {
    padding: {
      bottom: 20,
    },
  },

  plugins: {
    legend: {
      display: false,
    },
  },

  scales: {
    y: {
      beginAtZero: true,

      max: maxY,

      ticks: {
        stepSize,
      },
    },
  },
}}
    />
  );
}

export default VisitorChart;
