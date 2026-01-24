// // "use client"
// // import Link from 'next/link';
// // import { useState } from 'react';

// // export default function Navbar() {
// //   const [open, setOpen] = useState(false);
// //   return (
// //     <nav className='bg-black text-white w-full flex p-15 gap-20 sticky top-0 z-50 '>
// //       {/* Logo */}
// //       <div className='text-3xl font-serif font-bold'>
// //         <Link href="/">Heavy Equipment Operators Association (HEOA)</Link>

// //          <button
// //           onClick={() => setOpen(true)}
// //           className="text-3xl md:hidden"
// //         >
// //           ☰
// //         </button>
// //       </div>

// //       {/* Desktop Links */}
// //       <ul className='hidden md:flex gap-10'>
// //         <li><Link href="/about">About us</Link></li>
// //         <li><Link href="/cranes">Cranes</Link></li>
// //         <li><Link href="/excavator">Excavator</Link></li>
// //         <li><Link href="/services">Services</Link></li>
// //         <li><Link href="/contact">Contact</Link></li>
// //       </ul>

// //       {/* Hamburger button */}
      
// //       {/* Mobile Menu */}
// //       {open && (
// //         <div className={`fixed top-0 left-0 w-full bg-black shadow-lg overflow-hidden transition-all duration-500 ease-in-out z-40`}>
// //           <ul className="md:hidden flex flex-col items-center justify-center h-64 gap-6 pt-16">
// //             <li className='text-lg font-medium' onClick={() => setOpen(false)}>
// //               <Link href="/">Home</Link>
// //             </li>
// //             <li className='text-lg font-medium' onClick={() => setOpen(false)}>
// //               <Link href="/about">About us</Link>
// //             </li>
// //             <li className='text-lg font-medium' onClick={() => setOpen(false)}>
// //               <Link href="/cranes">Cranes</Link>
// //             </li>
// //             <li className='text-lg font-medium' onClick={() => setOpen(false)}>
// //               <Link href="/excavator">Excavator</Link>
// //             </li>
// //             <li className='text-lg font-medium' onClick={() => setOpen(false)}>
// //               <Link href="/services">Services</Link>
// //             </li>
// //             <li className='text-lg font-medium' onClick={() => setOpen(false)}>
// //               <Link href="/contact">Contact</Link>
// //             </li>
// //           </ul>
// //         </div>
// //       )}
// //     </nav>
// //   );
// // }


// "use client";
// import Link from "next/link";
// import { useState } from "react";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   return (
//     <nav className="bg-black text-white w-full flex items-center px-4 py-3 md:p-15 gap-4 md:gap-20 sticky top-0 z-50">
      
//       {/* Logo + Hamburger */}
//       <div className="text-xl md:text-3xl font-serif font-bold flex justify-between items-center w-full md:w-auto">
//         <Link href="/">Heavy Equipment Operators Association (HEOA)</Link>

//         {/* Hamburger (mobile only) */}
//         <button
//           onClick={() => setOpen(true)}
//           className="text-3xl md:hidden"
//         >
//           ☰
//         </button>
//       </div>

//       {/* Desktop Links */}
//       <ul className="hidden md:flex gap-10">
//         <li><Link href="/about">About us</Link></li>
//         <li><Link href="/cranes">Cranes</Link></li>
//         <li><Link href="/excavator">Excavator</Link></li>
//         <li><Link href="/services">Services</Link></li>
//         <li><Link href="/contact">Contact</Link></li>
//       </ul>

//       {/* Mobile Fullscreen Overlay Menu */}
//       {open && (
//         <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center md:hidden">
          
//           {/* Close button */}
//           <button
//             onClick={() => setOpen(false)}
//             className="absolute top-5 right-6 text-4xl text-white"
//           >
//             ✕
//           </button>

//           <ul className="flex flex-col items-center gap-8 text-2xl font-medium">
//             <li onClick={() => setOpen(false)}>
//               <Link href="/">Home</Link>
//             </li>
//             <li onClick={() => setOpen(false)}>
//               <Link href="/about">About us</Link>
//             </li>
//             <li onClick={() => setOpen(false)}>
//               <Link href="/cranes">Cranes</Link>
//             </li>
//             <li onClick={() => setOpen(false)}>
//               <Link href="/excavator">Excavator</Link>
//             </li>
//             <li onClick={() => setOpen(false)}>
//               <Link href="/services">Services</Link>
//             </li>
//             <li onClick={() => setOpen(false)}>
//               <Link href="/contact">Contact</Link>
//             </li>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// }

"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black text-white w-full flex items-center px-4 py-3 md:p-15 gap-4 md:gap-20 sticky top-0 z-50">
      
      {/* Logo + Hamburger */}
      <div className="flex justify-between items-center w-full md:w-auto">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-xl md:text-3xl font-serif font-bold truncate max-w-[200px] md:max-w-full"
        >
          Heavy Equipment Operators Association (HEOA)
        </Link>

        {/* Hamburger (mobile only) */}
        <button
          onClick={() => setOpen(true)}
          className="text-3xl md:hidden"
        >
          ☰
        </button>
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex gap-10">
        <li><Link href="/about">About us</Link></li>
        <li><Link href="/cranes">Cranes</Link></li>
        <li><Link href="/excavator">Excavator</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>

      {/* Mobile Fullscreen Overlay Menu */}
      {open && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center md:hidden">
          
          {/* Close button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-5 right-6 text-4xl text-white"
          >
            ✕
          </button>

          {/* Mobile logo with ellipsis */}

          <ul className="flex flex-col items-center gap-8 text-2xl font-medium">
            <li onClick={() => setOpen(false)}>
              <Link href="/">Home</Link>
            </li>
            <li onClick={() => setOpen(false)}>
              <Link href="/about">About us</Link>
            </li>
            <li onClick={() => setOpen(false)}>
              <Link href="/cranes">Cranes</Link>
            </li>
            <li onClick={() => setOpen(false)}>
              <Link href="/excavator">Excavator</Link>
            </li>
            <li onClick={() => setOpen(false)}>
              <Link href="/services">Services</Link>
            </li>
            <li onClick={() => setOpen(false)}>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
