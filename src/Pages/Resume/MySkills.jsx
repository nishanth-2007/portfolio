import "./MySkills.css";

function MySkills() {
  const skillsData = [
    {
      title: "Front End",
      skills: ["HTML", "CSS", "JavaScript", "ReactJS"],
    },
    {
      title: "Programming",
      skills: ["Java", "Data Structures and Algorithms", "LeetCode"],
    },
    {
      title: "Back End",
      skills: ["Node.js", "Express.js", "MongoDB"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code"],
    },
  ];

  return (
    <div className="skills-page">
      <h2 className="skills-title">My Skills</h2>

      <div className="skills">
        {skillsData.map((category) => (
          <div className="skill-category" key={category.title}>
            <h3>{category.title}</h3>

            <ul className="skill-items">
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MySkills;
