export default function ProjectList({ projects }) {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <img
          key={index}
          className="project-list__item"
          src={project.img}
          alt={project.category}
        />
      ))}
    </div>
  );
}
