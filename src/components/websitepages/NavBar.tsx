// // "use client";

// // import Image from "next/image";
// // import Link from "next/link";
// // import React, { useState } from "react";
// // import { ChevronDown, MapPin, Menu, User, X } from "lucide-react";

// // import Logo from "@/public/assets/images/WhiteLogo.png";

// // type SubMenuItem = {
// //   label: string;
// //   link: string;
// // };

// // type NavItem = {
// //   label: string;
// //   link: string;
// //   subMenu?: SubMenuItem[];
// // };

// // const navList:= [
// //   {
// //     label: "Products",
// //     link: "/products",
// //     subMenu: [
// //       { label: "Daily Food", link: "/products?category=daily-food",subChild:[
// //     {subLabel:"suble",link:"/sub "},
// //     {subLabel:"suble",link:"/sub "},
// //     {subLabel:"suble",link:"/sub "},
// //     {subLabel:"suble",link:"/sub "}
// //     {subLabel:"suble",link:"/sub "}
// //       ] },
// //       { label: "Organic Grains & Pulses", link: "/products?category=grains" },
// //       { label: "Himalayan Herbs & Spices", link: "/products?category=spices" },
// //       { label: "Pure Ghee & Honey", link: "/products?category=ghee-honey" },
// //     ],
// //   },
// //   {
// //     label: "About us",
// //     link: "/about-us",
// //   },
// //   {
// //     label: "Contact us",
// //     link: "/contact-us",
// //   },
// // ];

// // const NavBar = () => {
// //   const [mobileOpen, setMobileOpen] = useState(false);
// //   const [mobileSubOpen, setMobileSubOpen] = useState(false);

// //   return (
// //     <header className="absolute inset-x-0 top-0 z-30 w-full bg-gradient-to-b from-black/55 via-black/25 to-transparent">
// //       <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
// //         {/* Brand Logo */}
// //         <Link href="/" className="flex shrink-0 items-center">
// //           <Image
// //             src={Logo}
// //             alt="Karnali Mart Logo"
// //             priority
// //             className="h-auto w-28 sm:w-32"
// //           />
// //         </Link>

// //         {/* Desktop Navigation Links */}
// //         <ul className="hidden items-center gap-8 md:flex">
// //           {navList.map((item) => (
// //             <li key={item.label} className="group relative">
// //               <Link
// //                 href={item.link}
// //                 className="flex items-center gap-1.5 py-2 text-sm font-medium tracking-wide text-white/95 transition hover:text-amber-300"
// //               >
// //                 <span>{item.label}</span>
// //                 {item.subMenu && (
// //                   <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
// //                 )}
// //               </Link>

// //               {/* Dropdown Menu */}
// //               {item.subMenu && (
// //                 <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
// //                   <ul className="w-56 overflow-hidden rounded-xl border border-white/15 bg-[#094a25]/95 p-1.5 shadow-xl backdrop-blur-md">
// //                     {item.subMenu.map((sub) => (
// //                       <li key={sub.label}>
// //                         <Link
// //                           href={sub.link}
// //                           className="block rounded-lg px-3.5 py-2 text-sm text-white/90 transition hover:bg-white/10 hover:text-amber-300"
// //                         >
// //                           {sub.label}
// //                         </Link>
// //                       </li>
// //                     ))}
// //                   </ul>
// //                 </div>
// //               )}
// //             </li>
// //           ))}
// //         </ul>

// //         {/* Right Actions: Delivery & Login */}
// //         <div className="hidden items-center gap-3 md:flex">
// //           <button
// //             type="button"
// //             className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:border-amber-300/60 hover:bg-white/20"
// //           >
// //             <MapPin className="h-3.5 w-3.5 text-amber-300" />
// //             <span>Delivery</span>
// //           </button>

// //           <Link
// //             href="/login"
// //             className="flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-semibold text-emerald-950 shadow-sm transition hover:bg-amber-300"
// //           >
// //             <User className="h-3.5 w-3.5" />
// //             <span>Login</span>
// //           </Link>
// //         </div>

