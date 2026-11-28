"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useSyncExternalStore, useEffect, useRef } from "react";
import { motion, LayoutGroup } from "framer-motion";
import {
  Bell,
  CircleUserRound,
  Home,
  CalendarPlus,
  Briefcase,
  Truck,
  LayoutGrid,
  Info,
  Tag,
  Users,
  Newspaper,
  Handshake,
  LayoutDashboard,
  Scissors,
  Package,
  CreditCard,
  Star,
  Gift,
  Settings,
  Phone,
} from "lucide-react";
import {
  getProfileForCurrentUser,
  placeholderProfileImage,
  emptyProfile,
  getCurrentUser,
  getProfileStorageKey,
  authFetch,
  clearUserDataOnLogout,
  getCurrentUserRole,
} from "./profileStorage";
import { API_URL } from "@/app/config";
import { showToast } from "./Toast";

function playNotificationSound() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    // First chime
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
    gain1.gain.setValueAtTime(0, ctx.currentTime);
    gain1.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.02);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);

    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.15);

    // Second chime (slightly offset)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(880, ctx.currentTime + 0.1); // A5
    gain2.gain.setValueAtTime(0, ctx.currentTime + 0.1);
    gain2.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc2.start(ctx.currentTime + 0.1);
    osc2.stop(ctx.currentTime + 0.3);
  } catch (error) {
    console.warn("Failed to play notification sound:", error);
  }
}

function InstallPhoneIcon({ className = "w-[18px] h-[18px]" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7" />
      <path d="M19 15v6" />
      <path d="m16 18 3 3 3-3" />
      <line x1="10" x2="14" y1="6" y2="6" />
    </svg>
  );
}

// Links configuration
const userLinks = [
  { label: "Home", href: "/", icon: <Home className="w-[18px] h-[18px]" /> },
  { label: "Book Now", href: "/booking", icon: <CalendarPlus className="w-[18px] h-[18px]" /> },
  { label: "Notifications", href: "/notifications", icon: <Bell className="w-[18px] h-[18px]" /> },
  { label: "Business Orders", href: "/business", icon: <Briefcase className="w-[18px] h-[18px]" /> },
  { label: "Track Order", href: "/track", icon: <Truck className="w-[18px] h-[18px]" /> },
  { label: "Collection", href: "/collection", icon: <LayoutGrid className="w-[18px] h-[18px]" /> },
  { label: "About us", href: "/about", icon: <Info className="w-[18px] h-[18px]" /> },
  { label: "Contact Us", href: "/contact", icon: <Phone className="w-[18px] h-[18px]" /> },
  { label: "Pricing", href: "/pricing", icon: <Tag className="w-[18px] h-[18px]" /> },
  { label: "Install Stitch", href: "/install", icon: <InstallPhoneIcon className="w-[18px] h-[18px]" /> }
];

const tailorLinks = [
  { label: "Join Stitch", href: "/join", icon: <Handshake className="w-[18px] h-[18px]" /> },
  { label: "Notifications", href: "/notifications", icon: <Bell className="w-[18px] h-[18px]" /> },
  { label: "Business Orders", href: "/business", icon: <Briefcase className="w-[18px] h-[18px]" /> },
  { label: "Update Order", href: "/track", icon: <Truck className="w-[18px] h-[18px]" /> },
  { label: "My Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-[18px] h-[18px]" /> },
  { label: "About us", href: "/about", icon: <Info className="w-[18px] h-[18px]" /> },
  { label: "Contact Us", href: "/contact", icon: <Phone className="w-[18px] h-[18px]" /> },
  { label: "Pricing", href: "/pricing", icon: <Tag className="w-[18px] h-[18px]" /> },
  { label: "Install Stitch", href: "/install", icon: <InstallPhoneIcon className="w-[18px] h-[18px]" /> }
];

const adminLinks = [
  { label: "Dashboard", href: "/admin", icon: <LayoutDashboard className="w-[18px] h-[18px]" /> },
  { label: "User Management", href: "/admin/users", icon: <Users className="w-[18px] h-[18px]" /> },
  { label: "Tailor Applications", href: "/admin/applications", icon: <Scissors className="w-[18px] h-[18px]" /> },
  { label: "Bookings Management", href: "/admin/bookings", icon: <Package className="w-[18px] h-[18px]" /> },
  { label: "Business Orders", href: "/admin/business-orders", icon: <Briefcase className="w-[18px] h-[18px]" /> },
  { label: "Payments & Revenue", href: "/admin/payments", icon: <CreditCard className="w-[18px] h-[18px]" /> },
  { label: "Reviews & Ratings", href: "/admin/reviews", icon: <Star className="w-[18px] h-[18px]" /> },
  { label: "Referral Credits", href: "/admin/referrals", icon: <Gift className="w-[18px] h-[18px]" /> },
  { label: "Settings", href: "/admin/settings", icon: <Settings className="w-[18px] h-[18px]" /> },
  { label: "Install Stitch", href: "/install", icon: <InstallPhoneIcon className="w-[18px] h-[18px]" /> }
];

