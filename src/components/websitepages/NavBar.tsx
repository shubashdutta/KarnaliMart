// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import React, { useEffect, useState } from "react";
// import { ChevronDown, ChevronRight, MapPin, Menu, User, X } from "lucide-react";

// import Logo from "@/public/assets/images/WhiteLogo.png";
// import { useGetServiceList } from "@/src/hooks/useCategory";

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
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openParent, setOpenParent] = useState<string | null>(null);
//   const [activeSubIndex, setActiveSubIndex] = useState(0);
//   const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);
//   const { data } = useGetServiceList();
//   console.log("🚀 ~ NavTab ~ data:", data);

//   useEffect(() => {
//     const onScroll = () => {
//       setScrolled(window.scrollY > 12);
//     };

//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <header
//       onMouseLeave={() => setOpenParent(null)}
//       className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
//         scrolled || mobileOpen || openParent
//           ? "border-b border-white/15 bg-[#084723]/95 shadow-lg backdrop-blur-xl"
//           : "bg-gradient-to-b from-black/55 via-black/25 to-transparent"
//       }`}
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
//             className="mx-auto hidden max-w-5xl px-4 pb-4 sm:px-8 md:block"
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
//         <div className="mx-4 mb-3 mt-1 rounded-2xl border border-white/15 bg-[#084723]/95 p-4 text-white shadow-2xl backdrop-blur-lg md:hidden">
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
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import React, { useEffect, useMemo, useState } from "react";
// import { ChevronDown, ChevronRight, MapPin, Menu, User, X } from "lucide-react";

// import Logo from "@/public/assets/images/WhiteLogo.png";
// import { useGetServiceList } from "@/src/hooks/useCategory";

// type SubChildItem = {
//   id: string;
//   slug: string;
//   label: string;
//   link: string;
// };

// type SubMenuItem = {
//   id: string;
//   slug: string;
//   label: string;
//   link: string;
//   subChild?: SubChildItem[];
// };

// type NavItem = {
//   label: string;
//   link: string;
//   subMenu?: SubMenuItem[];
// };

// type ApiCategoryNode = {
//   id: string;
//   name: string;
//   slug: string;
//   status?: string;
//   children?: ApiCategoryNode[];
// };

// const fallbackProductSubMenu: SubMenuItem[] = [
//   {
//     id: "daily-food",
//     slug: "daily-food",
//     label: "Daily Food",
//     link: "/category/daily-food",
//     subChild: [
//       {
//         id: "champa-sattu",
//         slug: "champa-sattu",
//         label: "Champa & Sattu",
//         link: "/category/champa-sattu",
//       },
//       {
//         id: "rice-chiura",
//         slug: "rice-chiura",
//         label: "Himalayan Rice & Chiura",
//         link: "/category/rice-chiura",
//       },
//       {
//         id: "flour",
//         slug: "flour",
//         label: "Organic Flour & Atta",
//         link: "/category/flour",
//       },
//       {
//         id: "snacks",
//         slug: "snacks",
//         label: "Traditional Snacks",
//         link: "/category/snacks",
//       },
//       {
//         id: "breakfast",
//         slug: "breakfast",
//         label: "Breakfast Combos",
//         link: "/category/breakfast",
//       },
//     ],
//   },
//   {
//     id: "grains",
//     slug: "grains",
//     label: "Organic Grains & Pulses",
//     link: "/category/grains",
//     subChild: [
//       {
//         id: "lentils",
//         slug: "lentils",
//         label: "Black & Red Lentils",
//         link: "/category/lentils",
//       },
//       {
//         id: "beans",
//         slug: "beans",
//         label: "Highland Beans (Simi)",
//         link: "/category/beans",
//       },
//       {
//         id: "kodo",
//         slug: "kodo",
//         label: "Kodo (Finger Millet)",
//         link: "/category/kodo",
//       },
//       {
//         id: "fapar",
//         slug: "fapar",
//         label: "Buckwheat (Fapar)",
//         link: "/category/fapar",
//       },
//     ],
//   },
//   {
//     id: "spices",
//     slug: "spices",
//     label: "Himalayan Herbs & Spices",
//     link: "/category/spices",
//     subChild: [
//       {
//         id: "timur",
//         slug: "timur",
//         label: "Timur (Sichuan Pepper)",
//         link: "/category/timur",
//       },
//       {
//         id: "turmeric",
//         slug: "turmeric",
//         label: "Highland Turmeric",
//         link: "/category/turmeric",
//       },
//       {
//         id: "masala",
//         slug: "masala",
//         label: "Organic Masala Blends",
//         link: "/category/masala",
//       },
//     ],
//   },
//   {
//     id: "ghee-honey",
//     slug: "ghee-honey",
//     label: "Pure Ghee & Honey",
//     link: "/category/ghee-honey",
//     subChild: [
//       {
//         id: "ghee",
//         slug: "ghee",
//         label: "A2 Cow & Yak Ghee",
//         link: "/category/ghee",
//       },
//       {
//         id: "honey",
//         slug: "honey",
//         label: "Wild Himalayan Honey",
//         link: "/category/honey",
//       },
//     ],
//   },
// ];

