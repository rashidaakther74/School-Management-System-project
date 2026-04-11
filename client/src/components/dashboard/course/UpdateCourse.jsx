import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import useAxios from "../../../hooks/useAxios";
import toast from "react-hot-toast";

const UpdateCourse = () => {
  const { id } = useParams();
  const { axiosSecure } = useAxios();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await axiosSecure.get(`/course/find/${id}`);
        setCourse(res.data.data);
        setLoading(false);
      } catch (err) {
        toast.error("Failed to fetch course data");
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id, axiosSecure]);


  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;

    const updatedInfo = {
      title: form.title.value,
      category: form.category.value,
      course_fee: form.course_fee.value,
      description: form.description.value,
      teacher: form.teacher.value,
      thumbnail: form.thumbnail.value,
    };

    try {
      const res = await axiosSecure.put(`/course/update/${id}`, updatedInfo);
      
      if (res.data.statusCode === 200) {
        toast.success("Course updated successfully!");
       
        setCourse(res.data.data);
      }
    } catch (error) {
      toast.error("Update failed! Please try again.");
      console.error("Update Error:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <p className="text-xl font-bold text-indigo-600 animate-pulse">Loading Course Data...</p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      <div className="bg-white rounded-[32px] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 p-8 text-white">
          <h2 className="text-2xl font-bold">Update Course</h2>
          <p className="text-indigo-100 text-sm mt-1">Modify the details of your course below.</p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleUpdate} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Course Title */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Course Title</label>
            <input
              type="text"
              name="title"
              defaultValue={course?.title}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium text-gray-700"
              placeholder="e.g. Advanced Web Development"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Category</label>
            <input
              type="text"
              name="category"
              defaultValue={course?.category}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium text-gray-700"
              required
            />
          </div>

          {/* Course Fee */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Fee ($)</label>
            <input
              type="number"
              name="course_fee"
              defaultValue={course?.course_fee}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium text-gray-700"
              required
            />
          </div>

          {/* Instructor */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Instructor</label>
            <input
              type="text"
              name="teacher"
              defaultValue={course?.teacher}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium text-gray-700"
            />
          </div>

          {/* Thumbnail URL */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Thumbnail Link</label>
            <input
              type="text"
              name="thumbnail"
              defaultValue={course?.thumbnail}
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium text-gray-700"
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">Description</label>
            <textarea
              name="description"
              defaultValue={course?.description}
              rows="4"
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-indigo-500 focus:bg-white outline-none transition-all font-medium text-gray-700 resize-none"
            ></textarea>
          </div>

          {/* Action Buttons */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-indigo-100 active:scale-[0.98]"
            >
              Update Course Now
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard/notice")}
              className="px-8 py-4 bg-gray-100 text-gray-500 font-bold rounded-2xl hover:bg-gray-200 transition-all"
            >
              Back to List
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateCourse;