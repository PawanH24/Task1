import Show from "./components/showcase";

export default function App() {
  return (
    <div className="m-5 max-w-[87rem] mx-auto">
      <div className="flex flex-col sm:flex-row sm:justify-start sm:items-start gap-2 mt-20 ml-8">
        <div className="sm:w-1/2">
          <p className="text-gray-700 mb-2">Your SkillShikshya Journey</p>
          <h2 className="text-3xl font-bold">
            <span className="text-green-600">Step</span> In.{" "}
            <span className="text-green-600">Skill</span> Up.{" "}
            <span className="text-green-600">Stand</span> Out. 🚀
          </h2>
        </div>
      </div>
      <Show />
    </div>
  );
}