// function mapApiCategoriesToSubMenu(records?: ApiCategoryNode[]): SubMenuItem[] {
//   if (!Array.isArray(records) || records.length === 0) {
//     return [];
//   }

//   const activeRecords = records.filter(
//     (node) => !node.status || node.status === "ACTIVE",
//   );

//   return activeRecords.map((parent) => {
//     const activeChildren = (parent.children ?? []).filter(
//       (child) => !child.status || child.status === "ACTIVE",
//     );

//     const subChild: SubChildItem[] = activeChildren.map((child) => ({
//       id: child.id,
//       slug: child.slug,
//       label: child.name,
//       link: `/category/${encodeURIComponent(child.id)}`,
//     }));

//     return {
//       id: parent.id,
//       slug: parent.slug,
//       label: parent.name,
//       link: `/category/${encodeURIComponent(parent.id)}`,
//       subChild: subChild.length > 0 ? subChild : undefined,
//     };
//   });
// }

// const NavBar = () => {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [openParent, setOpenParent] = useState<string | null>(null);
//   const [activeSubIndex, setActiveSubIndex] = useState(0);
//   const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);

//   const { data } = useGetServiceList();

//   const navList: NavItem[] = useMemo(() => {
//     const apiRecords: ApiCategoryNode[] | undefined = data?.data?.records;
//     const mappedCategories = mapApiCategoriesToSubMenu(apiRecords);

//     return [
//       {
//         label: "Products",
//         link: "/products",
//         subMenu:
//           mappedCategories.length > 0
//             ? mappedCategories
//             : fallbackProductSubMenu,
//       },
//       {
//         label: "About us",
//         link: "/about-us",
//       },
//       {
//         label: "Contact us",
//         link: "/contact-us",
//       },
//     ];
//   }, [data]);

//   useEffect(() => {
//     const onScroll = () => {
//       setScrolled(window.scrollY > 12);
//     };

//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <header
//       onMouseLeave={() => setOpenParent(null)}
//       className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
//         scrolled || mobileOpen || openParent
//           ? "border-b border-white/15 bg-[#084723]/95 shadow-lg backdrop-blur-xl"
//           : "bg-gradient-to-b from-black/55 via-black/25 to-transparent"
//       }`}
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
//             className="mx-auto hidden max-w-5xl px-4 pb-4 sm:px-8 md:block"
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
//                         key={sub.id || sub.label}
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
//                       <li key={child.id || child.label}>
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
//         <div className="mx-4 mb-3 mt-1 rounded-2xl border border-white/15 bg-[#084723]/95 p-4 text-white shadow-2xl backdrop-blur-lg md:hidden">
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
//                               key={sub.id || sub.label}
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
//                                     <li key={child.id || child.label}>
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
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  Menu,
  MoveRight,
  Search,
  User,
  X,
} from "lucide-react";

import Logo from "@/public/assets/images/WhiteLogo.png";
import { useGetServiceList } from "@/src/hooks/useCategory";
import { useGetProductList } from "@/src/hooks/useProductList";

type SubChildItem = {
  id: string;
  slug: string;
  label: string;
  link: string;
};

type SubMenuItem = {
  id: string;
  slug: string;
  label: string;
  link: string;
  subChild?: SubChildItem[];
};

type NavItem = {
  label: string;
  link: string;
  subMenu?: SubMenuItem[];
};

type ApiCategoryNode = {
  id: string;
  name: string;
  slug: string;
  status?: string;
  children?: ApiCategoryNode[];
};