// //         {/* Mobile Hamburger Toggle */}
// //         <button
// //           type="button"
// //           onClick={() => setMobileOpen((prev) => !prev)}
// //           aria-label="Toggle Menu"
// //           className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/25 text-white backdrop-blur-md md:hidden"
// //         >
// //           {mobileOpen ? (
// //             <X className="h-5 w-5" />
// //           ) : (
// //             <Menu className="h-5 w-5" />
// //           )}
// //         </button>
// //       </nav>

// //       {/* Mobile Drawer */}
// //       {mobileOpen && (
// //         <div className="mx-4 mt-1 rounded-2xl border border-white/15 bg-[#084723]/95 p-4 text-white shadow-2xl backdrop-blur-lg md:hidden">
// //           <ul className="space-y-2">
// //             {navList.map((item) => (
// //               <li key={item.label}>
// //                 {item.subMenu ? (
// //                   <div>
// //                     <button
// //                       type="button"
// //                       onClick={() => setMobileSubOpen((prev) => !prev)}
// //                       className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
// //                     >
// //                       <span>{item.label}</span>
// //                       <ChevronDown
// //                         className={`h-4 w-4 transition-transform ${
// //                           mobileSubOpen ? "rotate-180" : ""
// //                         }`}
// //                       />
// //                     </button>
// //                     {mobileSubOpen && (
// //                       <ul className="mt-1 space-y-1 pl-4">
// //                         {item.subMenu.map((sub) => (
// //                           <li key={sub.label}>
// //                             <Link
// //                               href={sub.link}
// //                               onClick={() => setMobileOpen(false)}
// //                               className="block rounded-lg px-3 py-1.5 text-xs text-white/85 hover:bg-white/10 hover:text-amber-300"
// //                             >
// //                               {sub.label}
// //                             </Link>
// //                           </li>
// //                         ))}
// //                       </ul>
// //                     )}
// //                   </div>
// //                 ) : (
// //                   <Link
// //                     href={item.link}
// //                     onClick={() => setMobileOpen(false)}
// //                     className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
// //                   >
// //                     {item.label}
// //                   </Link>
// //                 )}
// //               </li>
// //             ))}
// //           </ul>

// //           <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3">
// //             <button
// //               type="button"
// //               className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 py-2 text-xs font-medium text-white"
// //             >
// //               <MapPin className="h-3.5 w-3.5 text-amber-300" />
// //               <span>Delivery</span>
// //             </button>
// //             <Link
// //               href="/login"
// //               onClick={() => setMobileOpen(false)}
// //               className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-amber-400 py-2 text-xs font-semibold text-emerald-950"
// //             >
// //               <User className="h-3.5 w-3.5" />
// //               <span>Login</span>
// //             </Link>
// //           </div>
// //         </div>
// //       )}
// //     </header>
// //   );
// // };

// // export default NavBar;

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import React, { useState } from "react";
// import { ChevronDown, ChevronRight, MapPin, Menu, User, X } from "lucide-react";

// import Logo from "@/public/assets/images/WhiteLogo.png";

// type SubChildItem = {
//   label: string;
//   link: string;
// };

// type SubMenuItem = {
//   label: string;
//   link: string;
//   subChild?: SubChildItem[];
// };

// type NavItem = {
//   label: string;
//   link: string;
//   subMenu?: SubMenuItem[];
// };

