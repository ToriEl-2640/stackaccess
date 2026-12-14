import React, { useState } from "react";
import {
  AlertCircle,
  Users,
  ShoppingBag,
  Wallet,
  Heart,
  Award,
  CheckCircle,
  Clock,
  Package,
} from "lucide-react";

const StacksAccessPlatform = () => {
  const [activeTab, setActiveTab] = useState("marketplace");
  const [walletConnected, setWalletConnected] = useState(false);
  const [hasCredential, setHasCredential] = useState(false);

  const MarketplaceItem = ({
    title,
    price,
    category,
    seller,
    rating,
  }: {
    title: string;
    price: number | string;
    category: string;
    seller: string;
    rating: number | string;
  }) => (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
          {category}
        </span>
      </div>
      <p className="text-2xl font-bold text-purple-600 mb-2">{price} STX</p>
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>Seller: {seller}</span>
        <div className="flex items-center">
          <Award className="w-4 h-4 text-yellow-500 mr-1" />
          <span>{rating}/5</span>
        </div>
      </div>
      <button className="w-full mt-3 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors">
        View Details
      </button>
    </div>
  );

  const BountyCard = ({
    title,
    reward,
    status,
    description,
  }: {
    title: string;
    reward: number | string;
    status: string;
    description: string;
  }) => (
    <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <span
          className={`text-xs px-2 py-1 rounded ${
            status === "open"
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {status}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-green-600">{reward} STX</span>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">
          Claim Bounty
        </button>
      </div>
    </div>
  );

  const EmergencyFund = () => (
    <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <Heart className="w-8 h-8 text-red-500 mr-3" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Emergency Access Fund
          </h2>
          <p className="text-sm text-gray-600">
            Community-powered emergency assistance
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Total Pool</p>
          <p className="text-2xl font-bold text-purple-600">12,450 STX</p>
        </div>
        <div className="bg-white rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">People Helped</p>
          <p className="text-2xl font-bold text-green-600">127</p>
        </div>
      </div>

      <div className="space-y-3">
        <button className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors font-semibold">
          Request Emergency Funds
        </button>
        <button className="w-full bg-white text-purple-600 border-2 border-purple-600 py-3 rounded-lg hover:bg-purple-50 transition-colors font-semibold">
          Contribute to Fund
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-600 rounded-lg p-2">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  StacksAccess
                </h1>
                <p className="text-sm text-gray-600">
                  Bitcoin-Powered Accessibility
                </p>
              </div>
            </div>

            <button
              onClick={() => setWalletConnected(!walletConnected)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                walletConnected
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "bg-purple-600 text-white hover:bg-purple-700"
              }`}
            >
              <Wallet className="w-5 h-5" />
              <span>{walletConnected ? "Connected" : "Connect Wallet"}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {walletConnected && !hasCredential && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-yellow-600 mr-3" />
                <div>
                  <p className="font-semibold text-yellow-800">
                    Verify Your Credential
                  </p>
                  <p className="text-sm text-yellow-700">
                    Get verified to access full platform benefits
                  </p>
                </div>
              </div>
              <button
                onClick={() => setHasCredential(true)}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
              >
                Get Verified
              </button>
            </div>
          </div>
        )}

        {walletConnected && hasCredential && (
          <div className="bg-green-50 border-l-4 border-green-400 p-4 mb-6 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
              <div>
                <p className="font-semibold text-green-800">
                  Verified Credential Active
                </p>
                <p className="text-sm text-green-700">
                  You have full access to all platform features
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex space-x-2 mb-6 bg-white rounded-lg p-2 shadow-md">
          <button
            onClick={() => setActiveTab("marketplace")}
            className={`flex items-center space-x-2 px-4 py-3 rounded-lg flex-1 transition-colors ${
              activeTab === "marketplace"
                ? "bg-purple-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="font-semibold">Marketplace</span>
          </button>
          <button
            onClick={() => setActiveTab("bounties")}
            className={`flex items-center space-x-2 px-4 py-3 rounded-lg flex-1 transition-colors ${
              activeTab === "bounties"
                ? "bg-purple-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Award className="w-5 h-5" />
            <span className="font-semibold">Bounties</span>
          </button>
          <button
            onClick={() => setActiveTab("emergency")}
            className={`flex items-center space-x-2 px-4 py-3 rounded-lg flex-1 transition-colors ${
              activeTab === "emergency"
                ? "bg-purple-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Heart className="w-5 h-5" />
            <span className="font-semibold">Emergency</span>
          </button>
        </div>

        {activeTab === "marketplace" && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Assistive Tech Marketplace
              </h2>
              <p className="text-gray-600">
                Buy, sell, or rent assistive devices with secure escrow
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <MarketplaceItem
                title="Electric Wheelchair (Like New)"
                price="450"
                category="Mobility"
                seller="@john_d"
                rating="4.9"
              />
              <MarketplaceItem
                title="Hearing Aid - Premium Model"
                price="280"
                category="Hearing"
                seller="@sarah_m"
                rating="5.0"
              />
              <MarketplaceItem
                title="Screen Reader Software License"
                price="85"
                category="Vision"
                seller="@tech_access"
                rating="4.8"
              />
              <MarketplaceItem
                title="Adjustable Standing Desk"
                price="320"
                category="Workspace"
                seller="@ergo_shop"
                rating="4.7"
              />
              <MarketplaceItem
                title="Communication Device AAC"
                price="550"
                category="Communication"
                seller="@speech_tech"
                rating="5.0"
              />
              <MarketplaceItem
                title="Braille Display (40 cell)"
                price="420"
                category="Vision"
                seller="@access_tools"
                rating="4.9"
              />
            </div>
          </div>
        )}

        {activeTab === "bounties" && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Accessibility Service Bounties
              </h2>
              <p className="text-gray-600">
                Complete tasks and earn Bitcoin for improving accessibility
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BountyCard
                title="Add Audio Descriptions to Website"
                reward="150"
                status="open"
                description="Create audio descriptions for a 10-page educational website"
              />
              <BountyCard
                title="Create Sign Language Tutorial Videos"
                reward="200"
                status="open"
                description="Record 5 ASL tutorial videos for common accessibility topics"
              />
              <BountyCard
                title="Build Wheelchair Ramp (Local)"
                reward="500"
                status="open"
                description="Construct accessible ramp at community center in Brooklyn, NY"
              />
              <BountyCard
                title="Test App for Screen Reader Compatibility"
                reward="100"
                status="open"
                description="Comprehensive testing of mobile app with JAWS and NVDA"
              />
            </div>
          </div>
        )}

        {activeTab === "emergency" && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Emergency Access Fund
              </h2>
              <p className="text-gray-600">
                Community support for urgent needs
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <EmergencyFund />
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Recent Distributions
                </h3>
                <div className="space-y-3">
                  {[
                    {
                      amount: "150 STX",
                      reason: "Medical emergency",
                      time: "2 hours ago",
                    },
                    {
                      amount: "200 STX",
                      reason: "Equipment repair",
                      time: "5 hours ago",
                    },
                    {
                      amount: "100 STX",
                      reason: "Transportation",
                      time: "1 day ago",
                    },
                    {
                      amount: "175 STX",
                      reason: "Housing assistance",
                      time: "2 days ago",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between border-b border-gray-100 pb-3"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.amount}
                        </p>
                        <p className="text-sm text-gray-600">{item.reason}</p>
                      </div>
                      <span className="text-xs text-gray-500">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="bg-white mt-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">
            <p className="font-semibold text-gray-800 mb-2">
              StacksAccess - Built on Bitcoin
            </p>
            <p className="text-sm">
              Empowering the disabled community through blockchain technology
            </p>
            <p className="text-xs mt-4 text-gray-500">
              Stacks Vibe Coding Hackathon 2025
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StacksAccessPlatform;