type ApiSearchProductRecord = {
  id: string;
  name: string;
  slug?: string;
  category?: {
    logo?: string | null;
    name?: string;
  } | null;
  brand?: {
    name?: string;
  } | null;
  price?: number | string;
  defaultVariant?: {
    price?: number | string;
  } | null;
};

type ApiProductListResponse = {
  data?: {
    data?: ApiSearchProductRecord[];
  };
};

export interface SearchProductItem {
  id: string | number;
  name: string;
  slug?: string;
  price?: number | string;
  unit?: string;
  image?: string | null;
  categoryName?: string;
  brandName?: string;
}

interface NavBarProps {
  onSearch?: (query: string, categoryId?: string) => void;
  products?: SearchProductItem[];
  onProductSelect?: (product: SearchProductItem) => void;
}

const defaultSearchProducts: SearchProductItem[] = [
  {
    id: "jumli-marsh-rice",
    name: "Jumli Marshi Organic Rice",
    price: "NPR 320",
    unit: "1 kg",
    categoryName: "Himalayan Grains",
  },
  {
    id: "kodo-flour",
    name: "Highland Kodo (Finger Millet) Flour",
    price: "NPR 210",
    unit: "1 kg",
    categoryName: "Organic Flour",
  },
  {
    id: "wild-himalayan-honey",
    name: "Wild Himalayan Raw Honey",
    price: "NPR 850",
    unit: "500 g",
    categoryName: "Pure Honey & Ghee",
  },
  {
    id: "sichuan-timur",
    name: "Karnali Timur (Sichuan Pepper)",
    price: "NPR 280",
    unit: "100 g",
    categoryName: "Herbs & Spices",
  },
  {
    id: "simi-beans",
    name: "Highland Simi Beans",
    price: "NPR 260",
    unit: "1 kg",
    categoryName: "Pulses & Beans",
  },
];

const fallbackProductSubMenu: SubMenuItem[] = [
  {
    id: "daily-food",
    slug: "daily-food",
    label: "Daily Food",
    link: "/category/daily-food",
    subChild: [
      {
        id: "champa-sattu",
        slug: "champa-sattu",
        label: "Champa & Sattu",
        link: "/category/champa-sattu",
      },
      {
        id: "rice-chiura",
        slug: "rice-chiura",
        label: "Himalayan Rice & Chiura",
        link: "/category/rice-chiura",
      },
      {
        id: "flour",
        slug: "flour",
        label: "Organic Flour & Atta",
        link: "/category/flour",
      },
      {
        id: "snacks",
        slug: "snacks",
        label: "Traditional Snacks",
        link: "/category/snacks",
      },
      {
        id: "breakfast",
        slug: "breakfast",
        label: "Breakfast Combos",
        link: "/category/breakfast",
      },
    ],
  },
  {
    id: "grains",
    slug: "grains",
    label: "Organic Grains & Pulses",
    link: "/category/grains",
    subChild: [
      {
        id: "lentils",
        slug: "lentils",
        label: "Black & Red Lentils",
        link: "/category/lentils",
      },
      {
        id: "beans",
        slug: "beans",
        label: "Highland Beans (Simi)",
        link: "/category/beans",
      },
      {
        id: "kodo",
        slug: "kodo",
        label: "Kodo (Finger Millet)",
        link: "/category/kodo",
      },
      {
        id: "fapar",
        slug: "fapar",
        label: "Buckwheat (Fapar)",
        link: "/category/fapar",
      },
    ],
  },
  {
    id: "spices",
    slug: "spices",
    label: "Himalayan Herbs & Spices",
    link: "/category/spices",
    subChild: [
      {
        id: "timur",
        slug: "timur",
        label: "Timur (Sichuan Pepper)",
        link: "/category/timur",
      },
      {
        id: "turmeric",
        slug: "turmeric",
        label: "Highland Turmeric",
        link: "/category/turmeric",
      },
      {
        id: "masala",
        slug: "masala",
        label: "Organic Masala Blends",
        link: "/category/masala",
      },
    ],
  },
  {
    id: "ghee-honey",
    slug: "ghee-honey",
    label: "Pure Ghee & Honey",
    link: "/category/ghee-honey",
    subChild: [
      {
        id: "ghee",
        slug: "ghee",
        label: "A2 Cow & Yak Ghee",
        link: "/category/ghee",
      },
      {
        id: "honey",
        slug: "honey",
        label: "Wild Himalayan Honey",
        link: "/category/honey",
      },
    ],
  },
];

