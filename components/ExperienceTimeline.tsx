import Image from "next/image";

type ExperienceEntry = {
  company: string;
  role: string;
  duration: string;
  location: string;
  bullets: string[];
  tech: string[];
  logo?: string;
};

// Tiny blurred placeholder for progressive loading
const BLUR_PLACEHOLDER =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";

// Same logo set as the Skills section (Devicon MIT / Simple Icons CC0 SVGs)
const TECH_LOGOS: Record<string, string> = {
  Go: "/assets/tech/go.svg",
  Java: "/assets/tech/java.png",
  Kotlin: "/assets/tech/kotlin.png",
  Typescript: "/assets/tech/typescript.svg",
  Vue: "/assets/tech/vue.svg",
  Spring: "/assets/tech/spring.svg",
  NextJS: "/assets/tech/nextjs.svg",
  NestJS: "/assets/tech/nestjs.svg",
  "React JS": "/assets/tech/reactjs.png",
  ".NET Core": "/assets/tech/net.png",
  ".NET Entity Framework": "/assets/tech/net.png",
  CodeIgniter: "/assets/tech/codeigniter.svg",
  "Drizzle-ORM": "/assets/tech/drizzle.svg",
  PostgreSQL: "/assets/tech/postgre.png",
  "Oracle DB": "/assets/tech/oracle.png",
  "SQL Server": "/assets/tech/sqlserver.svg",
  "Cosmos DB": "/assets/tech/cosmosdb.svg",
  Redis: "/assets/tech/redis.svg",
  Elasticsearch: "/assets/tech/elasticsearch.svg",
  Kibana: "/assets/tech/kibana.svg",
  Kafka: "/assets/tech/kafka.svg",
  RabbitMQ: "/assets/tech/rabbitmq.svg",
  Docker: "/assets/tech/docker.svg",
  "Azure Function": "/assets/tech/azure.svg",
  "Azure DevOps": "/assets/tech/azuredevops.svg",
  "Red Hat OpenShift": "/assets/tech/openshift.svg",
  JumpServer: "/assets/tech/jumpserver.png",
  Jest: "/assets/tech/jest.svg",
  GitHub: "/assets/tech/github.svg",
  BitBucket: "/assets/tech/bitbucket.svg",
  Gitlab: "/assets/tech/gitlab.svg",
  Jira: "/assets/tech/jira.svg",
  Confluence: "/assets/tech/confluence.svg",
  ClickUp: "/assets/tech/clickup.svg",
};

