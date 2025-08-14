"use client";
import React, { useState } from "react";
import settingIcon from "../../../../public/icons/config-setting.svg";
import transactionIcon from "../../../../public/icons/config-bank.svg";
import securityIcon from "../../../../public/icons/config-security.svg";
import airtimeIcon from "../../../../public/icons/config-student-card.svg";
import usersIcon from "../../../../public/icons/config-users.svg";
import walletIcon from "../../../../public/icons/config-time-forward.svg";
import currencyIcon from "../../../../public/icons/config-menu-home.svg";
import othersIcon from "../../../../public/icons/config-notes.svg";

const tabs = [
  "Settings",
  "Charges",
  "Referrers",
  "Code",
  "Currency",
  "Content",
  "FAQs",
  "Approvals",
];

const settingsOptions = [
  {
    title: "All settings",
    description: "Explore all configuration settings on the dashboard",
    icon: settingIcon,
  },
  {
    title: "Transaction",
    description:
      "Configure and manage all transaction activities on the platform",
    icon: transactionIcon,
  },
  {
    title: "Login & Password",
    description: "Manage agents login and sign-up password configurations",
    icon: securityIcon,
  },
  {
    title: "Airtime",
    description: "Manage airtime configurations and activities",
    icon: airtimeIcon,
  },
  {
    title: "Commission",
    description: "Configure how the agents and super agents' commission works",
    icon: usersIcon,
  },
  {
    title: "Wallet",
    description: "You get to setup and manage all direct debits here",
    icon: walletIcon,
  },
  {
    title: "Currency",
    description: "Set your default language, currency, and timezone",
    icon: currencyIcon,
  },
  {
    title: "Others",
    description:
      "You can always request for your account statement & report for each account",
    icon: othersIcon,
  },
];

export default function Configurations() {
  const [activeTab, setActiveTab] = useState("Settings");

  return (
    <div className="relative grow h-[750px] w-full">
      {/* Tabs */}
      <div className="flex items-center space-x-6 border-b border-gray-300 pb-0 relative">
        {tabs.map((tab) => (
          <span
            key={tab}
            className={`cursor-pointer text-gray-500 pb-3 inline-flex items-center transition ${
              activeTab === tab
                ? "text-gray-800 font-semibold border-b-2 border-gray-800"
                : "hover:text-gray-700"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </span>
        ))}
      </div>

      <div className=" p-8 ml-[-30px] ">
        {/* Settings Tab */}
        {activeTab === "Settings" && (
          <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {settingsOptions.map((option, index) => (
              <div
                key={index}
                className="bg-white cursor-pointer p-6 rounded-xl shadow hover:shadow-md transition flex flex-col items-start"
              >
                <img
                  src={option.icon.src}
                  alt={option.title}
                  className="w-10 h-10 mb-3"
                />
                <h2 className="text-lg font-medium text-gray-800">
                  {option.title}
                </h2>
                <p className="text-sm text-gray-500 mt-2 w-full">
                  {option.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/*  Other Tabs */}
        {activeTab !== "Settings" && (
          <div className="flex items-center justify-center h-64 text-gray-600 text-lg">
            {activeTab} content goes here...
          </div>
        )}
      </div>
    </div>
  );
}
