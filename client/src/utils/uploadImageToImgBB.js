// utils/uploadImageToImgBB.js
const uploadImageToImgBB = async (imageFile) => {
  const apiKey = "92acc6eb1102ddff15e3c622a5f74947";
  const formData = new FormData();
  formData.append("image", imageFile);

  try {
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    return data.data.display_url;
  } catch (error) {
    console.error("Image upload failed:", error);
    throw error;
  }
};

export default uploadImageToImgBB;