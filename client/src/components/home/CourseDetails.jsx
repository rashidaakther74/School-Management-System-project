import React from "react";
import { Link, useParams } from "react-router";
import useFindSingleCourse from "../../hooks/useFindSingleCourse";
import Loading from "./Loading";
import {
  User,
  BookOpen,
  DollarSign,
  ArrowLeft,
  CheckCircle2,
  Globe,
  Clock,
  ShieldCheck,
} from "lucide-react";

const CourseDetails = () => {
  const params = useParams();
  const courseId = params.id;
  const { course, isLoading } = useFindSingleCourse(courseId);
  const courseData = course?.data;

  if (isLoading) return <Loading />;

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans pb-20">
      {/* Top Banner Decoration */}
      <div className="h-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link
            to="/courses"
            className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-all group bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100"
          >
            <ArrowLeft
              size={16}
              className="mr-2 group-hover:-translate-x-1 transition-transform"
            />
            Back to Catalog
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-8">
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                  {courseData?.category}
                </span>
                <div className="flex items-center text-sm font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                  <Clock size={14} className="mr-1.5" />
                  Self-paced Learning
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-[1.1] tracking-tight">
                {courseData?.title}
              </h1>

              <div className="flex items-center gap-4 border-b border-slate-200 pb-8">
                <div className="flex items-center bg-white p-2 pr-5 rounded-2xl shadow-sm border border-slate-100">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 mr-3 flex items-center justify-center text-white font-black shadow-inner">
                    {courseData?.teacher?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-slate-400 leading-none mb-1">
                      Instructor
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      {courseData?.teacher}
                    </p>
                  </div>
                </div>
              </div>
            </header>

            <div className="space-y-12">
              {/* Image without Video Overlay */}
              <div className="relative rounded-[32px] overflow-hidden border-4 border-white shadow-2xl shadow-slate-200 group">
                <img
                  src={courseData?.thumbnail}
                  alt={courseData?.title}
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Description Section */}
              <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                  <BookOpen className="text-indigo-600" /> About this course
                </h2>
                <div className="text-slate-600 leading-relaxed text-lg whitespace-pre-line font-medium prose prose-slate max-w-none">
                  {courseData?.description}
                </div>
              </section>

              {/* Specs Grid */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 rounded-[24px] border border-slate-100 bg-white shadow-sm flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-black">
                      Department
                    </p>
                    <p className="text-slate-900 font-bold">
                      {courseData?.category}
                    </p>
                  </div>
                </div>
                <div className="p-6 rounded-[24px] border border-slate-100 bg-white shadow-sm flex items-center gap-4">
                  <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
                    <Globe size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-black">
                      Language
                    </p>
                    <p className="text-slate-900 font-bold">English (US)</p>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Sidebar - Sticky Action Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-8 rounded-[32px] border border-slate-100 bg-white p-8 shadow-2xl shadow-indigo-100/50 overflow-hidden">
              {/* Price Tag Decoration */}
              <div className="absolute top-0 right-0 bg-indigo-600 text-white px-6 py-2 rounded-bl-2xl text-xs font-black uppercase tracking-tighter">
                Limited Offer
              </div>

              <div className="mb-8">
                <p className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">
                  Course Investment
                </p>
                <div className="flex items-baseline text-5xl font-black text-slate-900">
                  <span className="text-2xl mr-1 text-indigo-600">$</span>
                  <span>{courseData?.course_fee}</span>
                </div>
              </div>

              <button className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-4 rounded-2xl transition-all duration-300 mb-4 text-lg shadow-xl shadow-slate-200 active:scale-95">
                Enroll Now
              </button>

              <div className="flex items-center justify-center gap-2 mb-8">
                <ShieldCheck size={14} className="text-emerald-500" />
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                  Safe & Secure Checkout
                </p>
              </div>

              <div className="space-y-5 border-t border-slate-50 pt-8">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-[0.2em]">
                  Premium Features:
                </h4>
                <ul className="space-y-4">
                  {[
                    "Lifetime access to materials",
                    "Certificate of completion",
                    "100% Online & Mobile friendly",
                    "Quizzes & Assignments",
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm font-bold text-slate-600"
                    >
                      <div className="mr-3 bg-emerald-500 rounded-full p-0.5">
                        <CheckCircle2 size={14} className="text-white" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full mt-10 py-3 text-xs font-black text-slate-400 hover:text-indigo-600 transition-all uppercase tracking-widest border-2 border-slate-50 hover:border-indigo-50 rounded-2xl">
                Share Course
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