const experiences: ExperienceEntry[] = [
  {
    company: "Bank Neo Commerce",
    role: "Software Engineer",
    duration: "08/2026 - Present",
    location: "Jakarta",
    logo: "/assets/logos/neobank.jpg",
    bullets: [
      "Design, develop, and maintain banking applications and APIs",
      "Analyze requirements, troubleshoot bugs, and improve application performance and reliability",
      "Collaborate with developers, product managers, system analysts, designers, and QA",
      "Write clean, documented code and participate in code reviews",
    ],
    tech: [
      "Java",
      "Vue",
      "Spring",
      "Kafka",
      "Elasticsearch",
      "Kibana",
      "JumpServer",
    ],
  },
  {
    company: "CIMB NIAGA",
    role: "IT Developer (Full Stack Engineer)",
    duration: "02/2025 - 08/2026",
    location: "Tangerang",
    logo: "/assets/logos/cimb.png",
    bullets: [
      "Designed and implemented new features for the OCTO Connect project",
      "Collaborated cross-functionally with multiple teams",
      "Developed comprehensive unit tests and engineering specifications",
    ],
    tech: [
      "Go",
      "Java",
      "NextJS",
      "Redis",
      "PostgreSQL",
      "BitBucket",
      "Jira",
      "Confluence",
      "Red Hat OpenShift",
    ],
  },
  {
    company: "Vokraf",
    role: "Lead Backend Engineer",
    duration: "09/2024 - 12/2024",
    location: "Jakarta",
    logo: "/assets/logos/vokraf.png",
    bullets: [
      "Collaborate effectively with cross-functional teams for strategic business decision-making",
      "Provide leadership and guidance on code architecture",
      "Conduct thorough reviews of backend code authored by peers",
    ],
    tech: [],
  },
  {
    company: "Vokraf",
    role: "Backend Engineer",
    duration: "04/2024 - 09/2024",
    location: "Jakarta",
    logo: "/assets/logos/vokraf.png",
    bullets: [
      "Revamped the existing API into a microservice architecture",
      "Documented API specifications and microservice interactions using ClickUp",
      "Added unit testing for all microservices using Jest",
    ],
    tech: [
      "NestJS",
      "Typescript",
      "Drizzle-ORM",
      "PostgreSQL",
      "Unit Testing",
      "Jest",
      "Kafka",
      "RabbitMQ",
      "Docker",
      "ClickUp",
      "GitHub",
    ],
  },
  {
    company: "BINUS GROUP",
    role: "Full Stack Engineer",
    duration: "02/2022 - 02/2024",
    location: "Jakarta",
    logo: "/assets/logos/binus.png",
    bullets: [
      "Develop, Enhance, and Maintain multiple learning management system projects",
      "Help external teams configure, deploy, and implement changes from dev to production",
    ],
    tech: [
      ".NET Core",
      "React JS",
      "Cosmos DB",
      "Azure Function",
      "Azure DevOps",
      "CodeIgniter",
      "SQL Server",
      "Java",
      "Kotlin",
    ],
  },
  {
    company: "Bali Cipta Innovator",
    role: "Backend Engineer",
    duration: "02/2021 - 08/2021",
    location: "Jakarta",
    logo: "/assets/logos/bci-2.png",
    bullets: [
      "Design and implemented Restful API, improving data accessibility and integration",
      "Implemented schedulers from the database to automatically insert daily production",
    ],
    tech: [".NET Entity Framework", "Oracle DB", "Gitlab"],
  },
];

function TechBadge({ name }: { name: string }) {
  const logo = TECH_LOGOS[name];
  return (
    <span className="pixel-tech-badge">
      {logo && (
        <Image
          src={logo}
          alt={name}
          width={16}
          height={16}
          // Upscale small PNGs crisply; SVGs stay smooth
          style={logo.endsWith(".png") ? { imageRendering: "pixelated" } : undefined}
          loading="lazy"
          placeholder="blur"
          blurDataURL={BLUR_PLACEHOLDER}
          quality={75}
        />
      )}
      {name}
    </span>
  );
}

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="pixel-experience" aria-label="Experience">
      <h2 className="pixel-heading pixel-heading-responsive">EXPERIENCE</h2>

      {experiences.map((exp) => (
        <div key={`${exp.company}-${exp.duration}`} className="pixel-timeline-entry pixel-panel">
          <div className="pixel-timeline-header">
            <span className="pixel-timeline-company pixel-heading">
              {exp.logo && (
                <Image
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  width={32}
                  height={32}
                  className="pixel-timeline-logo"
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={BLUR_PLACEHOLDER}
                  quality={80}
                />
              )}
              {exp.company}
            </span>
            <span className="pixel-timeline-duration pixel-body-text">
              {exp.duration}
            </span>
          </div>
          <div className="pixel-timeline-role pixel-body-text">{exp.role}</div>
          <div className="pixel-timeline-location pixel-body-text">
            {exp.location}
          </div>
          <ul className="pixel-timeline-bullets">
            {exp.bullets.map((bullet, i) => (
              <li key={i} className="pixel-body-text">
                {bullet}
              </li>
            ))}
          </ul>
          {exp.tech.length > 0 && (
            <div className="pixel-tech-badges">
              {exp.tech.map((t) => (
                <TechBadge key={t} name={t} />
              ))}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