const communityLinks = [
  { label: "Careers", href: "/careers", icon: <Users className="w-[18px] h-[18px]" /> },
  { label: "Blog", href: "/blog", icon: <Newspaper className="w-[18px] h-[18px]" /> },
];

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("stitch-auth-change", callback);
  window.addEventListener("stitch-profile-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("stitch-auth-change", callback);
    window.removeEventListener("stitch-profile-change", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem("stitch-auth") === "true";
}

function getUserRole() {
  return getCurrentUserRole();
}

let cachedProfile = emptyProfile;
let lastProfileCacheKey = "";

function getProfileSnapshot() {
  if (typeof window === "undefined") {
    return emptyProfile;
  }
  const user = getCurrentUser();
  const key = getProfileStorageKey(user);
  const profileVal = localStorage.getItem(key) || "";
  const authVal = localStorage.getItem("stitch-auth") || "";
  const userVal = localStorage.getItem("stitch-user") || "";
  const cacheKey = `${key}:${profileVal}:${authVal}:${userVal}`;

  if (cacheKey !== lastProfileCacheKey) {
    lastProfileCacheKey = cacheKey;
    cachedProfile = getProfileForCurrentUser();
  }
  return cachedProfile;
}

export default function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(true);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(display-mode: standalone)").matches) {
      setIsStandalone(true);
    }
  }, []);

  const isLoggedIn = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const userRole = useSyncExternalStore(subscribe, getUserRole, () => "user");
  const profile = useSyncExternalStore(subscribe, getProfileSnapshot, () => emptyProfile);

  const [notificationCount, setNotificationCount] = useState(0);
  const [lastDeliveredBookingId, setLastDeliveredBookingId] = useState<number | null>(null);
  const prevCountRef = useRef(0);

  // Framer Motion hover tracking
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLoggedIn) {
      setNotificationCount(0);
      prevCountRef.current = 0;
      setLastDeliveredBookingId(null);
      return;
    }

    async function checkNotifications() {
      try {
        const apiUrl = API_URL;
        const currentUser = getCurrentUser();
        const currentUserEmail = currentUser?.email || "";
        const currentUserPhone = currentUser?.phoneNumber || "";

        if (userRole === "tailor") {
          let dbLocation = "";
          let tailorAppId = currentUser?.id || 1;
          try {
            const joinRes = await authFetch(`${apiUrl}/api/join`);
            const joinData = await joinRes.json();
            if (joinRes.ok && joinData.applications) {
              const matchedApp = joinData.applications.find(
                (app: any) =>
                  (currentUserEmail && app.email?.toLowerCase().trim() === currentUserEmail.toLowerCase().trim()) ||
                  (currentUserPhone && app.phoneNumber?.trim() === currentUserPhone.trim())
              );
              if (matchedApp) {
                dbLocation = matchedApp.location || "";
                tailorAppId = matchedApp.id;
              }
            }
          } catch (e) {
            console.error("Error fetching join applications in Sidebar:", e);
          }

          const tailorAddress = (profile.address || dbLocation || "").toLowerCase().trim();
          if (!tailorAddress) {
            const newCount = 0;
            prevCountRef.current = newCount;
            setNotificationCount(newCount);
            return;
          }

          const response = await authFetch(`${apiUrl}/api/bookings?role=tailor`);
          const data = await response.json();

          let businessCount = 0;
          try {
            const bizRes = await authFetch(`${apiUrl}/api/business-orders`);
            const bizData = await bizRes.json();
            if (bizRes.ok && bizData.businessOrders) {
              const matchingBiz = bizData.businessOrders.filter((bo: any) => {
                if (bo.status !== "pending") return false;

                const isAssignedToMe = (
                  (bo.tailorEmail && bo.tailorEmail.toLowerCase().trim() === currentUserEmail.toLowerCase().trim()) ||
                  (bo.tailorPhoneNumber && bo.tailorPhoneNumber.trim() === currentUserPhone.trim()) ||
                  (bo.tailorApplicationId && Number(bo.tailorApplicationId) === Number(tailorAppId))
                );

                const isAssignedToOther = (bo.tailorEmail || bo.tailorPhoneNumber || bo.tailorApplicationId) && !isAssignedToMe;
                if (isAssignedToOther) return false;

                if (!isAssignedToMe) {
                  if (!tailorAddress) return false;
                  const loc = String(bo.location || "").toLowerCase().trim();
                  const matchesAddress = (
                    loc === tailorAddress ||
                    loc.includes(tailorAddress) ||
                    tailorAddress.includes(loc)
                  );
                  if (!matchesAddress) return false;
                }
                return true;
              });
              businessCount = matchingBiz.length;
            }
          } catch (e) {
            console.error("Error checking business notifications in Sidebar:", e);
          }

          if (response.ok && data.bookings) {
            const matching = data.bookings.filter((b: any) => {
              if (b.status !== "pending-price") return false;

              const isAssignedToMe = (
                (b.tailorEmail && b.tailorEmail.toLowerCase().trim() === currentUserEmail.toLowerCase().trim()) ||
                (b.tailorPhoneNumber && b.tailorPhoneNumber.trim() === currentUserPhone.trim()) ||
                (b.tailorApplicationId && Number(b.tailorApplicationId) === Number(tailorAppId))
              );

              const isAssignedToOther = (b.tailorEmail || b.tailorPhoneNumber) && !isAssignedToMe;
              if (isAssignedToOther) return false;

              if (!isAssignedToMe) {
                if (!tailorAddress) return false;
                const pickup = String(b.pickupLocation || "").toLowerCase().trim();
                const matchesAddress = (
                  pickup === tailorAddress ||
                  pickup.includes(tailorAddress) ||
                  tailorAddress.includes(pickup)
                );
                if (!matchesAddress) return false;
              }

              // Check if slot taken
              const isSlotTaken = data.bookings.some((other: any) => {
                if (other.id === b.id) return false;
                if (other.status === "pending" || other.status === "pending-price") return false;

                const otherDate = new Date(other.bookingDate).toDateString();
                const bDate = new Date(b.bookingDate).toDateString();
                if (otherDate !== bDate) return false;

                const otherTime = String(other.bookingTime).slice(0, 5);
                const bTime = String(b.bookingTime).slice(0, 5);
                if (otherTime !== bTime) return false;

                const otherLoc = String(other.pickupLocation || "").toLowerCase().trim();
                const bLoc = String(b.pickupLocation || "").toLowerCase().trim();
                if (otherLoc !== bLoc) return false;

                return true;
              });

              return !isSlotTaken;
            });

            const newCount = matching.length + businessCount;
            if (newCount > prevCountRef.current) {
              playNotificationSound();
            }
            prevCountRef.current = newCount;
            setNotificationCount(newCount);
          }
        } else if (userRole === "user") {
          if (!currentUser?.id) {
            const newCount = 0;
            prevCountRef.current = newCount;
            setNotificationCount(newCount);
            return;
          }

          let businessCount = 0;
          try {
            const bizRes = await authFetch(`${apiUrl}/api/business-orders`);
            const bizData = await bizRes.json();
            if (bizRes.ok && bizData.businessOrders) {
              const matchingBiz = bizData.businessOrders.filter(
                (bo: any) => Number(bo.userId) === Number(currentUser.id) && bo.status === "quoted"
              );
              businessCount = matchingBiz.length;
            }
          } catch (e) {
            console.error("Error checking business notifications in Sidebar:", e);
          }

          const response = await authFetch(`${apiUrl}/api/bookings?role=user`);
          const data = await response.json();
          if (response.ok && data.bookings) {
            const userBookings = data.bookings.filter(
              (b: any) => Number(b.userId) === Number(currentUser.id)
            );

            // Find the latest delivered booking
            const deliveredBookings = userBookings.filter(
              (b: any) => b.status?.toLowerCase() === "delivered"
            );
            if (deliveredBookings.length > 0) {
              deliveredBookings.sort((a: any, b: any) => Number(b.id) - Number(a.id));
              setLastDeliveredBookingId(Number(deliveredBookings[0].id));
            } else {
              setLastDeliveredBookingId(null);
            }

            const matching = userBookings.filter(
              (b: any) => b.status === "pending-payment"
            );
            const confirmed = userBookings.filter(
              (b: any) => b.status === "booked"
            );
            const newCount = matching.length + confirmed.length * 2 + businessCount;
            if (newCount > prevCountRef.current) {
              playNotificationSound();
            }
            prevCountRef.current = newCount;
            setNotificationCount(newCount);
          }
        }
      } catch (error) {
        console.error("Failed to check notifications:", error);
      }
    }

    checkNotifications();
    const interval = setInterval(checkNotifications, 10000);
    return () => clearInterval(interval);
  }, [isLoggedIn, userRole, profile.address]);

  const isTailor = userRole === "tailor";
  const isAdmin = userRole === "admin";
  const homeHref = isAdmin ? "/admin" : isTailor ? "/dashboard" : isLoggedIn ? "/" : "/";
  const userLinksWithReorder = lastDeliveredBookingId
    ? [...userLinks, { label: "Book Again", href: `/booking?reorder=${lastDeliveredBookingId}`, icon: "🔄" }]
    : userLinks;
  const filteredLinks = (
    isAdmin
      ? adminLinks
      : isTailor
        ? tailorLinks
        : isLoggedIn
          ? userLinksWithReorder
          : userLinks.filter((link) => link.label !== "Book Now" && link.label !== "Track Order" && link.label !== "Notifications")
  ).filter((link) => !isStandalone || link.href !== "/install");
  const profileImage = profile.image || placeholderProfileImage;

  const handleLinkClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      onClose();
    }
  };

  function handleLogout() {
    sessionStorage.setItem("stitch-logout", "true");
    clearUserDataOnLogout();
    showToast("Logout successfully", "success");
    window.dispatchEvent(new Event("stitch-auth-change"));
    handleLinkClick();
    router.push("/");
  }

  const getLinkColorClasses = (index: number) => {
    const colors = [
      {
        bg: "bg-purple-50/70 dark:bg-purple-950/40",
        textClass: "text-purple-600 dark:text-purple-400",
        glow: "shadow-[0_0_15px_-3px_rgba(168,85,247,0.15)] border-l-4 border-purple-500",
        hoverText: "group-hover:text-purple-600 dark:group-hover:text-purple-400"
      },
      {
        bg: "bg-blue-50/70 dark:bg-blue-950/40",
        textClass: "text-blue-600 dark:text-blue-400",
        glow: "shadow-[0_0_15px_-3px_rgba(59,130,246,0.15)] border-l-4 border-blue-500",
        hoverText: "group-hover:text-blue-600 dark:group-hover:text-blue-400"
      },
      {
        bg: "bg-emerald-50/70 dark:bg-emerald-950/40",
        textClass: "text-emerald-600 dark:text-emerald-400",
        glow: "shadow-[0_0_15px_-3px_rgba(16,185,129,0.15)] border-l-4 border-emerald-500",
        hoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
      },
      {
        bg: "bg-amber-50/70 dark:bg-amber-950/40",
        textClass: "text-amber-600 dark:text-amber-400",
        glow: "shadow-[0_0_15px_-3px_rgba(245,158,11,0.15)] border-l-4 border-amber-500",
        hoverText: "group-hover:text-amber-600 dark:group-hover:text-amber-400"
      },
      {
        bg: "bg-rose-50/70 dark:bg-rose-950/40",
        textClass: "text-rose-600 dark:text-rose-400",
        glow: "shadow-[0_0_15px_-3px_rgba(244,63,94,0.15)] border-l-4 border-rose-500",
        hoverText: "group-hover:text-rose-600 dark:group-hover:text-rose-400"
      },
      {
        bg: "bg-cyan-50/70 dark:bg-cyan-950/40",
        textClass: "text-cyan-600 dark:text-cyan-400",
        glow: "shadow-[0_0_15px_-3px_rgba(6,182,212,0.15)] border-l-4 border-cyan-500",
        hoverText: "group-hover:text-cyan-600 dark:group-hover:text-cyan-400"
      }
    ];
    return colors[index % colors.length];
  };

  return (
    <>
      {/* Backdrop overlay */}
      {isOpen && (
        <motion.div
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-gray-950/20 backdrop-blur-[2px] md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-200 bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Top Brand Header */}
        <div className="flex h-[76px] items-center justify-between border-b border-gray-100 px-6">
          <Link
            href={homeHref}
            className="group flex items-end gap-1.5 focus:outline-none"
            onClick={handleLinkClick}
          >
            <motion.span 
              className="relative flex h-10 w-8 items-center justify-center text-3xl font-black leading-none text-[#0c1b24]"
              whileHover={{ scale: 1.1, rotate: 6 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              S
              <span className="absolute left-[19px] top-0 h-6 w-[2px] rounded-full bg-[#d2a22e] transition-all duration-500 group-hover:h-7 group-hover:bg-[#c322f4]" />
              <span className="absolute left-[16px] top-0 h-6 w-3.5 rounded-full border-[1.8px] border-[#0c1b24] border-l-0" />
            </motion.span>
            <span className="-ml-1.5 flex flex-col transition-transform duration-300 group-hover:translate-x-0.5">
              <span className="text-[24px] font-black leading-6 tracking-tight text-[#071720]">
                titch
              </span>
              <span className="text-[6.5px] font-semibold uppercase tracking-[0.18em] text-[#7d8791]">
                Tailoring & Design
              </span>
            </span>
          </Link>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            suppressHydrationWarning
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100 hover:rotate-90 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Main Sidebar scrollable container */}
        <div 
          ref={containerRef}
          className="flex-1 overflow-y-auto px-4 py-6 space-y-6"
          onMouseLeave={() => setHoveredHref(null)}
        >
          <LayoutGroup id="sidebar-nav-light-pills">
            {/* User Block Card */}
            {isLoggedIn ? (
              <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-3 transition-all duration-300 hover:shadow-md hover:border-purple-200/60 hover:bg-white group">
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex w-full items-center gap-3 text-left focus:outline-none"
                >
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white bg-white p-0.5 shadow-sm transition-all duration-500 group-hover:scale-105 group-hover:rotate-3">
                    <Image
                      src={profileImage}
                      alt="User Avatar"
                      fill
                      sizes="40px"
                      unoptimized={profileImage.startsWith("data:")}
                      className="object-cover rounded-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-bold text-gray-900 truncate transition-colors duration-300 group-hover:text-purple-600">
                      {profile.fullName || "My Account"}
                    </p>
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[#c322f4] mt-0.5">
                      {isAdmin ? "⚙️ Admin" : isTailor ? "✂️ Tailor Partner" : (
                        <span className="inline-flex items-center gap-1">
                          <CircleUserRound className="w-3 h-3 text-[#c322f4]" />
                          Customer
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold transition-colors duration-300 group-hover:text-purple-500">
                    {profileOpen ? "CLOSE ▲" : "OPEN ▼"}
                  </span>
                </button>

                {/* Expandable profile submenu */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    profileOpen ? "mt-3 pt-3 border-t border-gray-100/70 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                  style={{ maxHeight: profileOpen ? "150px" : "0px" }}
                >
                  <div className="flex flex-col gap-1 text-[13px]">
                    {!isAdmin && (
                      <Link
                        href="/profile"
                        onClick={handleLinkClick}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all duration-300 hover:translate-x-1 ${
                          pathname === "/profile"
                            ? "bg-purple-50 text-[#c322f4]"
                            : "text-[#333333] hover:bg-gray-100 hover:text-gray-900"
                        }`}
                      >
                        <CircleUserRound className="w-4 h-4" />
                        <span className="sidenav-link-label text-[13px] leading-[18px]">Profile Settings</span>
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 px-3 py-2 rounded-lg font-medium text-red-600 hover:bg-red-50 hover:translate-x-1 text-left transition-all duration-300 cursor-pointer text-[13px]"
                    >
                      <span>🚪</span>
                      <span className="sidenav-link-label text-[13px] leading-[18px] text-red-600">Log out</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-gray-200 p-4 text-center transition-all duration-300 hover:border-purple-300 hover:bg-purple-50/10 flex flex-col items-center">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-gray-200 bg-gray-50 shadow-inner mb-3 transition-transform duration-500 hover:scale-105">
                  <Image
                    src={placeholderProfileImage}
                    alt="Guest Avatar"
                    fill
                    sizes="48px"
                    unoptimized
                    className="object-cover rounded-full"
                  />
                </div>
                <div className="w-full">
                  <Link
                    href="/login"
                    onClick={handleLinkClick}
                    className="w-full block rounded-lg bg-gradient-to-r from-[#d779f4] to-[#c322f4] py-2 text-center text-[13px] font-bold text-white shadow-sm hover:scale-[1.03] active:scale-[0.98] hover:shadow-purple-500/20 hover:shadow-md transition-all duration-300"
                  >
                    Sign In
                  </Link>
                </div>
              </div>
            )}

            {/* Group 1: Core Services */}
            <div className="space-y-2 mt-6">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 px-3">
                Core Analysis / Services
              </p>
              <nav className="flex flex-col gap-1 text-[13px]">
                {filteredLinks.map((link, idx) => {
                  const active = pathname === link.href;
                  const isNotif = link.href === "/notifications";
                  const themeClasses = getLinkColorClasses(idx);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={handleLinkClick}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      className={`group relative flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-300 active:scale-[0.98] ${
                        active ? "text-gray-900 font-semibold" : "text-[#333333] hover:text-gray-900 font-medium"
                      }`}
                    >
                      {/* Hover Pill highlight */}
                      {hoveredHref === link.href && (
                        <motion.div
                          layoutId="hoverHighlightPillLight"
                          className={`absolute inset-0 rounded-lg -z-10 ${themeClasses.bg} border border-gray-150/40 ${themeClasses.glow}`}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}

                      {/* Active Pill highlight */}
                      {active && (
                        <motion.div
                          layoutId="activeHighlightPillLight"
                          className={`absolute inset-0 rounded-lg -z-10 ${themeClasses.bg} border border-gray-200/50 ${themeClasses.glow}`}
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                      )}

                      <motion.div 
                        className="flex items-center gap-3"
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                      >
                        <span className={`flex items-center justify-center shrink-0 w-5 h-5 transition-colors duration-300 ${active ? themeClasses.textClass : themeClasses.hoverText}`}>
                          {link.icon}
                        </span>
                        <span className={`sidenav-link-label text-[13px] leading-[18px] transition-colors duration-300 ${active ? themeClasses.textClass : "text-[#333333] " + themeClasses.hoverText}`}>
                          {link.label}
                        </span>
                      </motion.div>

                      <div className="flex items-center gap-2">
                        {isNotif && notificationCount > 0 && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white animate-pulse">
                            {notificationCount}
                          </span>
                        )}
                        <motion.span 
                          className={`text-[9px] ${themeClasses.textClass}`}
                          initial={{ opacity: 0, x: -5 }}
                          animate={active ? { opacity: 1, x: 0 } : hoveredHref === link.href ? { opacity: 0.7, x: 0 } : { opacity: 0, x: -5 }}
                          transition={{ type: "spring", stiffness: 350, damping: 20 }}
                        >
                          ➔
                        </motion.span>
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Group 2: Community */}
            <div className="space-y-2 mt-6">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 px-3">
                Community
              </p>
              <nav className="flex flex-col gap-1 text-[13px]">
                {communityLinks.map((link, idx) => {
                  const active = pathname === link.href;
                  const delayIndex = filteredLinks.length + idx;
                  const themeClasses = getLinkColorClasses(delayIndex);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={handleLinkClick}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      className={`group relative flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-300 active:scale-[0.98] ${
                        active ? "text-gray-900 font-semibold" : "text-[#333333] hover:text-gray-900 font-medium"
                      }`}
                    >
                      {/* Hover Pill highlight */}
                      {hoveredHref === link.href && (
                        <motion.div
                          layoutId="hoverHighlightPillLight"
                          className={`absolute inset-0 rounded-lg -z-10 ${themeClasses.bg} border border-gray-150/40 ${themeClasses.glow}`}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}

                      {/* Active Pill highlight */}
                      {active && (
                        <motion.div
                          layoutId="activeHighlightPillLight"
                          className={`absolute inset-0 rounded-lg -z-10 ${themeClasses.bg} border border-gray-200/50 ${themeClasses.glow}`}
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                      )}

                      <motion.div 
                        className="flex items-center gap-3"
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                      >
                        <span className={`flex items-center justify-center shrink-0 w-5 h-5 transition-colors duration-300 ${active ? themeClasses.textClass : themeClasses.hoverText}`}>
                          {link.icon}
                        </span>
                        <span className={`sidenav-link-label text-[13px] leading-[18px] transition-colors duration-300 ${active ? themeClasses.textClass : "text-[#333333] " + themeClasses.hoverText}`}>
                          {link.label}
                        </span>
                      </motion.div>

                      <motion.span 
                        className={`text-[9px] ${themeClasses.textClass}`}
                        initial={{ opacity: 0, x: -5 }}
                        animate={active ? { opacity: 1, x: 0 } : hoveredHref === link.href ? { opacity: 0.7, x: 0 } : { opacity: 0, x: -5 }}
                        transition={{ type: "spring", stiffness: 350, damping: 20 }}
                      >
                        ➔
                      </motion.span>
                    </Link>
                  );
                })}
              </nav>
            </div>

          </LayoutGroup>
        </div>
      </aside>
    </>
  );
}
