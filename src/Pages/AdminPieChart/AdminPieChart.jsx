import React from "react";
import { PieChart } from "react-minimal-pie-chart";

const AdminPieChart = ({ totalUsers, totalComments, totalPosts }) => {
  const sampleChartData = [
    { title: "Total Posts", value: totalPosts.length, color: "#E38627" },
    { title: "Total Comments", value: totalComments.length, color: "#C13C37" },
    { title: "Total Users", value: totalUsers.length, color: "#6A2135" },
  ];

  return (
    <div className="bg-blue-100 border-blue-100 rounded-box border p-4 h-72">
      <PieChart
        data={sampleChartData}
        animate
        label={({ dataEntry }) => `${Math.round(dataEntry.value)}`}
        labelStyle={{ fontSize: "5px", fill: "#000" }}
        radius={25}
        labelPosition={112}
      />
    </div>
  );
};

export default AdminPieChart;
