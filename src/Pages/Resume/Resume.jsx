import Education from "./Education";
import Experience from "./Experience";
import MySkills from "./MySkills";
import "./Resume.css";

function Resume() {
  return (
    <>
      <div className="resume-content">
        <div className="resume-header">
          <h1>Resume</h1>
          <div className="resume-actions">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="download-resume"
            >
              View Resume
            </a>
            <a
              href="/resume.pdf"
              download="Godasu_Nishanth_Resume.pdf"
              className="download-resume"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="underline"></div>

        <Education />

        <Experience />

        <MySkills />
      </div>
    </>
  );
}

export default Resume;
