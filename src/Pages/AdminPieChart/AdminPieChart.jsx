import React from "react";
import { PieChart } from "react-minimal-pie-chart";
const sampleChartData = [
  { title: "Admins", value: 5, color: "#E38627" },
  { title: "Users", value: 15, color: "#C13C37" },
  { title: "Guests", value: 8, color: "#6A2135" },
];

const AdminPieChart = () => {
  return (
    <div className="bg-blue-100 border-blue-100 rounded-box border p-4 h-72">
      <PieChart
        data={sampleChartData}
        animate
        label={({ dataEntry }) => `${Math.round(dataEntry.value)}`}
        labelStyle={{ fontSize: '5px', fill: '#000' }}
        radius={25}
        labelPosition={112}
      />
    </div>
  );
};

export default AdminPieChart;