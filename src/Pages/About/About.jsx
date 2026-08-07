import SkillCard from "./SkillCard";
import devImage from "../../assets/Images/icon-dev.svg";
import designImage from "../../assets/Images/icon-design.svg";
import AboutIntro from "./AboutIntro";
import "./About.css";

function About() {

    const skills = [
        {
            icon: designImage,
            title: "Web Design",
            text: "The most modern and high-quality design made at a professional level."
        },
        {
            icon: devImage,
            title: "Web Development",
            text:"High-quality development of sites at the professional level."
        },
        {
            icon: designImage,
            title: "Web Design",
            text: "The most modern and high-quality design made at a professional level."
        },
        {
            icon: devImage,
            title: "Web Development",
            text:"High-quality development of sites at the professional level."
        }
    ]

  return (
    <>
      <div className="about-page ">
              <h1 className="about-header">About Me</h1>

              <div className="underline"></div>
              
              <div className="about-content">
                  <AboutIntro />

                  <div className="about-doing">
                      <h2 className="about-doing-text">What I'm doing</h2>
                      <div className="about-skills">
                          {skills.map((skill) => {
                              return (
                                  <SkillCard
                                  key={skill.title}
                                  icon={skill.icon}
                                  title={skill.title}
                                  text={skill.text}
                              />
                              );
                          })}
                      </div>
                  </div>
              </div>
      </div>
    </>
  );
}

export default About;
