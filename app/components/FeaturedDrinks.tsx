import Image from "next/image";
import { shopData } from "@/app/lib/shopData";

export default function FeaturedDrinks() {
  return (
    <section className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-amber-900 mb-12 text-center">
        Fan Favorites
      </h2>

      <div className="space-y-16">
        {shopData.featured.map((item, index) => (
          <div
            key={item.name}
            className={`flex flex-col md:flex-row items-center gap-8 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="w-full md:w-1/2 aspect-square relative rounded-xl overflow-hidden bg-amber-100">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl font-bold text-amber-900 mb-2">
                {item.name}
              </h3>
              <p className="text-amber-700 mb-3">{item.description}</p>
              <span className="text-xl font-semibold text-amber-600">
                ${item.price.toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}