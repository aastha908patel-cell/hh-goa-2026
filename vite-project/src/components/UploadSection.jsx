function UploadSection({ onImageUpload }) {
  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      onImageUpload(file);
    }
  };

  return (
    <div className="upload-section">
      <label htmlFor="imageUpload" className="upload-box">

        <div className="upload-icon">📸</div>

        <h3>Upload Your Photo</h3>

        <p>JPG, PNG or JPEG</p>

        <span className="upload-btn">
          Choose Image
        </span>

      </label>

      <input
        id="imageUpload"
        type="file"
        accept="image/*"
        onChange={handleChange}
        hidden
      />
    </div>
  );
}

export default UploadSection;