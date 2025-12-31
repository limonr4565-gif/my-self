
export default function ImageUpload() {
  const uploadImage = async (e: any) => {
    const formData = new FormData();
    formData.append("image", e.target.files[0]);
    await fetch("http://localhost:5000/upload", {
      method: "POST",
      body: formData,
    });
  };

  return <input type="file" onChange={uploadImage} />;
}