// const navList: NavItem[] = [
//   {
//     label: "Products",
//     link: "/products",
//     subMenu: [
//       {
//         label: "Daily Food",
//         link: "/products?category=daily-food",
//         subChild: [
//           {
//             label: "Champa & Sattu",
//             link: "/products?category=daily-food&item=champa-sattu",
//           },
//           {
//             label: "Himalayan Rice & Chiura",
//             link: "/products?category=daily-food&item=rice-chiura",
//           },
//           {
//             label: "Organic Flour & Atta",
//             link: "/products?category=daily-food&item=flour",
//           },
//           {
//             label: "Traditional Snacks",
//             link: "/products?category=daily-food&item=snacks",
//           },
//           {
//             label: "Breakfast Combos",
//             link: "/products?category=daily-food&item=breakfast",
//           },
//         ],
//       },
//       {
//         label: "Organic Grains & Pulses",
//         link: "/products?category=grains",
//         subChild: [
//           {
//             label: "Black & Red Lentils",
//             link: "/products?category=grains&item=lentils",
//           },
//           {
//             label: "Highland Beans (Simi)",
//             link: "/products?category=grains&item=beans",
//           },
//           {
//             label: "Kodo (Finger Millet)",
//             link: "/products?category=grains&item=kodo",
//           },
//           {
//             label: "Buckwheat (Fapar)",
//             link: "/products?category=grains&item=fapar",
//           },
//         ],
//       },
//       {
//         label: "Himalayan Herbs & Spices",
//         link: "/products?category=spices",
//         subChild: [
//           {
//             label: "Timur (Sichuan Pepper)",
//             link: "/products?category=spices&item=timur",
//           },
//           {
//             label: "Highland Turmeric",
//             link: "/products?category=spices&item=turmeric",
//           },
//           {
//             label: "Organic Masala Blends",
//             link: "/products?category=spices&item=masala",
//           },
//         ],
//       },
//       {
//         label: "Pure Ghee & Honey",
//         link: "/products?category=ghee-honey",
//         subChild: [
//           {
//             label: "A2 Cow & Yak Ghee",
//             link: "/products?category=ghee-honey&item=ghee",
//           },
//           {
//             label: "Wild Himalayan Honey",
//             link: "/products?category=ghee-honey&item=honey",
//           },
//         ],
//       },
//     ],
//   },
//   {
//     label: "About us",
//     link: "/about-us",
//   },
//   {
//     label: "Contact us",
//     link: "/contact-us",
//   },
// ];

// const NavBar = () => {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openParent, setOpenParent] = useState<string | null>(null);
//   const [activeSubIndex, setActiveSubIndex] = useState(0);
//   const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);

//   return (
//     <header
//       onMouseLeave={() => setOpenParent(null)}
//       className="absolute inset-x-0 top-0 z-30 w-full bg-gradient-to-b from-black/55 via-black/25 to-transparent"
//     >
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
//         {/* Brand Logo */}
//         <Link href="/" className="flex shrink-0 items-center">
//           <Image
//             src={Logo}
//             alt="Karnali Mart Logo"
//             priority
//             className="h-auto w-28 sm:w-32"
//           />
//         </Link>

//         {/* Desktop Navigation Links */}
//         <ul className="hidden items-center gap-8 md:flex">
//           {navList.map((item) => {
//             const hasMega = Boolean(item.subMenu?.length);
//             const isOpen = openParent === item.label;

//             return (
//               <li
//                 key={item.label}
//                 onMouseEnter={() => {
//                   if (hasMega) {
//                     setOpenParent(item.label);
//                     setActiveSubIndex(0);
//                   } else {
//                     setOpenParent(null);
//                   }
//                 }}
//                 className="relative"
//               >
//                 <Link
//                   href={item.link}
//                   onFocus={() => {
//                     if (hasMega) {
//                       setOpenParent(item.label);
//                       setActiveSubIndex(0);
//                     }
//                   }}
//                   className="flex items-center gap-1.5 py-2 text-sm font-medium tracking-wide text-white/95 transition hover:text-amber-300"
//                 >
//                   <span>{item.label}</span>
//                   {hasMega && (
//                     <ChevronDown
//                       className={`h-4 w-4 transition-transform duration-200 ${
//                         isOpen ? "rotate-180 text-amber-300" : ""
//                       }`}
//                     />
//                   )}
//                 </Link>
//               </li>
//             );
//           })}
//         </ul>

//         {/* Right Actions: Delivery & Login */}
//         <div className="hidden items-center gap-3 md:flex">
//           <button
//             type="button"
//             className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:border-amber-300/60 hover:bg-white/20"
//           >
//             <MapPin className="h-3.5 w-3.5 text-amber-300" />
//             <span>Delivery</span>
//           </button>

//           <Link
//             href="/login"
//             className="flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-semibold text-emerald-950 shadow-sm transition hover:bg-amber-300"
//           >
//             <User className="h-3.5 w-3.5" />
//             <span>Login</span>
//           </Link>
//         </div>