function mapApiCategoriesToSubMenu(records?: ApiCategoryNode[]): SubMenuItem[] {
  if (!Array.isArray(records) || records.length === 0) {
    return [];
  }

  const activeRecords = records.filter(
    (node) => !node.status || node.status === "ACTIVE",
  );

  return activeRecords.map((parent) => {
    const activeChildren = (parent.children ?? []).filter(
      (child) => !child.status || child.status === "ACTIVE",
    );

    const subChild: SubChildItem[] = activeChildren.map((child) => ({
      id: child.id,
      slug: child.slug,
      label: child.name,
      link: `/category/${encodeURIComponent(child.id)}`,
    }));

    return {
      id: parent.id,
      slug: parent.slug,
      label: parent.name,
      link: `/category/${encodeURIComponent(parent.id)}`,
      subChild: subChild.length > 0 ? subChild : undefined,
    };
  });
}

const NavBar = ({
  onSearch,
  products: providedProducts,
  onProductSelect,
}: NavBarProps) => {
  const router = useRouter();
  const desktopSearchBoxRef = useRef<HTMLDivElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openParent, setOpenParent] = useState<string | null>(null);
  const [activeSubIndex, setActiveSubIndex] = useState(0);
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);

  const { data } = useGetServiceList();

  const navList: NavItem[] = useMemo(() => {
    const apiRecords: ApiCategoryNode[] | undefined = data?.data?.records;
    const mappedCategories = mapApiCategoriesToSubMenu(apiRecords);

    return [
      {
        label: "Products",
        link: "/products",
        subMenu:
          mappedCategories.length > 0
            ? mappedCategories
            : fallbackProductSubMenu,
      },
    ];
  }, [data]);

  const { data: productListData } = useGetProductList();

  const searchProducts = useMemo<SearchProductItem[]>(() => {
    if (providedProducts) return providedProducts;

    const response = productListData as ApiProductListResponse | undefined;
    const apiProducts = response?.data?.data;
    if (!Array.isArray(apiProducts)) return defaultSearchProducts;

    return apiProducts.map((product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      image: product.category?.logo ?? null,
      categoryName: product.category?.name,
      brandName: product.brand?.name,
      price: product.defaultVariant?.price ?? product.price,
    }));
  }, [productListData, providedProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return searchProducts.slice(0, 5);
    return searchProducts
      .filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.categoryName?.toLowerCase().includes(q) ||
          item.brandName?.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [searchProducts, searchQuery]);

  const openAllCategoriesMenu = () => {
    setOpenParent(navList[0]?.label ?? null);
    setActiveSubIndex(0);
    setSearchDropdownOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        desktopSearchBoxRef.current &&
        !desktopSearchBoxRef.current.contains(event.target as Node)
      ) {
        setSearchDropdownOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setOpenParent(null);
    setMobileOpen(false);
    setSearchDropdownOpen(false);

    if (onSearch) {
      onSearch(trimmed);
      return;
    }

    const searchParams = new URLSearchParams();
    if (trimmed) searchParams.set("search", trimmed);
    const query = searchParams.toString();
    router.push(query ? `/products?${query}` : "/products");
  };

  const handleProductClick = (product: SearchProductItem) => {
    setSearchQuery(product.name);
    setSearchDropdownOpen(false);
    setMobileOpen(false);

    if (onProductSelect) {
      onProductSelect(product);
      return;
    }

    const targetId = product.slug || String(product.id);
    router.push(`/products/${encodeURIComponent(targetId)}`);
  };

  return (
    <header
      onMouseLeave={() => setOpenParent(null)}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled || mobileOpen || openParent || searchDropdownOpen
          ? "border-b border-white/15 bg-[#084723]/95 shadow-lg backdrop-blur-xl"
          : "bg-gradient-to-b from-black/55 via-black/25 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
        {/* Left: Brand Logo + Products Trigger */}
        <div className="flex shrink-0 items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src={Logo}
              alt="Karnali Mart Logo"
              priority
              className="h-auto w-28 sm:w-32"
            />
          </Link>

          {/* <ul className="hidden items-center md:flex">
            {navList.map((item) => {
              const hasMega = Boolean(item.subMenu?.length);
              const isOpen = openParent === item.label;

              return (
                <li
                  key={item.label}
                  onMouseEnter={() => {
                    if (hasMega) {
                      setOpenParent(item.label);
                      setSearchDropdownOpen(false);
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
                        setSearchDropdownOpen(false);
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
          </ul> */}
        </div>

        {/* Center: Search Bar with Live Product Dropdown */}
        <div
          ref={desktopSearchBoxRef}
          className="relative hidden flex-1 justify-center px-4 md:flex"
        >
          {/* <form
            onSubmit={handleSearchSubmit}
            onFocus={() => {
              setOpenParent(null);
              setSearchDropdownOpen(true);
            }}
            className="flex h-10 w-full max-w-lg items-center rounded-full border border-white/25 bg-white/10 px-4 text-white shadow-inner backdrop-blur-md transition focus-within:border-amber-300/80 focus-within:bg-white/15"
          >
            <Search className="mr-2.5 h-4 w-4 shrink-0 text-amber-300" />
            <button
              type="button"
              onClick={openAllCategoriesMenu}
              aria-label="Open product categories"
              aria-expanded={openParent === navList[0]?.label}
              className="mr-3 flex max-w-32 shrink-0 items-center border-r border-white/20 pr-2 text-xs text-white transition hover:text-amber-300"
            >
              <span className="truncate">All categories</span>
              <ChevronDown
                className={`ml-1 h-3.5 w-3.5 shrink-0 transition-transform ${
                  openParent === navList[0]?.label ? "rotate-180" : ""
                }`}
              />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchDropdownOpen(true);
              }}
              placeholder="Search By Barnd Categories Fiber Nutrition"
              aria-label="Search organic products"
              className="w-full bg-transparent text-xs text-white placeholder-white/70 outline-none sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchDropdownOpen(true);
                }}
                aria-label="Clear search"
                className="ml-2 rounded-full p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </form> */}

          <form
            onSubmit={handleSearchSubmit}
            onFocus={() => {
              setOpenParent(null);
              setSearchDropdownOpen(true);
            }}
            className="flex h-10 w-full max-w-lg items-center rounded-full border border-white/25 bg-white/10 pl-4 pr-2 text-white shadow-inner backdrop-blur-md transition focus-within:border-amber-300/80 focus-within:bg-white/15"
          >
            <button
              type="button"
              onClick={openAllCategoriesMenu}
              aria-label="Open product categories"
              aria-expanded={openParent === navList[0]?.label}
              className="mr-3 flex max-w-32 shrink-0 items-center border-r border-white/20 pr-2 text-xs text-white transition hover:text-amber-300"
            >
              <span className="truncate">All categories</span>
              <ChevronDown
                className={`ml-1 h-3.5 w-3.5 shrink-0 transition-transform ${
                  openParent === navList[0]?.label ? "rotate-180" : ""
                }`}
              />
            </button>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchDropdownOpen(true);
              }}
              placeholder="Search By Barnd Categories Fiber Nutrition"
              aria-label="Search organic products"
              className="w-full bg-transparent text-xs text-white placeholder-white/70 outline-none sm:text-sm"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchDropdownOpen(true);
                }}
                aria-label="Clear search"
                className="ml-1.5 rounded-full p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="submit"
              aria-label="Submit search"
              className="ml-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-amber-300 transition hover:bg-white/15 hover:text-amber-200"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {searchDropdownOpen && (
            <div className="absolute top-12 z-50 w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#084723]/98 text-white shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-amber-300/90">
                <span>
                  {searchQuery.trim()
                    ? `Matching Products for "${searchQuery.trim()}"`
                    : "Popular Products"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchDropdownOpen(false);
                    router.push(
                      searchQuery.trim()
                        ? `/products?search=${encodeURIComponent(searchQuery.trim())}`
                        : "/products",
                    );
                  }}
                  className="text-[11px] font-medium normal-case text-white/80 hover:text-amber-300"
                >
                  See all →
                </button>
              </div>

              {filteredProducts.length > 0 ? (
                <ul className="max-h-72 divide-y divide-white/10 overflow-y-auto">
                  {filteredProducts.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => handleProductClick(product)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition hover:bg-white/10"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-9 w-9 shrink-0 rounded-lg border border-white/15 object-cover"
                            />
                          ) : (
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-xs font-semibold text-amber-300">
                              {product.name.charAt(0).toUpperCase()}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-white">
                              {product.name}
                            </p>
                            <p className="truncate text-[11px] text-white/65">
                              {product.categoryName || "Karnali Organic"}
                              {product.unit ? ` • ${product.unit}` : ""}
                            </p>
                          </div>
                        </div>

                        {product.price !== undefined && (
                          <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-amber-300">
                            {product.price}
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-6 text-center text-xs text-white/75">
                  No products found for &ldquo;{searchQuery.trim()}&rdquo;.
                  Press Enter to search all products.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Delivery, Login & Login CNI */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <button
            type="button"
            className="flex h-9 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 text-xs font-medium text-white backdrop-blur-md transition hover:border-amber-300/60 hover:bg-white/20"
          >
            <MapPin className="h-3.5 w-3.5 text-amber-300" />
            <span>Delivery</span>
          </button>

          <Link
            href="/login"
            className="flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 text-xs font-medium text-white backdrop-blur-md transition hover:border-amber-300/60 hover:bg-white/20"
          >
            <User className="h-3.5 w-3.5 text-amber-300" />
            <span>Login</span>
          </Link>

          <Link
            href="https://carenationipl.com/"
            target="_blank"
            className="flex h-9 items-center gap-1.5 rounded-full bg-amber-300 px-4 text-xs font-semibold text-emerald-950 shadow-sm transition hover:bg-amber-200"
          >
            <MoveRight className="h-3.5 w-3.5" />
            <span>Login CNI</span>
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
                        key={sub.id || sub.label}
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
                      <li key={child.id || child.label}>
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

      {/* Mobile Drawer with Search Bar, Product List & 3-Level Accordion */}
      {mobileOpen && (
        <div className="mx-4 mb-3 mt-1 rounded-2xl border border-white/15 bg-[#084723]/95 p-4 text-white shadow-2xl backdrop-blur-lg md:hidden">
          <form
            onSubmit={handleSearchSubmit}
            className="mb-2 flex items-center rounded-xl border border-white/20 bg-white/10 px-3 py-2"
          >
            <Search className="mr-2 h-4 w-4 shrink-0 text-amber-300" />
            <button
              type="button"
              onClick={openAllCategoriesMenu}
              aria-label="Open product categories"
              aria-expanded={openParent === navList[0]?.label}
              className="mr-2 flex max-w-32 shrink-0 items-center border-r border-white/20 pr-2 text-xs text-white"
            >
              <span className="truncate">All categories</span>
              <ChevronDown
                className={`ml-1 h-3.5 w-3.5 shrink-0 transition-transform ${
                  openParent === navList[0]?.label ? "rotate-180" : ""
                }`}
              />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Brand Na"
              aria-label="Search organic products"
              className="w-full bg-transparent text-xs text-white placeholder-white/65 outline-none"
            />
          </form>

          {searchQuery.trim() && (
            <div className="mb-3 rounded-xl border border-white/10 bg-black/20 p-2">
              {filteredProducts.length > 0 ? (
                <ul className="space-y-1">
                  {filteredProducts.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => handleProductClick(product)}
                        className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs hover:bg-white/10"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.categoryName || ""}
                              className="h-8 w-8 shrink-0 rounded-lg border border-white/15 object-cover"
                            />
                          ) : (
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-xs font-semibold text-amber-300">
                              {product.name.charAt(0).toUpperCase()}
                            </span>
                          )}
                          <span className="truncate font-medium text-white">
                            {product.name}
                          </span>
                        </span>
                        {product.price !== undefined && (
                          <span className="ml-2 shrink-0 text-amber-300">
                            {product.price}
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-2 py-1 text-xs text-white/70">
                  No matching products found.
                </p>
              )}
            </div>
          )}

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
                              key={sub.id || sub.label}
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
                                    <li key={child.id || child.label}>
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
            <Link
              href="https://carenationipl.com/"
              target="_blank"
              onClick={() => setMobileOpen(false)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-amber-300 py-2 text-xs font-semibold text-emerald-950"
            >
              <MoveRight className="h-3.5 w-3.5" />
              <span>Login CNI</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default NavBar;
