import "./PersonalContent.css"
// import avatar from "../../assets/Images/my-avatar.png"
import photo from "../../assets/Images/passport photo.jpeg"

function PersonalContent() {
  return (
    <>
      <div className="personal-content">
        <div className="profile-img">
          <img src={photo} alt="Godasu Nishanth" />
        </div>
        <div className="profile-name">
          <h2 className="name">Godasu Nishanth</h2>
        
          <p className="name-title">Web developer</p>
        </div>
      </div>
    </>
  );
}

export default PersonalContent;
