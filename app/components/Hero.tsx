import { shopData } from "@/app/lib/shopData";

export default function Hero() {
  return (
    <section className="bg-amber-100 py-20 px-6 text-center">
      <h1 className="text-4xl font-bold text-amber-900 mb-4">
        {shopData.name}
      </h1>
      <p className="text-lg text-amber-800">{shopData.tagline}</p>
    </section>
  );
}