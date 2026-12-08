"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  Info,
  MessageSquare,
  ShieldAlert,
  Truck,
} from "lucide-react";
import NavTab, { type NavTabItem } from "../../common/NavTab";
import ProductInformation from "./ProductInformation";
import ProductReviews from "./ProductReviews";
import ShippingAndDelivery from "./ShippingAndDelivery";
import ReturnsAndWarranty from "./ReturnsAndWarranty";

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("info");

  const tabs: NavTabItem[] = [
    {
      id: "info",
      label: "Product Information",
      icon: <Info className="h-4 w-4" />,
      child: (
        <ProductInformation
          data={{
            productName: "Jumli Marsi Organic Red Rice",
            origin: "Jumla Valley, Karnali (2,600m+)",
            servingBasis: "Per 100g dry weight",
            kcal: "352 kcal",
            protein: "8.6 g",
            fiber: "6.4 g",
          }}
        />
      ),
    },
    {
      id: "reviews",
      label: "Product Reviews",
      icon: <MessageSquare className="h-4 w-4" />,
      badge: 0,
      child: <ProductReviews />,
    },
    // {
    //   id: "qa",
    //   label: "Questions & Answers",
    //   icon: <HelpCircle className="h-4 w-4" />,
    //   child: (
    //     <p>Have a question about grain origin, shelf life, or cooking ratio?</p>
    //   ),
    // },
    {
      id: "shipping",
      label: "Shipping & Delivery",
      icon: <Truck className="h-4 w-4" />,
      child: <ShippingAndDelivery />,
    },
    {
      id: "returns",
      label: "Returns & Warranty",
      icon: <ShieldAlert className="h-4 w-4" />,
      child: <ReturnsAndWarranty />,
    },
  ];

  return (
    <div className="bg-[#F5F9F6] text-[#143625]">
      <NavTab tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}
