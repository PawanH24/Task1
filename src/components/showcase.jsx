import Card from "./card";
import img1 from "../assets/card2.png";
import img2 from "../assets/card1.png";
import img3 from "../assets/card3.png";
import img4 from "../assets/card4.png";

export default function Show() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 p-10 max-w-[87rem] justify-self-center">
      <Card
        title="Start with Clarity"
        summary="Step into a better Learning path."
        description="Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. wether you're a beginner or upskilling, we have a path tailored to your growth."
        image={img1}
        color="#f87171"
        x="-20"
        y="15"
      />

      <Card
        title="Start with Clarity"
        summary="Step into a better Learning path"
        description="Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. wether you're a beginner or upskilling, we have a path tailored to your growth."
        image={img2}
        color="#5492A0"
        reverse="true"
        x="5"
        y="20"
      />
      <Card
        title="Get Mentored & Supported"
        summary="You're not learning alone."
        description="Stuck or need feedback? SkillShikya's community of mentors and learners has your back with live support, interactive discussions, and expert insights. You're never on your own."
        image={img3}
        color="#6C64A8"
        x="-20"
        y="25"
      />
      <Card
        title="Start with Clarity"
        summary="Step into a better Learning path"
        description="Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. wether you're a beginner or upskilling, we have a path tailored to your growth."
        image={img4}
        color="#A88964"
        reverse="true"
        x="15"
        y="23"
      />
    </div>
  );
}
