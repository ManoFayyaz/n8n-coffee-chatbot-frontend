import Hero from "@/app/components/Hero";
// import ChatWidget from "@/app/components/ChatWidget";
import { shopData } from "@/app/lib/shopData";
import FeaturedDrinks from "@/app/components/FeaturedDrinks";

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="py-16 px-6 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-amber-900 mb-4">
          Welcome to {shopData.name}
        </h2>
        <p className="text-lg text-amber-800 leading-relaxed">
          Every cup is brewed fresh, every day. Whether you're stopping in for
          a quick espresso or settling in with a book and a latte, we've got
          a seat — and a cup — waiting for you.
        </p>
      </section>
       <FeaturedDrinks />
    </div>
  );
}






// import Hero from "@/app/components/Hero";
// import ChatWidget from "@/app/components/ChatWidget";

// export default function Home() {
//   return (
//     <div>
//       <Hero />
//       <ChatWidget />
//     </div>
//   );
// }