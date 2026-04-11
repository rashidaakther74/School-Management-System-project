import React, { useState } from "react";
import useCourse from "../../hooks/useCourse";
import SectionHeading from "../shared/SectionHeading";
import { Link } from "react-router";
import toast from "react-hot-toast";

const CourseCard = ({ course }) => {
  return (
    <div className="group bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
      {/* Image Section with Overlay */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={
            course?.thumbnail || "https://placehold.co/600x400?text=No+Image"
          }
          alt={course?.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-indigo-600 text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wide border border-white/20">
            {course?.category}
          </span>
        </div>

        {/* Price Tag (Floating) */}
        <div className="absolute bottom-4 right-4 bg-indigo-600 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg shadow-indigo-600/30">
          ${course?.course_fee}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <h2 className="text-lg font-bold text-gray-800 line-clamp-1 mb-2 group-hover:text-indigo-600 transition-colors">
          {course?.title}
        </h2>

        <p className="text-gray-500 text-sm line-clamp-2 mb-4 leading-relaxed flex-grow">
          {course?.description}
        </p>

        {/* Teacher Info */}
        <div className="flex items-center gap-3 mb-6 p-2 bg-gray-50 rounded-xl">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white text-xs shadow-md shadow-indigo-200">
            {course?.teacher?.[0]?.toUpperCase() || "T"}
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-bold leading-none mb-1">
              Instructor
            </p>
            <p className="text-sm font-semibold text-gray-700">
              {course?.teacher || "Instructor"}
            </p>
          </div>
        </div>

        {/* Actions - Dual Button Layout */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            to={`/course/${course._id}`}
            className="flex items-center justify-center py-2.5 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl transition-all active:scale-95"
          >
            Learn More
          </Link>
          <button className="flex items-center justify-center py-2.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-95">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};

const Courses = () => {
  // Search & Scope States
  const [searchText, setSearchText] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [isTitleEnabled, setIsTitleEnabled] = useState(true);
  const [isDescriptionEnabled, setIsDescriptionEnabled] = useState(false);
  const [isScopeOpen, setIsScopeOpen] = useState(false);
  const [finalScope, setFinalScope] = useState("title");

  // Fetching Data with Search Params
  const { allCourse, isLoading } = useCourse(
    `${searchValue}&scope=${finalScope}`,
  );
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

  const handleSearch = (e) => {
    e.preventDefault();

    let currentScope = "";
    if (isTitleEnabled && isDescriptionEnabled) currentScope = "all";
    else if (isTitleEnabled) currentScope = "title";
    else if (isDescriptionEnabled) currentScope = "description";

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
    <section className="py-20 px-4 md:px-8 bg-[#fdfdff] relative overflow-hidden">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-14">
          <SectionHeading
            title="Future-Ready Courses"
            subTitle="Unlock your potential with our expert-led professional paths."
          />
        </div>

        {/* --- Search Bar UI --- */}
        <div className="mb-12 relative max-w-2xl mx-auto">
          <form
            onSubmit={handleSearch}
            className="relative z-30 flex items-center gap-2 bg-white p-2.5 rounded-[22px] shadow-xl shadow-indigo-100/50 border border-gray-100"
          >
            <button
              type="button"
              onClick={() => setIsScopeOpen(!isScopeOpen)}
              className={`p-3 rounded-xl transition-all ${isScopeOpen ? "bg-indigo-50 text-indigo-600" : "bg-gray-50 text-gray-400 hover:text-gray-600"}`}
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
              placeholder={`Search courses by ${finalScope}...`}
              className="flex-1 px-2 py-2 bg-transparent outline-none text-gray-700 font-medium placeholder:text-gray-400"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <button
              type="submit"
              className="bg-indigo-600 text-white px-7 py-2.5 rounded-[16px] text-sm font-bold hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-200"
            >
              Search
            </button>
          </form>

          {/* Dropdown Menu */}
          <div
            className={`absolute left-0 right-0 top-full mt-3 transition-all duration-300 origin-top z-40 ${isScopeOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}`}
          >
            <div className="bg-white p-5 rounded-2xl shadow-2xl border border-gray-100 flex items-center justify-center gap-8">
              {/* Select All */}
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300"
                />
                <span
                  className={`text-xs font-black uppercase tracking-widest ${isAllSelected ? "text-indigo-600" : "text-gray-400"}`}
                >
                  All
                </span>
              </label>

              {/* Title */}
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isTitleEnabled}
                  onChange={() => setIsTitleEnabled(!isTitleEnabled)}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300"
                />
                <span
                  className={`text-xs font-bold ${isTitleEnabled ? "text-indigo-600" : "text-gray-500"}`}
                >
                  Title
                </span>
              </label>

              {/* Description */}
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isDescriptionEnabled}
                  onChange={() =>
                    setIsDescriptionEnabled(!isDescriptionEnabled)
                  }
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300"
                />
                <span
                  className={`text-xs font-bold ${isDescriptionEnabled ? "text-indigo-600" : "text-gray-500"}`}
                >
                  Description
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-8">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-[450px] w-full bg-white rounded-[24px] border border-gray-50 shadow-sm p-5 animate-pulse"
              >
                <div className="w-full h-48 bg-gray-100 rounded-2xl mb-4" />
                <div className="w-3/4 h-6 bg-gray-100 rounded-lg mb-3" />
                <div className="w-full h-12 bg-gray-50 rounded-lg mb-6" />
                <div className="w-full h-24 bg-gray-100 rounded-2xl" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && (!courses || courses.length === 0) && (
          <div className="py-20 text-center bg-white border border-dashed border-gray-200 rounded-[32px]">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-10 h-10 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                ></path>
              </svg>
            </div>
            <p className="text-gray-500 font-semibold text-lg">
              No matching courses found.
            </p>
            <p className="text-gray-400 text-sm">
              Try searching with a different keyword or filter.
            </p>
          </div>
        )}

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {courses?.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