//         {/* Mobile Hamburger Toggle */}
//         <button
//           type="button"
//           onClick={() => setMobileOpen((prev) => !prev)}
//           aria-label="Toggle Menu"
//           className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/25 text-white backdrop-blur-md md:hidden"
//         >
//           {mobileOpen ? (
//             <X className="h-5 w-5" />
//           ) : (
//             <Menu className="h-5 w-5" />
//           )}
//         </button>
//       </nav>

//       {/* Desktop Mega Menu Panel (Parent -> Child -> SubChild) */}
//       {navList.map((item) => {
//         if (!item.subMenu?.length || openParent !== item.label) return null;

//         const currentSub = item.subMenu[activeSubIndex] ?? item.subMenu[0];

//         return (
//           <div
//             key={`${item.label}-mega`}
//             className="mx-auto hidden max-w-5xl px-4 sm:px-8 md:block"
//           >
//             <div className="grid grid-cols-12 overflow-hidden rounded-2xl border border-white/15 bg-[#084723]/95 text-white shadow-2xl backdrop-blur-xl">
//               {/* Left Column: Child Categories (subMenu) */}
//               <div className="col-span-5 border-r border-white/10 p-3">
//                 <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300/90">
//                   Categories
//                 </p>
//                 <ul className="mt-1 space-y-1">
//                   {item.subMenu.map((sub, idx) => {
//                     const isActive = idx === activeSubIndex;
//                     return (
//                       <li
//                         key={sub.label}
//                         onMouseEnter={() => setActiveSubIndex(idx)}
//                       >
//                         <Link
//                           href={sub.link}
//                           onClick={() => setOpenParent(null)}
//                           className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition ${
//                             isActive
//                               ? "bg-white/15 font-medium text-amber-300"
//                               : "text-white/90 hover:bg-white/10 hover:text-amber-300"
//                           }`}
//                         >
//                           <span>{sub.label}</span>
//                           {sub.subChild && sub.subChild.length > 0 && (
//                             <ChevronRight className="h-4 w-4 opacity-80" />
//                           )}
//                         </Link>
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </div>

//               {/* Right Column: Grandchild Items (subChild) */}
//               <div className="col-span-7 p-4">
//                 <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
//                   <Link
//                     href={currentSub.link}
//                     onClick={() => setOpenParent(null)}
//                     className="text-sm font-semibold text-amber-300 hover:underline"
//                   >
//                     {currentSub.label}
//                   </Link>
//                   <Link
//                     href={currentSub.link}
//                     onClick={() => setOpenParent(null)}
//                     className="text-xs text-white/75 hover:text-amber-300"
//                   >
//                     View all →
//                   </Link>
//                 </div>

//                 {currentSub.subChild && currentSub.subChild.length > 0 ? (
//                   <ul className="grid grid-cols-2 gap-2">
//                     {currentSub.subChild.map((child) => (
//                       <li key={child.label}>
//                         <Link
//                           href={child.link}
//                           onClick={() => setOpenParent(null)}
//                           className="block rounded-lg px-3 py-2 text-sm text-white/90 transition hover:bg-white/10 hover:text-amber-300"
//                         >
//                           {child.label}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="py-4 text-xs text-white/70">
//                     Explore all items in {currentSub.label}.
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>
//         );
//       })}

//       {/* Mobile Drawer with 3-Level Accordion */}
//       {mobileOpen && (
//         <div className="mx-4 mt-1 rounded-2xl border border-white/15 bg-[#084723]/95 p-4 text-white shadow-2xl backdrop-blur-lg md:hidden">
//           <ul className="space-y-2">
//             {navList.map((item) => (
//               <li key={item.label}>
//                 {item.subMenu ? (
//                   <div>
//                     <button
//                       type="button"
//                       onClick={() =>
//                         setOpenParent((prev) =>
//                           prev === item.label ? null : item.label,
//                         )
//                       }
//                       className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
//                     >
//                       <span>{item.label}</span>
//                       <ChevronDown
//                         className={`h-4 w-4 transition-transform ${
//                           openParent === item.label ? "rotate-180" : ""
//                         }`}
//                       />
//                     </button>

