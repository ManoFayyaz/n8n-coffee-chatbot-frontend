import { shopData } from "@/app/lib/shopData";

export default function InfoSection() {
  const details = [
    { label: "Hours", value: shopData.hours },
    { label: "Location", value: shopData.location },
    { label: "Payment", value: shopData.payment.join(", ") },
    { label: "Promotion", value: shopData.promotion },
    { label: "Extras", value: shopData.extras.join(", ") },
  ];

  return (
    <section className="py-16 px-6 max-w-2xl mx-auto text-amber-900">
      <h2 className="text-3xl font-bold mb-8 text-center">Visit Us</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {details.map((item) => (
          <div
            key={item.label}
            className="bg-amber-50 border border-amber-200 rounded-lg p-4"
          >
            <p className="text-sm uppercase tracking-wide text-amber-600 font-semibold">
              {item.label}
            </p>
            <p className="text-lg">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}