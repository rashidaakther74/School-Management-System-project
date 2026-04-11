import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import DashboardHeading from "../shared/DashboardHeading";
import uploadImageToImgBB from "../../../utils/uploadImageToImgBB";
import useCreateCourse from "../../../hooks/useCreateCourse";

const CATEGORIES = ["Science", "Arts", "Commerce", "Technology", "Language", "Other"];

const AddCourse = () => {
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const { createCourse, isPending } = useCreateCourse();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleAddCourse = async (data) => {
    try {
      console.log(data)
      console.log(data.thumbnail[0])

      const thumbnailFile = data.thumbnail[0];
      const thumbnailURL = await uploadImageToImgBB(thumbnailFile);
      console.log(thumbnailURL)
    
      createCourse(
        {
          title: data.title,
          description: data.description,
          teacher: data.teacher,
          category: data.category,
          thumbnail: thumbnailURL,
          course_fee: Number(data.course_fee),
        },
        {
          onSuccess: () => {
            toast.success("Course created successfully!");
            reset();
            setThumbnailPreview(null);
          },
          onError: () => toast.error("Something went wrong. Please try again."),
        }
      );
    } catch (error) {
      console.log(error)
      toast.error("Failed to upload image. Check your API key.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/30 p-4 md:p-8">
      <DashboardHeading 
        title="Add New Course" 
        subTitle="Fill up the information to publish a new course" 
      />

      <div className="max-w-4xl mx-auto mt-10">
        <form 
          onSubmit={handleSubmit(handleAddCourse)} 
          className="bg-white border border-gray-100 shadow-2xl rounded-3xl p-6 md:p-12 space-y-8"
        >
          {/* Course Title */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-wide ml-1">
              Course Title
            </label>
            <input
              {...register("title", { required: "Title is required" })}
              type="text"
              placeholder="e.g. Full Stack Web Development"
              className="w-full bg-gray-50 border-none ring-1 ring-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-600 transition-all outline-none text-gray-800"
            />
            {errors.title && <p className="text-red-500 text-xs mt-1 font-medium">{errors.title.message}</p>}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-wide ml-1">
              Course Description
            </label>
            <textarea
              {...register("description", { required: "Description is required" })}
              rows="5"
              placeholder="Provide a detailed overview of the course content..."
              className="w-full bg-gray-50 border-none ring-1 ring-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-600 transition-all outline-none text-gray-800"
            />
            {errors.description && <p className="text-red-500 text-xs mt-1 font-medium">{errors.description.message}</p>}
          </div>

          {/* Teacher & Category Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide ml-1">
                Instructor Name
              </label>
              <input
                {...register("teacher", { required: "Teacher name is required" })}
                type="text"
                placeholder="Name of the instructor"
                className="w-full bg-gray-50 border-none ring-1 ring-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-600 transition-all outline-none text-gray-800"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wide ml-1">
                Course Category
              </label>
              <select
                {...register("category", { required: "Category is required" })}
                className="w-full bg-gray-50 border-none ring-1 ring-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-600 transition-all outline-none appearance-none text-gray-800 cursor-pointer"
              >
                <option value="">Select Category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Fee & Thumbnail Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide ml-1">
                  Course Fee ($)
                </label>
                <input
                  {...register("course_fee", { 
                    required: "Fee is required", 
                    min: { value: 0, message: "Fee cannot be negative" } 
                  })}
                  type="number"
                  placeholder="0.00"
                  className="w-full bg-gray-50 border-none ring-1 ring-gray-200 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-600 transition-all outline-none text-gray-800"
                />
                {errors.course_fee && <p className="text-red-500 text-xs mt-1 font-medium">{errors.course_fee.message}</p>}
             </div>

             <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide ml-1">
                  Thumbnail Image
                </label>
                <div className="relative border-2 border-dashed border-indigo-100 rounded-2xl p-3 hover:bg-indigo-50 transition-all group">
                  <input
                    {...register("thumbnail", { required: "Thumbnail is required" })}
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) setThumbnailPreview(URL.createObjectURL(file));
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="text-center py-1">
                    <p className="text-sm text-indigo-500 font-semibold group-hover:scale-105 transition-transform">
                      {thumbnailPreview ? "Change Photo" : "Choose Course Image"}
                    </p>
                  </div>
                </div>
             </div>
          </div>

          {/* Preview Section */}
          {thumbnailPreview && (
            <div className="mt-4 animate-in fade-in zoom-in duration-300">
              <p className="text-xs font-bold text-gray-400 uppercase mb-2 ml-1">Preview Image</p>
              <div className="relative w-full h-56 overflow-hidden rounded-3xl shadow-inner border border-gray-100">
                <img 
                  src={thumbnailPreview} 
                  alt="Preview" 
                  className="w-full h-full object-cover shadow-lg" 
                />
              </div>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-5 rounded-2xl shadow-xl shadow-indigo-100 transition-all active:scale-[0.97] disabled:bg-gray-300 flex items-center justify-center gap-3 text-lg"
            >
              {isPending ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Uploading Course...
                </>
              ) : (
                "Publish Course"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCourse;