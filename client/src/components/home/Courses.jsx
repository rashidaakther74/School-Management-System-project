import React, { useState } from "react";
import useCourse from "../../hooks/useCourse";
import SectionHeading from "../shared/SectionHeading";
import { Link } from "react-router";
import toast from "react-hot-toast";

const CourseCard = ({ course }) => {
  return (
    <div className="group bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
      {/* Image Section */}
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <img
          src={course?.thumbnail || "https://placehold.co/600x400?text=No+Image"}
          alt={course?.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-indigo-600 text-[10px] sm:text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wide border border-white/20">
            {course?.category}
          </span>
        </div>

        <div className="absolute bottom-4 right-4 bg-indigo-600 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg shadow-indigo-600/30">
          ${course?.course_fee}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        <h2 className="text-base sm:text-lg font-bold text-gray-800 line-clamp-1 mb-2 group-hover:text-indigo-600 transition-colors">
          {course?.title}
        </h2>

        <p className="text-gray-500 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed flex-grow">
          {course?.description}
        </p>

        {/* Teacher Info */}
        <div className="flex items-center gap-3 mb-6 p-2 bg-gray-50 rounded-xl">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white text-xs shadow-md shadow-indigo-200 shrink-0">
            {course?.teacher?.[0]?.toUpperCase() || "T"}
          </div>
          <div className="min-w-0">
            <p className="text-[9px] text-gray-400 uppercase font-bold leading-none mb-1">Instructor</p>
            <p className="text-xs sm:text-sm font-semibold text-gray-700 truncate">
              {course?.teacher || "Instructor"}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-auto">
          <Link
            to={`/course/${course._id}`}
            className="flex items-center justify-center py-2.5 px-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] sm:text-xs font-bold rounded-xl transition-all active:scale-95 text-center"
          >
            Details
          </Link>
          <button className="flex items-center justify-center py-2.5 px-2 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] sm:text-xs font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-95">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};

const Courses = () => {
  const [searchText, setSearchText] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [isTitleEnabled, setIsTitleEnabled] = useState(true);
  const [isDescriptionEnabled, setIsDescriptionEnabled] = useState(false);
  const [isScopeOpen, setIsScopeOpen] = useState(false);
  const [finalScope, setFinalScope] = useState("title");

  const { allCourse, isLoading } = useCourse(`${searchValue}&scope=${finalScope}`);
  const courses = allCourse?.data;

  const isAllSelected = isTitleEnabled && isDescriptionEnabled;

  const handleSelectAll = () => {
    const nextState = !isAllSelected;
    setIsTitleEnabled(nextState);
    setIsDescriptionEnabled(nextState);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    let currentScope = isTitleEnabled && isDescriptionEnabled ? "all" : isTitleEnabled ? "title" : isDescriptionEnabled ? "description" : "";

    if (!currentScope) {
      toast.error("Please select Title or Description");
      return;
    }

    setFinalScope(currentScope);
    setSearchValue(searchText);
    setIsScopeOpen(false);
    setSearchText("");
  };

  return (
    <section className="py-12 sm:py-20 px-4 md:px-8 bg-[#fdfdff] relative overflow-hidden">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 sm:w-96 sm:h-96 bg-indigo-50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-56 h-56 sm:w-80 sm:h-80 bg-blue-50 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-10 sm:mb-14 text-center sm:text-left">
          <SectionHeading
            title="Future-Ready Courses"
            subTitle="Unlock your potential with our expert-led professional paths."
          />
        </div>

        {/* --- Responsive Search Bar --- */}
        <div className="mb-10 sm:mb-16 relative max-w-2xl mx-auto px-1">
          <form
            onSubmit={handleSearch}
            className="relative z-30 flex items-center gap-2 bg-white p-2 sm:p-2.5 rounded-[20px] sm:rounded-[22px] shadow-xl shadow-indigo-100/50 border border-gray-100"
          >
            <button
              type="button"
              onClick={() => setIsScopeOpen(!isScopeOpen)}
              className={`p-2.5 sm:p-3 rounded-xl transition-all ${isScopeOpen ? "bg-indigo-50 text-indigo-600" : "bg-gray-50 text-gray-400 hover:text-gray-600"}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </button>

            <input
              type="text"
              placeholder={`Search by ${finalScope}...`}
              className="flex-1 px-1 py-2 bg-transparent outline-none text-gray-700 font-medium placeholder:text-gray-400 text-xs sm:text-base"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <button
              type="submit"
              className="bg-indigo-600 text-white px-4 sm:px-7 py-2.5 rounded-lg sm:rounded-[16px] text-[10px] sm:text-sm font-bold hover:bg-indigo-700 transition-all active:scale-95 shadow-md shadow-indigo-200"
            >
              Search
            </button>
          </form>

          {/* Dropdown Menu */}
          <div className={`absolute left-0 right-0 top-full mt-3 transition-all duration-300 origin-top z-40 ${isScopeOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}`}>
            <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-2xl border border-gray-100 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" checked={isAllSelected} onChange={handleSelectAll} className="w-4 h-4 rounded text-indigo-600" />
                <span className={`text-[10px] sm:text-xs font-black uppercase tracking-widest ${isAllSelected ? "text-indigo-600" : "text-gray-400"}`}>All</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={isTitleEnabled} onChange={() => setIsTitleEnabled(!isTitleEnabled)} className="w-4 h-4 rounded text-indigo-600" />
                <span className={`text-[10px] sm:text-xs font-bold ${isTitleEnabled ? "text-indigo-600" : "text-gray-500"}`}>Title</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={isDescriptionEnabled} onChange={() => setIsDescriptionEnabled(!isDescriptionEnabled)} className="w-4 h-4 rounded text-indigo-600" />
                <span className={`text-[10px] sm:text-xs font-bold ${isDescriptionEnabled ? "text-indigo-600" : "text-gray-500"}`}>Description</span>
              </label>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-[400px] w-full bg-white rounded-[24px] border border-gray-50 animate-pulse p-4">
                <div className="w-full h-44 bg-gray-100 rounded-2xl mb-4" />
                <div className="w-3/4 h-5 bg-gray-100 rounded-lg mb-3" />
                <div className="w-full h-10 bg-gray-50 rounded-lg" />
              </div>
            ))}
          </div>
        )}

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {courses?.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>

        {/* Empty State */}
        {!isLoading && (!courses || courses.length === 0) && (
          <div className="py-16 text-center bg-white border border-dashed border-gray-200 rounded-[32px]">
            <p className="text-gray-500 font-semibold text-lg">No matching courses found.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Courses;