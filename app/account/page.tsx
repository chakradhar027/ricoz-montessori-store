"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import {
  User,
  Package,
  Heart,
  MapPin,
  Lock,
  ArrowRight,
  Sparkles,
  Truck,
  CheckCircle2,
  Download,
  Plus,
  Trash2,
  ShieldCheck,
  Smartphone,
  Eye,
  EyeOff,
  Check,
} from "lucide-react";

type AccountTab = "orders" | "profile" | "addresses" | "security";

interface AddressItem {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  isDefault: boolean;
}

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<AccountTab>("orders");

  // Profile State
  const [profile, setProfile] = useState({
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 98765 43210",
    childName: "Reyansh",
    childAgeGroup: "1-2y",
  });
  const [profileSavedToast, setProfileSavedToast] = useState(false);

  // Address State
  const [addresses, setAddresses] = useState<AddressItem[]>([
    {
      id: "addr-1",
      name: "Priya Sharma (Home)",
      street: "Flat 402, Green Acre Apartments, 12th Main Road, Indiranagar",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560038",
      phone: "+91 98765 43210",
      isDefault: true,
    },
    {
      id: "addr-2",
      name: "Reyansh Grandparents",
      street: "Plot 18, Road No. 3, Jubilee Hills",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500033",
      phone: "+91 91234 56789",
      isDefault: false,
    },
  ]);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  // Security State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [securityMessage, setSecurityMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  // Invoice Toast
  const [invoiceToast, setInvoiceToast] = useState<string | null>(null);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSavedToast(true);
    setTimeout(() => setProfileSavedToast(false), 3000);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.name || !newAddress.street || !newAddress.pincode) return;
    const item: AddressItem = {
      id: `addr-${Date.now()}`,
      name: newAddress.name,
      street: newAddress.street,
      city: newAddress.city || "Bangalore",
      state: newAddress.state || "Karnataka",
      pincode: newAddress.pincode,
      phone: newAddress.phone || profile.phone,
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, item]);
    setNewAddress({ name: "", street: "", city: "", state: "", pincode: "", phone: "" });
    setIsAddingAddress(false);
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setSecurityMessage({ type: "error", text: "Please enter your current password." });
      return;
    }
    if (newPassword.length < 8) {
      setSecurityMessage({ type: "error", text: "New password must be at least 8 characters long." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setSecurityMessage({ type: "error", text: "New passwords do not match." });
      return;
    }
    setSecurityMessage({ type: "success", text: "Password changed successfully!" });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => setSecurityMessage(null), 4000);
  };

  const handleDownloadInvoice = (orderNumber: string) => {
    setInvoiceToast(`Preparing tax invoice for ${orderNumber}...`);
    setTimeout(() => {
      setInvoiceToast(`Tax invoice for ${orderNumber} downloaded (Sample PDF simulation).`);
      setTimeout(() => setInvoiceToast(null), 3000);
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Toast Notification */}
      {(invoiceToast || profileSavedToast) && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#292D29] text-white px-5 py-3 rounded-2xl shadow-xl border border-cream-300 flex items-center gap-2.5 text-xs animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0" />
          <span>{invoiceToast || "Personal profile details updated successfully!"}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <nav aria-label="Breadcrumb" className="text-xs text-charcoal-900/50 mb-1">
          <Link href="/" className="hover:text-charcoal-900 transition-colors">Home</Link>
          <span className="mx-1.5">/</span>
          <strong className="text-charcoal-900">Account</strong>
        </nav>
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-cream-300 pb-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal-900">
              Customer Account
            </h1>
            <p className="text-xs text-charcoal-900/60 mt-1">
              Welcome back, {profile.name} • Member since 2026
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs bg-sage-100 text-sage-800 font-bold px-3 py-1 rounded-full w-fit">
            <Sparkles className="w-3.5 h-3.5 text-sage-600" />
            <span>Active Montessori Club Member</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Sidebar Navigation */}
        <div className="bg-white p-4 rounded-2xl border border-cream-300 shadow-subtle space-y-1.5 text-sm font-medium">
          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
              activeTab === "orders"
                ? "bg-sage-50 text-sage-700 font-semibold"
                : "text-charcoal-900/70 hover:bg-cream-100"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Package className="w-4 h-4 text-sage-600" />
              <span>Order History</span>
            </div>
            <span className="text-[11px] bg-cream-200 px-2 py-0.5 rounded-full font-bold text-charcoal-900">2</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
              activeTab === "profile"
                ? "bg-sage-50 text-sage-700 font-semibold"
                : "text-charcoal-900/70 hover:bg-cream-100"
            }`}
          >
            <User className="w-4 h-4 text-sage-600" />
            <span>Personal Profile</span>
          </button>

          <Link
            href="/wishlist"
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-charcoal-900/70 hover:bg-cream-100 flex items-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
          >
            <Heart className="w-4 h-4 text-sage-600" />
            <span>Saved Wishlist</span>
          </Link>

          <button
            onClick={() => setActiveTab("addresses")}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
              activeTab === "addresses"
                ? "bg-sage-50 text-sage-700 font-semibold"
                : "text-charcoal-900/70 hover:bg-cream-100"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-sage-600" />
              <span>Saved Addresses</span>
            </div>
            <span className="text-[11px] bg-cream-200 px-2 py-0.5 rounded-full font-bold text-charcoal-900">
              {addresses.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("security")}
            className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${
              activeTab === "security"
                ? "bg-sage-50 text-sage-700 font-semibold"
                : "text-charcoal-900/70 hover:bg-cream-100"
            }`}
          >
            <Lock className="w-4 h-4 text-sage-600" />
            <span>Password &amp; Security</span>
          </button>
        </div>

        {/* Content Pane (3 Cols) */}
        <div className="lg:col-span-3">
          {/* 1. ORDERS TAB */}
          {activeTab === "orders" && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-300 shadow-subtle space-y-6">
              <div className="flex justify-between items-center pb-2 border-b border-cream-300">
                <h2 className="font-serif text-xl font-bold text-charcoal-900">
                  Recent Purchases &amp; Shipments
                </h2>
                <span className="text-xs text-charcoal-900/60">Showing all 2 orders</span>
              </div>

              {/* Order 1 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-cream-50 border border-cream-300 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs border-b border-cream-300 pb-3">
                  <div>
                    <span className="text-charcoal-900/60 block">Order Number</span>
                    <strong className="text-sm font-bold text-charcoal-900">#SPROUT-84920</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-900/60 block">Order Date</span>
                    <span className="font-semibold text-charcoal-900">14 October 2026</span>
                  </div>
                  <div>
                    <span className="text-charcoal-900/60 block">Total Amount</span>
                    <span className="font-bold text-charcoal-900">₹2,398</span>
                  </div>
                  <div>
                    <span className="text-charcoal-900/60 block">Status</span>
                    <span className="inline-flex items-center gap-1 bg-sage-100 text-sage-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      <Truck className="w-3 h-3 text-sage-600" />
                      <span>In Transit (Blue Dart)</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-white border border-cream-300 overflow-hidden shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=400&q=80"
                      alt="Solid Neem Geometric Shape Sorter"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-xs">
                    <strong className="font-semibold text-charcoal-900 block text-sm">
                      Solid Neem Geometric Shape Sorter
                    </strong>
                    <span className="text-charcoal-900/60">Quantity: 1 • Age Bracket: 1-2y • Beech &amp; Neem Wood</span>
                    <span className="text-sage-700 font-medium block mt-0.5">Tracking ID: #BD-88392019 • Estimated Delivery: Tomorrow</span>
                  </div>
                  <span className="text-sm font-bold text-charcoal-900">₹1,499</span>
                </div>

                <div className="pt-2 border-t border-cream-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-charcoal-900/60">Delivering to: Indiranagar, Bangalore</span>
                  <button
                    onClick={() => handleDownloadInvoice("#SPROUT-84920")}
                    className="inline-flex items-center gap-1.5 text-sage-700 hover:text-sage-800 font-semibold bg-white border border-cream-300 px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Invoice (PDF)</span>
                  </button>
                </div>
              </div>

              {/* Order 2 */}
              <div className="p-5 sm:p-6 rounded-2xl bg-cream-50 border border-cream-300 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs border-b border-cream-300 pb-3">
                  <div>
                    <span className="text-charcoal-900/60 block">Order Number</span>
                    <strong className="text-sm font-bold text-charcoal-900">#SPROUT-71042</strong>
                  </div>
                  <div>
                    <span className="text-charcoal-900/60 block">Order Date</span>
                    <span className="font-semibold text-charcoal-900">02 September 2026</span>
                  </div>
                  <div>
                    <span className="text-charcoal-900/60 block">Total Amount</span>
                    <span className="font-bold text-charcoal-900">₹899</span>
                  </div>
                  <div>
                    <span className="text-charcoal-900/60 block">Status</span>
                    <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Delivered</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-white border border-cream-300 overflow-hidden shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=400&q=80"
                      alt="Sensory Teething Rattle Trio"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 text-xs">
                    <strong className="font-semibold text-charcoal-900 block text-sm">
                      Sensory Teething Rattle Trio
                    </strong>
                    <span className="text-charcoal-900/60">Quantity: 1 • Age Bracket: 0-6m • Organic Beeswax finish</span>
                  </div>
                  <span className="text-sm font-bold text-charcoal-900">₹899</span>
                </div>

                <div className="pt-2 border-t border-cream-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-charcoal-900/60">Delivered on: 05 September 2026</span>
                  <button
                    onClick={() => handleDownloadInvoice("#SPROUT-71042")}
                    className="inline-flex items-center gap-1.5 text-sage-700 hover:text-sage-800 font-semibold bg-white border border-cream-300 px-3 py-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Invoice (PDF)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. PROFILE TAB */}
          {activeTab === "profile" && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-300 shadow-subtle space-y-6">
              <div className="border-b border-cream-300 pb-3">
                <h2 className="font-serif text-xl font-bold text-charcoal-900">
                  Personal Information &amp; Family Profile
                </h2>
                <p className="text-xs text-charcoal-900/60 mt-1">
                  Manage your personal contact details and child developmental stages for tailored toy recommendations.
                </p>
              </div>

              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                      Parent / Guardian Name
                    </label>
                    <input
                      type="text"
                      required
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500 focus-visible:ring-2 focus-visible:ring-sage-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500 focus-visible:ring-2 focus-visible:ring-sage-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                      Primary Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500 focus-visible:ring-2 focus-visible:ring-sage-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                      Child&apos;s Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={profile.childName}
                      onChange={(e) => setProfile({ ...profile, childName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500 focus-visible:ring-2 focus-visible:ring-sage-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                    Current Developmental Phase
                  </label>
                  <select
                    value={profile.childAgeGroup}
                    onChange={(e) => setProfile({ ...profile, childAgeGroup: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500 focus-visible:ring-2 focus-visible:ring-sage-500"
                  >
                    <option value="0-6m">0 - 6 Months (Sensory Exploration &amp; Teething)</option>
                    <option value="6-12m">6 - 12 Months (Pincer Grasp &amp; Object Permanence)</option>
                    <option value="1-2y">1 - 2 Years (Fine Motor Precision &amp; Early Sorting)</option>
                    <option value="2-3y">2 - 3 Years (Creative Spatial &amp; Problem Solving)</option>
                    <option value="3-4y">3 - 4 Years (Imaginative Architecture &amp; Unit Blocks)</option>
                    <option value="4-plus">4+ Years (Advanced Stem, Counting &amp; Coordination)</option>
                  </select>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="bg-sage-500 hover:bg-sage-600 text-white font-medium px-6 py-2.5 rounded-full text-xs transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                  >
                    Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 3. ADDRESSES TAB */}
          {activeTab === "addresses" && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-300 shadow-subtle space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-cream-300">
                <div>
                  <h2 className="font-serif text-xl font-bold text-charcoal-900">
                    Saved Delivery Addresses
                  </h2>
                  <p className="text-xs text-charcoal-900/60 mt-0.5">
                    Manage shipping destinations for direct orders and Montessori gift shipments.
                  </p>
                </div>
                {!isAddingAddress && (
                  <button
                    onClick={() => setIsAddingAddress(true)}
                    className="inline-flex items-center gap-1.5 bg-sage-500 hover:bg-sage-600 text-white font-medium px-4 py-2 rounded-full text-xs transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Address</span>
                  </button>
                )}
              </div>

              {/* Add New Address Form Modal/Panel */}
              {isAddingAddress && (
                <form
                  onSubmit={handleAddAddress}
                  className="p-5 rounded-2xl bg-cream-50 border border-sage-200 space-y-3"
                >
                  <h3 className="font-serif text-sm font-bold text-charcoal-900">
                    Add New Shipping Destination
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="font-semibold text-charcoal-900/70 block mb-1">
                        Full Name / Label
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Office / Grandparents"
                        value={newAddress.name}
                        onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-cream-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-charcoal-900/70 block mb-1">
                        Contact Phone
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-cream-300 bg-white"
                      />
                    </div>
                  </div>

                  <div className="text-xs">
                    <label className="font-semibold text-charcoal-900/70 block mb-1">
                      Street Address &amp; Apartment
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Door number, Apartment name, Street name"
                      value={newAddress.street}
                      onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-cream-300 bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="font-semibold text-charcoal-900/70 block mb-1">Pincode</label>
                      <input
                        type="text"
                        required
                        placeholder="560038"
                        value={newAddress.pincode}
                        onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-cream-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-charcoal-900/70 block mb-1">City</label>
                      <input
                        type="text"
                        placeholder="Bangalore"
                        value={newAddress.city}
                        onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-cream-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-charcoal-900/70 block mb-1">State</label>
                      <input
                        type="text"
                        placeholder="Karnataka"
                        value={newAddress.state}
                        onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-cream-300 bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="bg-sage-500 hover:bg-sage-600 text-white font-medium px-4 py-2 rounded-xl text-xs"
                    >
                      Save Destination
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsAddingAddress(false)}
                      className="bg-white border border-cream-300 text-charcoal-900 px-4 py-2 rounded-xl text-xs hover:bg-cream-100"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Address Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`p-5 rounded-2xl border transition-all text-xs space-y-3 ${
                      addr.isDefault
                        ? "bg-sage-50/50 border-sage-300 shadow-sm"
                        : "bg-cream-50/50 border-cream-300"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <strong className="text-sm font-bold text-charcoal-900 block">
                          {addr.name}
                        </strong>
                        {addr.isDefault && (
                          <span className="inline-block bg-sage-200 text-sage-900 text-[10px] font-bold px-2 py-0.5 rounded-full mt-1">
                            Default Address
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => deleteAddress(addr.id)}
                        className="text-charcoal-900/40 hover:text-terracotta-500 p-1 transition-colors"
                        aria-label="Delete address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-charcoal-900/80 leading-relaxed">
                      {addr.street},<br />
                      {addr.city}, {addr.state} - {addr.pincode}
                    </p>

                    <div className="pt-2 border-t border-cream-200 flex justify-between items-center text-[11px]">
                      <span className="text-charcoal-900/60">{addr.phone}</span>
                      {!addr.isDefault && (
                        <button
                          onClick={() => setDefaultAddress(addr.id)}
                          className="font-semibold text-sage-700 hover:text-sage-800 underline"
                        >
                          Set as Default
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. SECURITY TAB */}
          {activeTab === "security" && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-cream-300 shadow-subtle space-y-6">
              <div className="border-b border-cream-300 pb-3">
                <h2 className="font-serif text-xl font-bold text-charcoal-900">
                  Password &amp; Account Security
                </h2>
                <p className="text-xs text-charcoal-900/60 mt-1">
                  Manage your customer credentials, active browser sessions, and two-factor verification.
                </p>
              </div>

              {securityMessage && (
                <div
                  className={`p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
                    securityMessage.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-terracotta-500/10 text-terracotta-500 border border-terracotta-500/20"
                  }`}
                >
                  {securityMessage.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Lock className="w-4 h-4 text-terracotta-500" />
                  )}
                  <span>{securityMessage.text}</span>
                </div>
              )}

              {/* Password Change Form */}
              <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500 focus-visible:ring-2 focus-visible:ring-sage-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                    New Password (Min 8 Characters)
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500 focus-visible:ring-2 focus-visible:ring-sage-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-900/70 block mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-cream-300 text-sm text-charcoal-900 bg-cream-50 focus:bg-white focus:outline-none focus:border-sage-500 focus-visible:ring-2 focus-visible:ring-sage-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-sage-500 hover:bg-sage-600 text-white font-medium px-6 py-2.5 rounded-full text-xs transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
                  >
                    Update Password
                  </button>
                </div>
              </form>

              {/* Security Preferences */}
              <div className="pt-6 border-t border-cream-300 space-y-4">
                <h3 className="font-serif text-base font-bold text-charcoal-900">
                  Authentication &amp; Active Sessions
                </h3>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-cream-50 border border-cream-300">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-sage-600" />
                    <div>
                      <strong className="text-xs font-bold text-charcoal-900 block">
                        Two-Factor SMS Verification
                      </strong>
                      <span className="text-[11px] text-charcoal-900/60">
                        Require an OTP sent to your registered phone number upon sign-in.
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      twoFactorEnabled
                        ? "bg-sage-500 text-white"
                        : "bg-cream-200 text-charcoal-900 hover:bg-cream-300"
                    }`}
                  >
                    {twoFactorEnabled ? "Enabled" : "Enable"}
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-cream-50 border border-cream-300 text-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <strong className="text-charcoal-900">Current Active Device</strong>
                    </div>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                      Active Now
                    </span>
                  </div>
                  <p className="text-charcoal-900/60">
                    Chrome on macOS • Bangalore, India • IP 49.37.192.84
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
