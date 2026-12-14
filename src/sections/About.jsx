import profilePic from "../assets/profile.jpeg";
import { links, linkProps } from "../data/links";

export default function About() {
  const otherLinks = links.filter(({ href }) => !href.startsWith("mailto:"));
  return (
    <div className="about">
      <div className="about_text">
        <p>
          I grew up in Seville, Spain, where my passion for storytelling first
          began. I've been writing since childhood, which led me to train in
          acting at the Dos Lunas theater school. From there, I dedicated five
          years to formal film and TV education, starting with an arts and
          audiovisuals focus in high school, followed by a two-year vocational
          degree in audiovisual production at EUSA University Centre in Seville,
          and finishing with a specialization year in film directing at
          Filmosofía in Granada.
        </p>
        <p>
          Through internships as well as my own passion project,{" "}
          <a
            className="about_link"
            href="https://www.instagram.com/planoconjuntoprod/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Plano Conjunto Producciones
          </a>{" "}
          I directed, wrote, and edited short films and documentaries.
          Filmmaking taught me how to take an abstract idea on paper, design its
          visual flow and guide a team to bring it to life. Alongside film, I've
          never stopped creating, and sometimes I share my art on {" "}
          <a
            className="about_link"
            href="https://www.instagram.com/subitoartstudio/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Súbito Art Studio
          </a>{" "}
          .
        </p>

        <p>
          In 2022, I moved to Denmark to challenge myself in a new environment.
          Over the next three years, I worked my way up from kitchen staff to
          Restaurant Shift Supervisor and served as a Union Representative for
          3F. Leading shifts and advocating for coworkers in a new country
          taught me how to stay calm under pressure, communicate clearly across
          cultures, solve problems fast, and appreciate how important it is to
          work in organized ways.
        </p>

        <p>
          Looking for a change from the intense pace of hospitality, I noticed
          coding through social media ads. I liked the idea of working from
          home, so I gave learning how to code a chance and I haven't stopped
          learning since that day. Web development became a new way to blend my
          past experiences, combining the visual creativity of filmmaking with
          the practical problem-solving from the kitchen.
        </p>

        <p>
          I started my tech education in 2026. First with Dr. Angela Yu's Web Development
          Bootcamp on Udemy, learning HTML, CSS, JavaScript, Node.js, and
          PostgreSQL. From there, I decided to expand my knowledge on the
          frontend, diving deep into React, Next.js and Vite. Along the way, I built small
          learning projects to practice each step, which you can explore on my <a
            className="about_link"
            href="https://codesandbox.io/u/gss-99"
            target="_blank"
            rel="noopener noreferrer"
          >
            CodeSandbox profile
          </a>
          .
        </p>

        <p className="about_text">
          I am currently looking for a remote role where I can keep growing with
          a great team.
        </p>
        <ul className="contact__links">
          {otherLinks.map(({ label, href }) => (
            <li key={label}>
              <a className="contact__link" {...linkProps(href)}>
                {label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
      <img
        className="profile_picture"
        src={profilePic}
        alt="Gonzalo Salas Sanchez in a professional portrait."
      />
    </div>
  );
}
