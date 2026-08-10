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
                    <a
                        href=""
                        download="Godasu_Nishanth_Resume.pdf"
                        className="download-resume"
                    >
                        Download Resume
                    </a>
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