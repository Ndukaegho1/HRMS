import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface DashboardDonutChartCardProps {
  title: string;
  data: Array<{
    name: string;
    value: number;
  }>;
}

const chartColors = ["#153585", "#3b82f6", "#60a5fa", "#93c5fd", "#cbd5e1"];

const DashboardDonutChartCard = ({ title, data }: DashboardDonutChartCardProps) => {
  const filteredData = data.filter((item) => item.value > 0);

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>

      <div className="mt-4 h-[320px]">
        {filteredData.length === 0 ? (
          <div className="flex h-full items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-500">
            No chart data yet.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={filteredData}
                dataKey="value"
                nameKey="name"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={3}
              >
                {filteredData.map((entry, index) => (
                  <Cell key={`${entry.name}-${index}`} fill={chartColors[index % chartColors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default DashboardDonutChartCard;
