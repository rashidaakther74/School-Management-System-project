import React from "react";
import DashboardHeading from "../shared/DashboardHeading";
import useAxios from "../../../hooks/useAxios";
import toast from "react-hot-toast";
import { Link } from "react-router";
import useCourse from "../../../hooks/useCourse";

const ManageCourse = () => {
  const [searchText, setSearchText] = React.useState("");
  const [searchValue, setSearchValue] = React.useState("");

  // Scope states
  const [isTitleEnabled, setIsTitleEnabled] = React.useState(true);
  const [isDescriptionEnabled, setIsDescriptionEnabled] = React.useState(false);
  const [isScopeOpen, setIsScopeOpen] = React.useState(false);

  
  const [finalScope, setFinalScope] = React.useState("title");

  const { allCourse, courseRefetch } = useCourse(
    `${searchValue}&scope=${finalScope}`,
  );

  const { axiosSecure } = useAxios();
  const courses = allCourse?.data;

  // --- Select All Logic ---
  
  const isAllSelected = isTitleEnabled && isDescriptionEnabled;

  const handleSelectAll = () => {
    if (isAllSelected) {
      setIsTitleEnabled(false);
      setIsDescriptionEnabled(false);
    } else {
      setIsTitleEnabled(true);
      setIsDescriptionEnabled(true);
    }
  };

  const handleDeleteCourse = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?",
    );
    if (!confirmDelete) return;

    try {
      await axiosSecure.delete(`/course/delete/${id}`);
      courseRefetch();
      toast.success("Course Deleted Successfully");
    } catch (error) {
      toast.error("Failed to delete course");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();

    let currentScope = "";
    if (isTitleEnabled && isDescriptionEnabled) currentScope = "all";
    else if (isTitleEnabled) currentScope = "title";
    else if (isDescriptionEnabled) currentScope = "description";

    
    if (!currentScope) {
      toast.error(
        "Please enable at least one search option (Title or Description)",
      );
      return;
    }

    setFinalScope(currentScope);
    setSearchValue(searchText);
    setIsScopeOpen(false);
    setSearchText("");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <DashboardHeading
          title="Course Management"
          subTitle="Manage and organize all your courses in this system"
        />
        <Link to="/dashboard/add-course">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 active:scale-95">
            + Add New Course
          </button>
        </Link>
      </div>

      {/* --- Collapsible Search Bar --- */}
      <div className="mb-8 relative max-w-2xl">
        <form
          onSubmit={handleSearch}
          className="relative z-20 flex items-center gap-2 bg-white p-2 rounded-[22px] shadow-sm border border-gray-100"
        >
          {/* Scope Toggle Button */}
          <button
            type="button"
            onClick={() => setIsScopeOpen(!isScopeOpen)}
            className={`p-3 rounded-xl transition-all ${isScopeOpen ? "bg-indigo-50 text-indigo-600" : "bg-gray-50 text-gray-400 hover:text-gray-600"}`}
            title="Search Options"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
              />
            </svg>
          </button>

          <input
            type="text"
            placeholder={`Searching in ${finalScope}...`}
            className="flex-1 px-2 py-2 bg-transparent outline-none text-gray-700 font-medium placeholder:text-gray-400"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button
            type="submit"
            className="bg-gray-900 text-white px-7 py-2.5 rounded-[16px] text-sm font-bold hover:bg-black transition-all active:scale-95"
          >
            Search
          </button>
        </form>

        {/* Dropdown Menu */}
        <div
          className={`absolute left-0 right-0 top-full mt-2 transition-all duration-300 origin-top z-10 ${isScopeOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}`}
        >
          <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-6">
            <p className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest">
              Filter By:
            </p>

            {/* Select All */}
            <label className="flex items-center gap-2 cursor-pointer group border-r pr-6 border-gray-100">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={handleSelectAll}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <span
                className={`text-sm font-extrabold uppercase tracking-tight ${isAllSelected ? "text-blue-600" : "text-gray-400"}`}
              >
                All
              </span>
            </label>

            {/* Title Checkbox */}
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={isTitleEnabled}
                onChange={() => setIsTitleEnabled(!isTitleEnabled)}
                className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300"
              />
              <span
                className={`text-sm font-bold ${isTitleEnabled ? "text-indigo-600" : "text-gray-500 group-hover:text-gray-700"}`}
              >
                Course Title
              </span>
            </label>

            {/* Description Checkbox */}
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={isDescriptionEnabled}
                onChange={() => setIsDescriptionEnabled(!isDescriptionEnabled)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-gray-300"
              />
              <span
                className={`text-sm font-bold ${isDescriptionEnabled ? "text-emerald-600" : "text-gray-500 group-hover:text-gray-700"}`}
              >
                Description
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-[24px] shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-center">
                  No
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Course title
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Description
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {courses?.map((course, index) => (
                <tr
                  key={course._id}
                  className="hover:bg-indigo-50/20 transition-colors group"
                >
                  <td className="px-6 py-4 text-sm font-bold text-gray-300 text-center">
                    {String(index + 1).padStart(2, "0")}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-gray-100 shadow-sm flex-shrink-0">
                        <img
                          src={course?.thumbnail}
                          alt={course?.title}
                          className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                          {course?.title}
                        </h3>
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-tighter">
                          {course?.category}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-500 line-clamp-2 max-w-[300px]">
                      {course?.description}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/dashboard/course-update/${course._id}`}
                        className="px-4 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDeleteCourse(course?._id)}
                        className="px-4 py-2 bg-red-50 text-red-500 text-xs font-bold rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        Delete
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

export default ManageCourse;
