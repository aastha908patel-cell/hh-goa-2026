function PreviewCard({ image, name, role, github, linkedin }) {
  return (
    <div className="preview-card">

      <div className="builder-card">

        {/* Decorative Elements */}
        <div className="sun"></div>
        <div className="wave wave1"></div>
        <div className="wave wave2"></div>

        <div className="palm-left">🌴</div>
        <div className="palm-right">🌴</div>
        <div className="plane">✈️</div>

        {/* Header */}
        <div className="card-header">
          <h2>HACKER HOUSE GOA 2026</h2>
          <p>BUILD • SHIP • EXPLORE</p>
        </div>

        {/* Photo */}
        <div className="photo-area">
          {image ? (
            <img
              src={image}
              alt="User"
              className="user-photo"
            />
          ) : (
            <div className="photo-placeholder">
              Upload
              <br />
              Photo
            </div>
          )}
        </div>

        {/* Details */}
        <div className="card-info">

          <h3>{name || "Your Name"}</h3>

          <p>💻 {role || "Frontend Developer"}</p>

          <p>🐙 {github || "github_username"}</p>

          <p>💼 {linkedin || "linkedin_username"}</p>

          <p>📍 Goa, India</p>

          <p>🏆 Hacker House Builder</p>

        </div>

        {/* Footer */}
        <div className="card-footer">
          #HHGoa2026 • Built with ❤️
        </div>

      </div>

    </div>
  );
}

export default PreviewCard;