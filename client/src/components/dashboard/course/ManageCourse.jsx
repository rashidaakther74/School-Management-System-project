import React from "react";
import DashboardHeading from "../shared/DashboardHeading";
import useAxios from "../../../hooks/useAxios";
import toast from "react-hot-toast";
import { Link } from "react-router";
import useCourse from "../../../hooks/useCourse";

const ManageCourse = () => {
  const [searchText, setSearchText] = React.useState("");
  const [searchValue, setSearchValue] = React.useState("");

  const [isTitleEnabled, setIsTitleEnabled] = React.useState(true);
  const [isDescriptionEnabled, setIsDescriptionEnabled] = React.useState(false);
  const [isScopeOpen, setIsScopeOpen] = React.useState(false);

  const [finalScope, setFinalScope] = React.useState("title");

  const { allCourse, courseRefetch } = useCourse(`${searchValue}&scope=${finalScope}`);

  const { axiosSecure } = useAxios();
  const courses = allCourse?.data;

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
    const confirmDelete = window.confirm("Are you sure you want to delete this course?");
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
      toast.error("Please enable at least one search option (Title or Description)");
      return;
    }

    setFinalScope(currentScope);
    setSearchValue(searchText);
    setIsScopeOpen(false);
    setSearchText("");
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <DashboardHeading
          title="Course Management"
          subTitle="Manage and organize all your courses in this system"
        />
        <Link to="/dashboard/add-course" className="w-full sm:w-auto">
          <button className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100 active:scale-95">
            + Add New Course
          </button>
        </Link>
      </div>

      
      <div className="mb-8 relative max-w-2xl">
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
            placeholder={`Searching in ${finalScope}...`}
            className="flex-1 px-2 py-2 bg-transparent outline-none text-gray-700 font-medium placeholder:text-gray-400 text-sm sm:text-base"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <button
            type="submit"
            className="bg-gray-900 text-white px-5 sm:px-7 py-2.5 rounded-[16px] text-xs sm:text-sm font-bold hover:bg-black transition-all active:scale-95"
          >
            Search
          </button>
        </form>

  
        <div className={`absolute left-0 right-0 top-full mt-2 transition-all duration-300 origin-top z-10 ${isScopeOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}`}>
          <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex flex-wrap items-center gap-4 sm:gap-6">
            <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest w-full sm:w-auto">Filter By:</p>
            <label className="flex items-center gap-2 cursor-pointer border-r pr-4 sm:pr-6 border-gray-100">
              <input type="checkbox" checked={isAllSelected} onChange={handleSelectAll} className="w-4 h-4 rounded text-blue-600" />
              <span className={`text-xs font-extrabold uppercase ${isAllSelected ? "text-blue-600" : "text-gray-400"}`}>All</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={isTitleEnabled} onChange={() => setIsTitleEnabled(!isTitleEnabled)} className="w-4 h-4 rounded text-indigo-600" />
              <span className={`text-xs font-bold ${isTitleEnabled ? "text-indigo-600" : "text-gray-500"}`}>Title</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={isDescriptionEnabled} onChange={() => setIsDescriptionEnabled(!isDescriptionEnabled)} className="w-4 h-4 rounded text-emerald-600" />
              <span className={`text-xs font-bold ${isDescriptionEnabled ? "text-emerald-600" : "text-gray-500"}`}>Description</span>
            </label>
          </div>
        </div>
      </div>

      {/* --- Table Section - মোবাইল ফোকাসড --- */}
      <div className="bg-white rounded-[24px] shadow-xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="hidden sm:table-cell px-6 py-4 text-[11px] font-bold text-gray-400 uppercase text-center">No</th>
                <th className="px-4 sm:px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Course Info</th>
                <th className="hidden md:table-cell px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Description</th>
                <th className="px-4 sm:px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {courses?.map((course, index) => (
                <tr key={course._id} className="hover:bg-indigo-50/20 transition-colors group">
                  <td className="hidden sm:table-cell px-6 py-4 text-sm font-bold text-gray-300 text-center">
                    {String(index + 1).padStart(2, "0")}
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0 shadow-sm">
                        <img src={course?.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-110 duration-500" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-800 text-sm sm:text-base line-clamp-1 group-hover:text-indigo-600 transition-colors">
                          {course?.title}
                        </h3>
                        <span className="text-[10px] font-bold text-indigo-400 uppercase">{course?.category}</span>
                       
                        <p className="md:hidden text-[11px] text-gray-400 line-clamp-1 mt-0.5">{course?.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden md:table-cell px-6 py-4">
                    <p className="text-sm text-gray-500 line-clamp-2 max-w-[300px]">{course?.description}</p>
                  </td>
                  <td className="px-4 sm:px-6 py-4">
                    <div className="flex justify-end gap-1.5 sm:gap-2">
                      <Link
                        to={`/dashboard/course-update/${course._id}`}
                        className="p-2 sm:px-4 sm:py-2 bg-blue-50 text-blue-600 text-[10px] sm:text-xs font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDeleteCourse(course?._id)}
                        className="p-2 sm:px-4 sm:py-2 bg-red-50 text-red-500 text-[10px] sm:text-xs font-bold rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {courses?.length === 0 && (
            <div className="p-10 text-center text-gray-400 italic">No courses found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageCourse;