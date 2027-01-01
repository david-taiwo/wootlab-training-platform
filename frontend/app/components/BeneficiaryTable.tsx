type Beneficiary = {
  id: number;
  name: string;
  age: number;
  digitalCentre: string;
  status: string;
};

const beneficiaries: Beneficiary[] = [
  {
    id: 1,
    name: "Taiwo Adeleke",
    age: 25,
    digitalCentre: "LG0836",
    status: "week 1",
  },
  {
    id: 2,
    name: "Kehinde Adeleke",
    age: 35,
    digitalCentre: "LG0066",
    status: "week 1",
  },
  {
    id: 1,
    name: "Akanni Emmanuel",
    age: 45,
    digitalCentre: "LG0836",
    status: "week 2",
  },
];

export default function BeneficiaryTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-3">Name</th>
            <th className="p-3">Age</th>
            <th className="p-3">Digital Centre</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {beneficiaries.map((beneficiary) => (
            <tr key={beneficiary.id} className="border-b">
              <td className="p-3">{beneficiary.name}</td>
              <td className="p-3">{beneficiary.age}</td>
              <td className="p-3">{beneficiary.digitalCentre}</td>
              <td className="p-3">{beneficiary.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
