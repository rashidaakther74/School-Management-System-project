import React from "react";
import DashboardHeading from "../shared/DashboardHeading";
import useFindUsers from "../../../hooks/useFindUsers";
import toast from "react-hot-toast";
import useUpdateUserRole from "../../../hooks/useUpdateUserRole";
import useDeleteUser from "../../../hooks/useDeleteUser";

const Users = () => {
  // Search States
  const [searchText, setSearchText] = React.useState("");
  const [searchValue, setSearchValue] = React.useState("");
  const [isScopeOpen, setIsScopeOpen] = React.useState(false);
  
  // Filter Scopes (Name, Email)
  const [isNameEnabled, setIsNameEnabled] = React.useState(true);
  const [isEmailEnabled, setIsEmailEnabled] = React.useState(false);
  const [finalScope, setFinalScope] = React.useState("name");

  // Fetching users with search params
  const { allUsers } = useFindUsers(`search=${searchValue}&scope=${finalScope}`);
  const { updateUserRole } = useUpdateUserRole();
  const { deleteUser, isDeleting } = useDeleteUser();
  
  const users = allUsers?.data || [];

  // --- Search Logic ---
  const isAllSelected = isNameEnabled && isEmailEnabled;

  const handleSelectAll = () => {
    if (isAllSelected) {
      setIsNameEnabled(false);
      setIsEmailEnabled(false);
    } else {
      setIsNameEnabled(true);
      setIsEmailEnabled(true);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    let currentScope = "";
    if (isNameEnabled && isEmailEnabled) currentScope = "all";
    else if (isNameEnabled) currentScope = "name";
    else if (isEmailEnabled) currentScope = "email";

    if (!currentScope) {
      toast.error("Please enable at least one search option (Name or Email)");
      return;
    }

    setFinalScope(currentScope);
    setSearchValue(searchText);
    setIsScopeOpen(false);
  };

  const handleMakeUser = (userId) => {
    try {
      updateUserRole({ id: userId, role: "user" });
      toast.success("User role updated to user successfully");
    } catch (error) {
      toast.error("Failed to update user role");
    }
  };

  const handleMakeAdmin = (userId) => {
    try {
      updateUserRole({ id: userId, role: "admin" });
      toast.success("User role updated to admin successfully");
    } catch (error) {
      toast.error("Failed to update user role");
    }
  };

  const handleDeleteUser = (userId) => {
    const isConfirmed = window.confirm(
      "Are you sure? This action will permanently delete the user."
    );
    if (isConfirmed) deleteUser(userId);
  };

  return (
    <div className="w-full">
      <DashboardHeading
        title="User Management"
        subTitle="Manage and search all users in your system"
      />

      {/* --- Search Bar Section --- */}
      <div className="mt-8 mb-8 relative max-w-2xl">
        <form
          onSubmit={handleSearch}
          className="relative z-20 flex items-center gap-2 bg-white p-2 rounded-[22px] shadow-sm border border-gray-100"
        >
          <button
            type="button"
            onClick={() => setIsScopeOpen(!isScopeOpen)}
            className={`p-3 rounded-xl transition-all ${isScopeOpen ? "bg-indigo-50 text-indigo-600" : "bg-gray-50 text-gray-400 hover:text-gray-600"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </button>

          <input
            type="text"
            placeholder={`Search by ${finalScope}...`}
            className="flex-1 px-2 py-2 bg-transparent outline-none text-gray-700 font-medium"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button type="submit" className="bg-gray-900 text-white px-7 py-2.5 rounded-[16px] text-sm font-bold hover:bg-black transition-all">
            Search
          </button>
        </form>

        {/* Dropdown Menu */}
        <div className={`absolute left-0 right-0 top-full mt-2 transition-all duration-300 origin-top z-10 ${isScopeOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}`}>
          <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-6">
            <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest">Filter By:</p>
            
            <label className="flex items-center gap-2 cursor-pointer border-r pr-6">
              <input type="checkbox" checked={isAllSelected} onChange={handleSelectAll} className="w-4 h-4 rounded text-blue-600" />
              <span className={`text-sm font-extrabold ${isAllSelected ? "text-blue-600" : "text-gray-400"}`}>All</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={isNameEnabled} onChange={() => setIsNameEnabled(!isNameEnabled)} className="w-4 h-4 rounded text-indigo-600" />
              <span className={`text-sm font-bold ${isNameEnabled ? "text-indigo-600" : "text-gray-500"}`}>Name</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={isEmailEnabled} onChange={() => setIsEmailEnabled(!isEmailEnabled)} className="w-4 h-4 rounded text-emerald-600" />
              <span className={`text-sm font-bold ${isEmailEnabled ? "text-emerald-600" : "text-gray-500"}`}>Email</span>
            </label>
          </div>
        </div>
      </div>

      {/* --- Table Section --- */}
      <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-sm">User Info</th>
                <th className="text-sm">Contact</th>
                <th className="text-sm">Role</th>
                <th className="text-sm text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50/50">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12 border">
                          <img src={user?.imageUrl || "https://img.daisyui.com/images/profile/demo/2@94.webp"} alt="User" />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{user.firstName} {user.lastName}</div>
                        <div className="text-[10px] opacity-50 font-mono">{user.clerkId}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="text-sm">{user.email}</span></td>
                  <td>
                    <span className={`badge badge-sm font-semibold capitalize ${user.role === 'admin' ? 'badge-secondary' : 'badge-ghost'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center justify-center gap-2">
                      <button className="btn btn-error btn-xs text-white px-3" disabled={isDeleting} onClick={() => handleDeleteUser(user._id)}>
                        {isDeleting ? "..." : "Delete"}
                      </button>
                      <button className="btn btn-success btn-xs text-white px-3" disabled={user.role === "admin"} onClick={() => handleMakeAdmin(user._id)}>
                        Make Admin
                      </button>
                      <button className="btn btn-primary btn-xs text-white px-3" disabled={user.role === "user"} onClick={() => handleMakeUser(user._id)}>
                        Make User
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;