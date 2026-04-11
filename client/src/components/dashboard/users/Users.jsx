import React from "react";
import DashboardHeading from "../shared/DashboardHeading";
import useFindUsers from "../../../hooks/useFindUsers";
import toast from "react-hot-toast";
import useUpdateUserRole from "../../../hooks/useUpdateUserRole";
import useDeleteUser from "../../../hooks/useDeleteUser";
import { Search, Filter, Trash2, ShieldCheck, UserCircle } from "lucide-react";

const Users = () => {
  const [searchText, setSearchText] = React.useState("");
  const [searchValue, setSearchValue] = React.useState("");
  const [isScopeOpen, setIsScopeOpen] = React.useState(false);
  
  const [isNameEnabled, setIsNameEnabled] = React.useState(true);
  const [isEmailEnabled, setIsEmailEnabled] = React.useState(false);
  const [finalScope, setFinalScope] = React.useState("name");

  const { allUsers } = useFindUsers(`search=${searchValue}&scope=${finalScope}`);
  const { updateUserRole } = useUpdateUserRole();
  const { deleteUser, isDeleting } = useDeleteUser();
  
  const users = allUsers?.data || [];
  const isAllSelected = isNameEnabled && isEmailEnabled;

  const handleSelectAll = () => {
    const newState = !isAllSelected;
    setIsNameEnabled(newState);
    setIsEmailEnabled(newState);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    let currentScope = isNameEnabled && isEmailEnabled ? "all" : isNameEnabled ? "name" : isEmailEnabled ? "email" : "";
    if (!currentScope) {
      toast.error("Please enable at least one search option (Name or Email)");
      return;
    }
    setFinalScope(currentScope);
    setSearchValue(searchText);
    setIsScopeOpen(false);
  };

  const handleUpdateRole = (userId, role) => {
    try {
      updateUserRole({ id: userId, role });
      toast.success(`User role updated to ${role} successfully`);
    } catch (error) {
      toast.error(`Failed to update user role`);
    }
  };

  const handleDeleteUser = (userId, userName) => {
    const isConfirmed = window.confirm(
      `Are you sure you want to permanently delete the user: "${userName}"? \nThis action cannot be undone.`
    );
    if (isConfirmed) deleteUser(userId);
  };

  return (
    <div className="w-full space-y-6 px-2 sm:px-0">
      <DashboardHeading
        title="Student & Staff Registry"
        subTitle="Manage roles, search members, and handle system access"
      />

      {/* --- Search & Filter Section (কালার এবং স্টাইল হুবহু আপনার কোড থেকে) --- */}
      <div className="relative w-full max-w-2xl">
        <form
          onSubmit={handleSearch}
          className="flex flex-row items-center gap-2 bg-white p-2 rounded-2xl sm:rounded-[22px] shadow-sm border border-slate-200"
        >
          <div className="flex flex-1 items-center gap-2 px-2">
            <button
              type="button"
              onClick={() => setIsScopeOpen(!isScopeOpen)}
              className={`p-2.5 rounded-xl transition-all ${isScopeOpen ? "bg-primary/10 text-primary" : "text-slate-400 hover:bg-slate-50"}`}
            >
              <Filter size={20} />
            </button>
            <input
              type="text"
              placeholder={`Search by ${finalScope}...`}
              className="w-full py-2 bg-transparent outline-none text-slate-700 font-medium placeholder:text-slate-400 text-sm sm:text-base"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary btn-md rounded-xl sm:rounded-[16px] px-4 sm:px-8 font-bold text-white shadow-md shadow-primary/20">
            <Search size={18} className="sm:mr-2" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>

        {/* Dropdown Menu */}
        <div className={`absolute left-0 right-0 top-full mt-3 transition-all duration-300 origin-top z-30 ${isScopeOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}`}>
          <div className="bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 flex flex-wrap items-center gap-4 sm:gap-8">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scope:</span>
            <label className="flex items-center gap-2 cursor-pointer border-r pr-6 border-slate-100">
              <input type="checkbox" checked={isAllSelected} onChange={handleSelectAll} className="checkbox checkbox-primary checkbox-sm" />
              <span className={`text-sm font-bold ${isAllSelected ? "text-primary" : "text-slate-500"}`}>All</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={isNameEnabled} onChange={() => setIsNameEnabled(!isNameEnabled)} className="checkbox checkbox-indigo checkbox-sm" />
              <span className="text-sm font-semibold text-slate-600">Name</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={isEmailEnabled} onChange={() => setIsEmailEnabled(!isEmailEnabled)} className="checkbox checkbox-success checkbox-sm" />
              <span className="text-sm font-semibold text-slate-600">Email</span>
            </label>
          </div>
        </div>
      </div>

      {/* --- Responsive Table Section --- */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-500 uppercase text-[11px] tracking-wider">
                <th className="py-4 pl-6">Member Info</th>
                <th className="hidden md:table-cell">Role</th>
                <th className="text-center">System Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map((user) => {
                const fullName = `${user.firstName} ${user.lastName}`;
                return (
                  <tr key={user._id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="py-4 pl-6">
                      <div className="flex items-center gap-4">
                        <div className="avatar shrink-0">
                          <div className="mask mask-squircle h-11 w-11 ring-2 ring-slate-100">
                            <img src={user?.imageUrl || "https://img.daisyui.com/images/profile/demo/2@94.webp"} alt="Avatar" />
                          </div>
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-800 text-sm truncate">{fullName}</div>
                          <div className="text-[11px] text-slate-400 truncate max-w-[120px] xs:max-w-none">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="hidden md:table-cell">
                      <span className={`badge badge-md py-3 px-4 font-bold rounded-lg border-none capitalize ${user.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-blue-50 text-blue-600'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center justify-center gap-2 px-2">
                        {/* Make Admin */}
                        <button 
                          onClick={() => handleUpdateRole(user._id, "admin")}
                          disabled={user.role === "admin"}
                          className="btn btn-warning btn-xs text-white rounded-[6px] gap-1.5 px-3 h-8 hover:bg-warning/90 disabled:bg-slate-100 disabled:text-slate-400 shrink-0" 
                        >
                          <ShieldCheck size={14} />
                          <span className="hidden lg:inline">Make Admin</span>
                        </button>

                        {/* Make User */}
                        <button 
                          onClick={() => handleUpdateRole(user._id, "user")}
                          disabled={user.role === "user"}
                          className="btn btn-primary btn-xs text-white rounded-[6px] gap-1.5 px-3 h-8 hover:bg-primary/90 disabled:bg-slate-100 disabled:text-slate-400 shrink-0"
                        >
                          <UserCircle size={14} />
                          <span className="hidden lg:inline">Make User</span>
                        </button>

                        <div className="w-[1px] h-5 bg-slate-200 mx-1 shrink-0 hidden sm:block"></div>

                        {/* Delete */}
                        <button 
                          onClick={() => handleDeleteUser(user._id, fullName)}
                          disabled={isDeleting}
                          className="btn btn-error btn-xs text-white rounded-[6px] gap-1.5 px-3 h-8 hover:bg-error/90 disabled:bg-slate-100 shrink-0"
                        >
                          <Trash2 size={14} />
                          <span className="hidden lg:inline">{isDeleting ? "..." : "Delete"}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;