import React from "react";
import useLoggedInUser from "../../hooks/useLoggedInUser";
import Loading from "../home/Loading";
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Fingerprint, 
  ExternalLink,
  CircleUser
} from "lucide-react";

const Profile = () => {
  const { user, isLoading } = useLoggedInUser();
  const userData = user?.data;

  // লোডিং স্টেট
  if (isLoading) {
    return <Loading />;
  }

  // ডাটা না থাকলে এরর স্টেট
  if (!userData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] text-center px-4 bg-white rounded-[32px] border border-slate-100 shadow-sm mt-8">
        <div className="bg-slate-50 p-6 rounded-full mb-4 animate-pulse">
          <CircleUser className="w-12 h-12 text-slate-300" />
        </div>
        <h3 className="text-slate-900 font-black text-xl mb-2">Profile data unavailable</h3>
        <p className="text-slate-500 font-medium max-w-xs mx-auto">
          We couldn't fetch your profile details. Please try refreshing or logging in again.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 pb-20 font-sans max-w-5xl mx-auto">
      {/* Header Section */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 px-2">
        <div className="text-left">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Account Profile</h1>
          <p className="text-slate-500 font-medium mt-1">Manage your personal information and account settings.</p>
        </div>
        <button className="flex items-center gap-2 text-sm font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl hover:bg-indigo-100 transition-colors">
          View Activity <ExternalLink size={14} />
        </button>
      </div>

      <div className="bg-white border border-slate-100 rounded-[35px] shadow-2xl shadow-indigo-100/20 overflow-hidden">
        
        {/* Profile Identity Card (Top Section) */}
        <div className="p-10 border-b border-slate-50 bg-gradient-to-br from-white to-slate-50/50 flex flex-col sm:flex-row items-center gap-8">
          <div className="relative">
            {userData.imageUrl ? (
              <img
                src={userData.imageUrl}
                alt="Profile"
                className="w-32 h-32 rounded-[35px] object-cover ring-8 ring-white shadow-xl"
              />
            ) : (
              <div className="w-32 h-32 rounded-[35px] bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-4xl font-black text-white ring-8 ring-white shadow-xl">
                {userData.firstName?.[0]?.toUpperCase() ?? "?"}
              </div>
            )}
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2 rounded-xl border-4 border-white shadow-lg">
              <ShieldCheck size={18} />
            </div>
          </div>
          
          <div className="text-center sm:text-left space-y-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              {userData.firstName} {userData.lastName}
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-slate-500 font-bold">
               <span className="flex items-center justify-center sm:justify-start gap-2">
                  <Mail size={16} className="text-indigo-500" /> {userData.email}
               </span>
               <span className="hidden sm:block text-slate-200">|</span>
               <span className="px-3 py-1 text-[10px] font-black tracking-widest uppercase rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-100 w-fit mx-auto sm:mx-0">
                  {userData.role}
               </span>
            </div>
          </div>
        </div>

        {/* Detailed Info Grid */}
        <div className="p-4 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: "First Name", value: userData.firstName, icon: <User size={18}/> },
              { label: "Last Name", value: userData.lastName, icon: <User size={18}/> },
              { label: "Email Address", value: userData.email, icon: <Mail size={18}/> },
              { label: "Account Role", value: userData.role, icon: <ShieldCheck size={18}/>, capitalize: true },
              { label: "Clerk ID", value: userData.clerkId, icon: <Fingerprint size={18}/>, isMono: true },
            ].map((item, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-6 rounded-2xl border border-transparent hover:border-slate-100 hover:bg-slate-50/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 text-slate-400 group-hover:text-indigo-600 transition-colors">
                    {item.icon}
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest leading-none mb-1">{item.label}</p>
                    <p className={`text-slate-700 font-bold ${item.capitalize ? 'capitalize' : ''} ${item.isMono ? 'font-mono text-xs text-indigo-600' : 'text-sm'}`}>
                      {item.value ?? "—"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Footer Hint */}
      <div className="mt-10 p-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 flex items-center justify-center gap-3">
        <p className="text-center text-sm font-bold text-slate-500">
          💡 To update your profile information, please contact your <span className="text-indigo-600">system administrator</span>.
        </p>
      </div>
    </div>
  );
};

export default Profile;