//                     {openParent === item.label && (
//                       <ul className="mt-1 space-y-1.5 pl-3">
//                         {item.subMenu.map((sub) => {
//                           const hasGrandChildren = Boolean(
//                             sub.subChild?.length,
//                           );
//                           const isSubExpanded = openMobileSub === sub.label;

//                           return (
//                             <li
//                               key={sub.label}
//                               className="rounded-lg bg-white/5 p-1.5"
//                             >
//                               <div className="flex items-center justify-between">
//                                 <Link
//                                   href={sub.link}
//                                   onClick={() => setMobileOpen(false)}
//                                   className="px-2 py-1 text-xs font-medium text-white/90 hover:text-amber-300"
//                                 >
//                                   {sub.label}
//                                 </Link>
//                                 {hasGrandChildren && (
//                                   <button
//                                     type="button"
//                                     onClick={() =>
//                                       setOpenMobileSub((prev) =>
//                                         prev === sub.label ? null : sub.label,
//                                       )
//                                     }
//                                     aria-label={`Toggle ${sub.label} items`}
//                                     className="rounded p-1 text-white/80 hover:bg-white/10"
//                                   >
//                                     <ChevronDown
//                                       className={`h-3.5 w-3.5 transition-transform ${
//                                         isSubExpanded ? "rotate-180" : ""
//                                       }`}
//                                     />
//                                   </button>
//                                 )}
//                               </div>

//                               {hasGrandChildren && isSubExpanded && (
//                                 <ul className="mt-1 space-y-1 border-t border-white/10 pt-1.5 pl-3">
//                                   {sub.subChild!.map((child) => (
//                                     <li key={child.label}>
//                                       <Link
//                                         href={child.link}
//                                         onClick={() => setMobileOpen(false)}
//                                         className="block rounded px-2 py-1 text-xs text-white/80 hover:text-amber-300"
//                                       >
//                                         {child.label}
//                                       </Link>
//                                     </li>
//                                   ))}
//                                 </ul>
//                               )}
//                             </li>
//                           );
//                         })}
//                       </ul>
//                     )}
//                   </div>
//                 ) : (
//                   <Link
//                     href={item.link}
//                     onClick={() => setMobileOpen(false)}
//                     className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
//                   >
//                     {item.label}
//                   </Link>
//                 )}
//               </li>
//             ))}
//           </ul>

//           <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3">
//             <button
//               type="button"
//               className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 py-2 text-xs font-medium text-white"
//             >
//               <MapPin className="h-3.5 w-3.5 text-amber-300" />
//               <span>Delivery</span>
//             </button>
//             <Link
//               href="/login"
//               onClick={() => setMobileOpen(false)}
//               className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-amber-400 py-2 text-xs font-semibold text-emerald-950"
//             >
//               <User className="h-3.5 w-3.5" />
//               <span>Login</span>
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// };

// export default NavBar;

"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, MapPin, Menu, User, X } from "lucide-react";

import Logo from "@/public/assets/images/WhiteLogo.png";

type SubChildItem = {
  label: string;
  link: string;
};

type SubMenuItem = {
  label: string;
  link: string;
  subChild?: SubChildItem[];
};

type NavItem = {
  label: string;
  link: string;
  subMenu?: SubMenuItem[];
};

