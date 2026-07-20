import React from 'react';
import {
      ShoppingBag,
      MapPin,
      Heart,
      Ticket,
      Bell,
      HelpCircle,
      LogOut,
      ChevronRight,
      Settings,
      Menu,
      User,
      CreditCard,
      ShieldCheck
} from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
      const menuItems = [
            { icon: <ShoppingBag size={20} />, label: 'My Orders', badge: '24', desc: 'Track, change or buy items again' },
            { icon: <MapPin size={20} />, label: 'Addresses', badge: '2', desc: 'Manage your delivery locations' },
            { icon: <Heart size={20} />, label: 'Favorites', badge: '8', desc: 'Your saved and liked items' },
            { icon: <Ticket size={20} />, label: 'Promos & Vouchers', badge: '3', desc: 'View active discount codes' },
            { icon: <Bell size={20} />, label: 'Notifications', badge: '', desc: 'Manage your alert preferences' },
            { icon: <HelpCircle size={20} />, label: 'Help & Support', badge: '', desc: 'FAQs, contact team, and documentation' },
      ];

      return (
            <div className="w-11/12 mx-auto">
                  {/* Container - Flexible based on screen size */}
                  <div className="w-full overflow-hidden">

                        {/* RESPONSIVE LAYOUT BODY */}
                        <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">

                              {/* LEFT SIDEBAR (Desktop) / TOP CARD (Mobile) */}
                              <div className="md:col-span-1 space-y-6">

                                    {/* Profile Info Card */}
                                    <div className=" rounded-2xl p-5 flex flex-row md:flex-col items-center md:items-center gap-4 text-left md:text-center">
                                          <div className="w-16 h-16 md:w-24 md:h-24 bg-[#E2E1D9] rounded-2xl flex items-center justify-center text-xs text-[#7A7D7B] font-medium shrink-0">
                                                avatar
                                          </div>
                                          <div>
                                                <div className="flex items-center justify-start md:justify-center gap-1.5 mt-1">
                                                      <h2 className="text-lg md:text-xl font-bold">Minh Nguyen</h2>
                                                      <span className="bg-[#E4C664] text-white text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0">
                                                            ★ GOLD
                                                      </span>
                                                </div>
                                                <p className="text-sm text-[#7A7D7B] mt-0.5">minh.nguyen@email.com</p>
                                          </div>
                                    </div>

                                    {/* Account Metrics Grid */}
                                    <div className="grid grid-cols-3 bg-[#F4F3ED] rounded-2xl p-4 text-center border border-[#ECEBE6]">
                                          <div>
                                                <div className="text-lg font-bold">24</div>
                                                <div className="text-[10px] uppercase font-semibold text-[#7A7D7B] tracking-wider mt-0.5">Orders</div>
                                          </div>
                                          <div className="border-x border-[#E2E1D9]">
                                                <div className="text-lg font-bold">1,280</div>
                                                <div className="text-[10px] uppercase font-semibold text-[#7A7D7B] tracking-wider mt-0.5">Points</div>
                                          </div>
                                          <div>
                                                <div className="text-lg font-bold">3</div>
                                                <div className="text-[10px] uppercase font-semibold text-[#7A7D7B] tracking-wider mt-0.5">Vouchers</div>
                                          </div>
                                    </div>

                                    {/* Desktop Account Shortcut Tabs (Hidden on Mobile) */}
                                    <div className="hidden md:block space-y-1 pt-2">
                                          <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#F4F3ED] text-[#1C211F] rounded-xl font-medium text-sm text-left">
                                                <User size={18} className="text-[#55B974]" />
                                                Account Details
                                          </button>
                                          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F4F3ED]/50 text-[#7A7D7B] hover:text-[#1C211F] rounded-xl font-medium text-sm text-left transition">
                                                <CreditCard size={18} />
                                                Payment Methods
                                          </button>
                                          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#F4F3ED]/50 text-[#7A7D7B] hover:text-[#1C211F] rounded-xl font-medium text-sm text-left transition">
                                                <ShieldCheck size={18} />
                                                Security & Privacy
                                          </button>
                                    </div>

                                    {/* Logout Action */}
                                    <Link href={'/'} className="w-full py-3.5 bg-white border border-[#ECEBE6] hover:bg-[#FFF5F5] rounded-2xl flex items-center justify-center gap-2 text-[#E05353] font-semibold text-sm transition shadow-sm">
                                          <LogOut size={16} />
                                          Log out
                                    </Link>
                              </div>

                              {/* RIGHT SIDEBAR / CORE ACTIONS LIST */}
                              <div className="md:col-span-2 space-y-3">
                                    <h3 className="hidden md:block text-base font-bold text-[#7A7D7B] mb-2 uppercase tracking-wider text-xs">
                                          Account Overview
                                    </h3>

                                    <div className="grid grid-cols-1 sm:grid-cols-1 gap-2.5">
                                          {menuItems.map((item, index) => (
                                                <button
                                                      key={index}
                                                      className="w-full flex items-center justify-between p-4 bg-[#F4F3ED]/40 hover:bg-[#F4F3ED] rounded-2xl transition group text-left border border-transparent hover:border-[#ECEBE6]"
                                                >
                                                      <div className="flex items-center gap-4">
                                                            <div className="p-2.5 bg-[#F4F3ED] md:bg-white rounded-xl text-[#7A7D7B] group-hover:text-[#55B974] group-hover:bg-white md:group-hover:bg-[#F4F3ED] transition shrink-0">
                                                                  {item.icon}
                                                            </div>
                                                            <div>
                                                                  <span className="text-sm font-semibold block">{item.label}</span>
                                                                  <span className="hidden md:block text-xs text-[#7A7D7B] mt-0.5">{item.desc}</span>
                                                            </div>
                                                      </div>
                                                      <div className="flex items-center gap-2 text-sm text-[#7A7D7B]">
                                                            {item.badge && (
                                                                  <span className="text-xs font-bold px-2 py-0.5 bg-[#E2E1D9] md:bg-[#F4F3ED] text-[#1C211F] rounded-full">
                                                                        {item.badge}
                                                                  </span>
                                                            )}
                                                            <ChevronRight size={16} className="text-[#C2C1BA] group-hover:translate-x-0.5 transition-transform" />
                                                      </div>
                                                </button>
                                          ))}
                                    </div>
                              </div>

                        </div>
                  </div>
            </div>
      );
}