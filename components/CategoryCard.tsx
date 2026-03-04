interface Props {
  title: string;
}

export default function CategoryCard({ title }: Props) {
  return (
    <div className="border rounded-lg p-6 shadow hover:scale-105 transition">
      <h2 className="text-lg font-semibold">{title}</h2>
    </div>
  );
}