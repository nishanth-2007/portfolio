import TimeLine from "../../components/TimeLine/TimeLine";
import "./Resume.css"

function Education() {
  const educationData = [
    {
      title: "B.Tech in Computer Science",
      period: "2024-2028",
      institution: "MVGR College Of Engineering",
      description:
        "Currently pursuing B.Tech in Computer Science and Engineering.",
      percentage: "CGPA: 8.07/10",
    },
    {
      title: "Intermediate",
      period: "2022-2024",
      institution: "Tirumala Junior College",
      percentage: "Percentage: 98%",
    },
    {
      title: "SSC",
      period: "2021-2022",
      institution: "Catherine High School",
      percentage: "Percentage: 92%",
    },
  ];
  return (
    <>
      <div className="education">

                <TimeLine
                    title="Education"
                    items={educationData}
                />   
           
      </div>
    </>
  );
}

export default Education;
