const projects = [
  {
    emoji: "🍽",
    title: "Meals on Wheels",
    description: "Food Truck serving Indian Cusine",
    link: "https://smitaisverige.github.io/mealsonwheels/"
  },
  {
    emoji: "🎯",
    title: "Trivia Quiz Game",
    description: "Interactive quiz game built with JavaScript",
    link: "https://trivia-game-lyart-phi.vercel.app/"
  },
  {
    emoji: "🦘",
    title: "Australia Zoo",
    description: "Responsive website showcasing wildlife attractions",
    link: "https://australia-zoo-self.vercel.app/"
  },
  {
    emoji: "📊",
    title: "Insurance Underwriting Workflow Analysis",
    description: "End-to-end process analysis and optimization"
  },
  {
    emoji: "🧠",
    title: "Rule Engine Concept for Policy Systems",
    description: "Business rule design for underwriting automation"
  },
  {
    emoji: "💻",
    title: "Process design for HNI Prelogin",
    description: "Process rule design for underwriting"
  }
];


const resume = {
  profile:
    "Doctor turned medical underwriter transitioning into full stack development, with strong expertise in healthcare, insurance, and systems thinking.",

  experience: [
    {
      title: "Full Stack Developer Student | Future Games Stockholm",
      details: [
        "Building responsive websites using HTML, CSS, and JavaScript",
        "Learning modern frontend and backend development workflows"
      ]
    },
    {
      title: "Manager - Underwriting | ICICI Prudential Life Insurance",
      details: [
        "Medical and financial risk assessment for life insurance proposals",
        "Process re-engineering and underwriting analytics",
        "Collaboration with actuarial and technology teams",
        "Automation initiatives in underwriting systems"
      ]
    },
    {
      title: "Process Analyst | Birla Sun Life Insurance",
      details: [
        "Process optimization through data analysis",
        "Data migration activities for large transformation programs",
        "Underwriting and reinsurance process definition"
      ]
    },
    {
      title: "Underwriting Analyst | HDFC Life Insurance",
      details: [
        "Led underwriting data analytics and regulatory reporting",
        "Test lead for new product launches",
        "Test strategy lead for enterprise data warehouse migration",
        "Trainer for underwriting, financial risk, and data reporting",
        "Lead underwriter for new business and policy revivals",
        "Designed rule-based automation for underwriting products"
      ]
    }
  ],

  education: [
    "Full Stack Developer - Future Games Stockholm (2025-2027)"
  ]
};

function renderProjects() {
  const section = document.getElementById("projects-section");
  if (!section) return;

  const grid = document.createElement("ul");
  grid.className = "projects-grid";
  grid.setAttribute("role", "list");

  projects.forEach(project => {
    const card = document.createElement("li");
    card.className = "project-card";

    /* Emoji */
    const emoji = document.createElement("div");
    emoji.className = "project-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = project.emoji;

    /* Title (link only if URL exists) */
    let titleElement;

    if (project.link) {
      titleElement = document.createElement("a");
      titleElement.href = project.link;
      titleElement.target = "_blank";
      titleElement.rel = "noopener noreferrer";
      titleElement.setAttribute(
        "aria-label",
        `${project.title} (opens in a new tab)`
      );
    } else {
      titleElement = document.createElement("span");
    }

    titleElement.className = "project-title";
    titleElement.textContent = project.title;

    /* Description */
    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description;

    /* Assemble card */
    card.appendChild(emoji);
    card.appendChild(titleElement);
    card.appendChild(description);

    grid.appendChild(card);
  });

  section.appendChild(grid);
}

function renderResume() {
  const section = document.getElementById("resume-section");
  if (!section) return;

  const profileHeading = document.createElement("h3");
  profileHeading.textContent = "Profile";
  section.appendChild(profileHeading);

  const profileText = document.createElement("p");
  profileText.textContent = resume.profile;
  section.appendChild(profileText);

  const experienceHeading = document.createElement("h3");
  experienceHeading.textContent = "Experience";
  section.appendChild(experienceHeading);

  resume.experience.forEach(role => {
    const roleTitle = document.createElement("h4");
    roleTitle.textContent = role.title;
    section.appendChild(roleTitle);

    const list = document.createElement("ul");

    role.details.forEach(detail => {
      const li = document.createElement("li");
      li.textContent = detail;
      list.appendChild(li);
    });

    section.appendChild(list);
  });

  const educationHeading = document.createElement("h3");
  educationHeading.textContent = "Education";
  section.appendChild(educationHeading);

  const educationList = document.createElement("ul");

  resume.education.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    educationList.appendChild(li);
  });

  section.appendChild(educationList);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderResume();
});