const navList: NavItem[] = [
  {
    label: "Products",
    link: "/products",
    subMenu: [
      {
        label: "Daily Food",
        link: "/products?category=daily-food",
        subChild: [
          {
            label: "Champa & Sattu",
            link: "/products?category=daily-food&item=champa-sattu",
          },
          {
            label: "Himalayan Rice & Chiura",
            link: "/products?category=daily-food&item=rice-chiura",
          },
          {
            label: "Organic Flour & Atta",
            link: "/products?category=daily-food&item=flour",
          },
          {
            label: "Traditional Snacks",
            link: "/products?category=daily-food&item=snacks",
          },
          {
            label: "Breakfast Combos",
            link: "/products?category=daily-food&item=breakfast",
          },
        ],
      },
      {
        label: "Organic Grains & Pulses",
        link: "/products?category=grains",
        subChild: [
          {
            label: "Black & Red Lentils",
            link: "/products?category=grains&item=lentils",
          },
          {
            label: "Highland Beans (Simi)",
            link: "/products?category=grains&item=beans",
          },
          {
            label: "Kodo (Finger Millet)",
            link: "/products?category=grains&item=kodo",
          },
          {
            label: "Buckwheat (Fapar)",
            link: "/products?category=grains&item=fapar",
          },
        ],
      },
      {
        label: "Himalayan Herbs & Spices",
        link: "/products?category=spices",
        subChild: [
          {
            label: "Timur (Sichuan Pepper)",
            link: "/products?category=spices&item=timur",
          },
          {
            label: "Highland Turmeric",
            link: "/products?category=spices&item=turmeric",
          },
          {
            label: "Organic Masala Blends",
            link: "/products?category=spices&item=masala",
          },
        ],
      },
      {
        label: "Pure Ghee & Honey",
        link: "/products?category=ghee-honey",
        subChild: [
          {
            label: "A2 Cow & Yak Ghee",
            link: "/products?category=ghee-honey&item=ghee",
          },
          {
            label: "Wild Himalayan Honey",
            link: "/products?category=ghee-honey&item=honey",
          },
        ],
      },
    ],
  },
  {
    label: "About us",
    link: "/about-us",
  },
  {
    label: "Contact us",
    link: "/contact-us",
  },
];

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openParent, setOpenParent] = useState<string | null>(null);
  const [activeSubIndex, setActiveSubIndex] = useState(0);
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      onMouseLeave={() => setOpenParent(null)}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled || mobileOpen || openParent
          ? "border-b border-white/15 bg-[#084723]/95 shadow-lg backdrop-blur-xl"
          : "bg-gradient-to-b from-black/55 via-black/25 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src={Logo}
            alt="Karnali Mart Logo"
            priority
            className="h-auto w-28 sm:w-32"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navList.map((item) => {
            const hasMega = Boolean(item.subMenu?.length);
            const isOpen = openParent === item.label;

            return (
              <li
                key={item.label}
                onMouseEnter={() => {
                  if (hasMega) {
                    setOpenParent(item.label);
                    setActiveSubIndex(0);
                  } else {
                    setOpenParent(null);
                  }
                }}
                className="relative"
              >
                <Link
                  href={item.link}
                  onFocus={() => {
                    if (hasMega) {
                      setOpenParent(item.label);
                      setActiveSubIndex(0);
                    }
                  }}
                  className="flex items-center gap-1.5 py-2 text-sm font-medium tracking-wide text-white/95 transition hover:text-amber-300"
                >
                  <span>{item.label}</span>
                  {hasMega && (
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-amber-300" : ""
                      }`}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Actions: Delivery & Login */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition hover:border-amber-300/60 hover:bg-white/20"
          >
            <MapPin className="h-3.5 w-3.5 text-amber-300" />
            <span>Delivery</span>
          </button>

          <Link
            href="/login"
            className="flex items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-semibold text-emerald-950 shadow-sm transition hover:bg-amber-300"
          >
            <User className="h-3.5 w-3.5" />
            <span>Login</span>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/25 text-white backdrop-blur-md md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Desktop Mega Menu Panel (Parent -> Child -> SubChild) */}
      {navList.map((item) => {
        if (!item.subMenu?.length || openParent !== item.label) return null;

        const currentSub = item.subMenu[activeSubIndex] ?? item.subMenu[0];

        return (
          <div
            key={`${item.label}-mega`}
            className="mx-auto hidden max-w-5xl px-4 pb-4 sm:px-8 md:block"
          >
            <div className="grid grid-cols-12 overflow-hidden rounded-2xl border border-white/15 bg-[#084723]/95 text-white shadow-2xl backdrop-blur-xl">
              {/* Left Column: Child Categories (subMenu) */}
              <div className="col-span-5 border-r border-white/10 p-3">
                <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300/90">
                  Categories
                </p>
                <ul className="mt-1 space-y-1">
                  {item.subMenu.map((sub, idx) => {
                    const isActive = idx === activeSubIndex;
                    return (
                      <li
                        key={sub.label}
                        onMouseEnter={() => setActiveSubIndex(idx)}
                      >
                        <Link
                          href={sub.link}
                          onClick={() => setOpenParent(null)}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition ${
                            isActive
                              ? "bg-white/15 font-medium text-amber-300"
                              : "text-white/90 hover:bg-white/10 hover:text-amber-300"
                          }`}
                        >
                          <span>{sub.label}</span>
                          {sub.subChild && sub.subChild.length > 0 && (
                            <ChevronRight className="h-4 w-4 opacity-80" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right Column: Grandchild Items (subChild) */}
              <div className="col-span-7 p-4">
                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                  <Link
                    href={currentSub.link}
                    onClick={() => setOpenParent(null)}
                    className="text-sm font-semibold text-amber-300 hover:underline"
                  >
                    {currentSub.label}
                  </Link>
                  <Link
                    href={currentSub.link}
                    onClick={() => setOpenParent(null)}
                    className="text-xs text-white/75 hover:text-amber-300"
                  >
                    View all →
                  </Link>
                </div>

                {currentSub.subChild && currentSub.subChild.length > 0 ? (
                  <ul className="grid grid-cols-2 gap-2">
                    {currentSub.subChild.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.link}
                          onClick={() => setOpenParent(null)}
                          className="block rounded-lg px-3 py-2 text-sm text-white/90 transition hover:bg-white/10 hover:text-amber-300"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="py-4 text-xs text-white/70">
                    Explore all items in {currentSub.label}.
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Mobile Drawer with 3-Level Accordion */}
      {mobileOpen && (
        <div className="mx-4 mb-3 mt-1 rounded-2xl border border-white/15 bg-[#084723]/95 p-4 text-white shadow-2xl backdrop-blur-lg md:hidden">
          <ul className="space-y-2">
            {navList.map((item) => (
              <li key={item.label}>
                {item.subMenu ? (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenParent((prev) =>
                          prev === item.label ? null : item.label,
                        )
                      }
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          openParent === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {openParent === item.label && (
                      <ul className="mt-1 space-y-1.5 pl-3">
                        {item.subMenu.map((sub) => {
                          const hasGrandChildren = Boolean(
                            sub.subChild?.length,
                          );
                          const isSubExpanded = openMobileSub === sub.label;

                          return (
                            <li
                              key={sub.label}
                              className="rounded-lg bg-white/5 p-1.5"
                            >
                              <div className="flex items-center justify-between">
                                <Link
                                  href={sub.link}
                                  onClick={() => setMobileOpen(false)}
                                  className="px-2 py-1 text-xs font-medium text-white/90 hover:text-amber-300"
                                >
                                  {sub.label}
                                </Link>
                                {hasGrandChildren && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setOpenMobileSub((prev) =>
                                        prev === sub.label ? null : sub.label,
                                      )
                                    }
                                    aria-label={`Toggle ${sub.label} items`}
                                    className="rounded p-1 text-white/80 hover:bg-white/10"
                                  >
                                    <ChevronDown
                                      className={`h-3.5 w-3.5 transition-transform ${
                                        isSubExpanded ? "rotate-180" : ""
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {hasGrandChildren && isSubExpanded && (
                                <ul className="mt-1 space-y-1 border-t border-white/10 pt-1.5 pl-3">
                                  {sub.subChild!.map((child) => (
                                    <li key={child.label}>
                                      <Link
                                        href={child.link}
                                        onClick={() => setMobileOpen(false)}
                                        className="block rounded px-2 py-1 text-xs text-white/80 hover:text-amber-300"
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.link}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3">
            <button
              type="button"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 py-2 text-xs font-medium text-white"
            >
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              <span>Delivery</span>
            </button>
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-amber-400 py-2 text-xs font-semibold text-emerald-950"
            >
              <User className="h-3.5 w-3.5" />
              <span>Login</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
