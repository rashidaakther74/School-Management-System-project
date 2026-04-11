import React from "react";
import {
  User,
  Mail,
  ShieldCheck,
  Fingerprint,
  ExternalLink,
  CircleUser,
  Clock,
  LayoutDashboard,
} from "lucide-react";
import useLoggedInUser from "../../../hooks/useLoggedInUser";
import Loading from "../../home/Loading";

const DashboardProfile = () => {
  const { user, isLoading } = useLoggedInUser();
  const userData = user?.data;

  // লোডিং স্টেট (আপনার তৈরি করা Loading.jsx কল হবে)
  if (isLoading) {
    return <Loading />;
  }

  // ডাটা না থাকলে এরর মেসেজ
  if (!userData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 bg-white rounded-[32px] border border-slate-100 shadow-sm">
        <div className="bg-slate-50 p-6 rounded-full mb-4">
          <CircleUser className="w-12 h-12 text-slate-300" />
        </div>
        <h3 className="text-slate-900 font-black text-xl mb-1">
          Profile data unavailable
        </h3>
        <p className="text-slate-500 font-medium">
          Please try refreshing or logging in again.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 font-sans max-w-6xl mx-auto text-left">
      {/* Header Section */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Account Settings
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Manage your professional identity and system credentials.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 bg-slate-100 px-4 py-2 rounded-xl">
          <Clock size={14} /> Last Update: {new Date().toLocaleDateString()}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Identity Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-slate-100 rounded-[35px] shadow-2xl shadow-indigo-100/20 overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-indigo-600 to-purple-600 w-full" />
            <div className="px-6 pb-8 text-center">
              <div className="relative inline-block -mt-12 mb-4">
                {userData.imageUrl ? (
                  <img
                    src={userData.imageUrl}
                    alt="Profile"
                    className="w-24 h-24 rounded-[28px] object-cover ring-4 ring-white shadow-lg"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-[28px] bg-slate-200 flex items-center justify-center text-2xl font-black text-slate-500 ring-4 ring-white shadow-lg">
                    {userData.firstName?.[0]?.toUpperCase()}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1.5 rounded-lg border-2 border-white shadow-sm">
                  <ShieldCheck size={14} />
                </div>
              </div>

              <h2 className="text-xl font-black text-slate-900 capitalize">
                {userData.firstName} {userData.lastName}
              </h2>
              <p className="text-slate-400 font-bold text-sm mb-4">
                {userData.email}
              </p>

              <div className="inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 border border-indigo-100">
                System {userData.role}
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-[30px] text-white overflow-hidden relative group">
            <div className="relative z-10">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                Support ID
              </p>
              <p className="font-mono text-xs text-indigo-300 break-all">
                {userData.clerkId}
              </p>
            </div>
            <LayoutDashboard className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5 group-hover:rotate-12 transition-transform duration-500" />
          </div>
        </div>

        {/* Right Column: Details Grid */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-100 rounded-[35px] shadow-sm p-8">
            <h3 className="text-slate-900 font-black text-xs uppercase tracking-[0.2em] mb-8 border-b border-slate-50 pb-4">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  label: "First Name",
                  value: userData.firstName,
                  icon: <User size={18} />,
                },
                {
                  label: "Last Name",
                  value: userData.lastName,
                  icon: <User size={18} />,
                },
                {
                  label: "Email Address",
                  value: userData.email,
                  icon: <Mail size={18} />,
                },
                {
                  label: "Account Role",
                  value: userData.role,
                  icon: <ShieldCheck size={18} />,
                  capitalize: true,
                },
                {
                  label: "Platform ID",
                  value: userData._id,
                  icon: <Fingerprint size={18} />,
                  isMono: true,
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-slate-50/50 border border-slate-100/50 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-white rounded-xl shadow-sm text-indigo-600">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-0.5">
                        {item.label}
                      </p>
                      <p
                        className={`text-slate-800 font-bold ${item.capitalize ? "capitalize" : ""} ${item.isMono ? "font-mono text-[10px] text-slate-400" : "text-sm"}`}
                      >
                        {item.value ?? "—"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-50">
              <p className="text-xs font-bold text-slate-400 bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-center gap-3 leading-relaxed">
                <span className="text-xl">⚠️</span>
                To maintain data integrity, some fields are read-only. Please
                contact the technical department if you need to modify your
                primary identity records.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardProfile;
