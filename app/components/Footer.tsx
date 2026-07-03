import { shopData } from "@/app/lib/shopData";

export default function Footer() {
  return (
    <footer className="bg-amber-950 text-amber-100 px-6 py-10 mt-auto">
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
        <div>
          <h3 className="text-white font-bold text-lg mb-2">{shopData.name}</h3>
          <p>{shopData.location}</p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-2">Hours</h3>
          <p>{shopData.hours}</p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-2">Payment</h3>
          <p>{shopData.payment.join(", ")}</p>
        </div>
      </div>
      <p className="text-center text-amber-300 text-xs mt-8">
        © 2026 {shopData.name}. All rights reserved.
      </p>
    </footer>
  );
}

// import { shopData } from "@/app/lib/shopData";;

// export default function Footer() {
//   return (
//     <footer className="bg-amber-900 text-white px-6 py-6 text-sm text-center">
//       <p>{shopData.name} — {shopData.location}</p>
//       <p>{shopData.hours}</p>
//     </footer>
//   );
// }