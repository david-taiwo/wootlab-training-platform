type StatisticsCardProps = {
  title: string;
  value: number;
  description: string;
};

export default function StatisticsCard({
  title,
  value,
  description,
}: StatisticsCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-3xl font-bold text-gray-900 mt-2">{value}</h2>
      <p className="text-sm text-gray-500 mt 2">{description}</p>
    </div>
  );
}
