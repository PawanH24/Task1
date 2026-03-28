export default function Card({
  title,
  summary,
  description,
  image,
  color,
  x,
  y,
  reverse = false,
}) {
  return (
    <div className="card" style={{ backgroundColor: color }}>
      <img
        src={image}
        alt="img1"
        className="shape"
        style={{
          transform: `translate(${x}%, ${y}%)`,
          left: reverse ? "auto" : 0,
          right: reverse ? 0 : "auto",
        }}
      />
      <div
        className={`text-container ${reverse ? "text-container-reverse" : ""}`}
      >
        <div className="mb-[1rem]">
          <h1>{title}</h1>
          <h2>{summary}</h2>
        </div>
        <p>{description}</p>
      </div>
    </div>
  );
}
