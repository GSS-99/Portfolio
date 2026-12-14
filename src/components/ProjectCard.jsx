export default function ProjectCard({ title, description, techStack, image, link, link2 }) {
  return (
    <article className="project">
      <div className="project__image">
        {image && <img src={image} alt={`Screenshot of ${title}`} />}
      </div>

      <div className="project__card">
        <h2 className="project__title">{title}</h2>
        <p className="project__description">{description}</p>
        <p className="project__description">{techStack}</p>
        <a
          className="project__details"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit website
        </a>
        <a
          className="project__details"
          href={link2}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit repository
        </a>
      </div>
    </article>
  )
}
