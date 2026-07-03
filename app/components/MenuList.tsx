import { shopData } from "@/app/lib/shopData";

export default function MenuList() {
  return (
    <section className="py-16 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-amber-900 mb-10 text-center">
        Our Menu
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {shopData.menu.map((item) => (
          <div
            key={item.name}
            className="bg-white border border-amber-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex justify-between items-center"
          >
            <span className="text-lg font-medium text-amber-900">{item.name}</span>
            <span className="text-lg text-amber-600 font-bold">${item.price.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}


// import { shopData } from "@/app/lib/shopData";

// export default function MenuList() {
//   return (
//     <section className="py-16 px-6 max-w-2xl mx-auto">
//       <h2 className="text-3xl font-bold text-amber-900 mb-8 text-center">
//         Our Menu
//       </h2>
//       <div className="space-y-4">
//         {shopData.menu.map((item) => (
//           <div
//             key={item.name}
//             className="flex justify-between border-b border-amber-200 pb-2"
//           >
//             <span className="text-lg text-amber-900">{item.name}</span>
//             <span className="text-lg text-amber-700 font-semibold">
//               ${item.price.toFixed(2)}
//             </span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }