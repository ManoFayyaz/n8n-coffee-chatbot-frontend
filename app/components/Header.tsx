import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-amber-900 text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
      <span className="text-2xl font-bold tracking-tight">☕ Bean & Brew</span>
      <nav className="flex gap-8 text-sm font-medium">
        <Link href="/" className="hover:text-amber-300 transition-colors">Home</Link>
        <Link href="/menu" className="hover:text-amber-300 transition-colors">Menu</Link>
        <Link href="/about" className="hover:text-amber-300 transition-colors">About</Link>
      </nav>
    </header>
  );
}




// import Link from "next/link";

// export default function Header() {
//   return (
//     <header className="bg-amber-900 text-white px-6 py-4 flex justify-between items-center">
//       <span className="text-xl font-bold">Bean & Brew</span>
//       <nav className="flex gap-6">
//         <Link href="/">Home</Link>
//         <Link href="/menu">Menu</Link>
//         <Link href="/about">About</Link>
//       </nav>
//     </header>
//   );
// }