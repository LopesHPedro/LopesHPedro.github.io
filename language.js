const translations = {
  "pt-BR": {
    description: "Pedro H. Lopes — estudante de Sistemas de Informação na UNIFEI.",
    pageTitle: "Pedro H. Lopes | Portfólio",
    languageLabel: "Idioma",
    portraitAlt: "Retrato de Pedro H. Lopes",
    profileRole: "Desenvolvimento e engenharia de software",
    experienceAction: "Ver experiência",
    aboutHeading: "Sobre",
    aboutText: "Estudo Sistemas de Informação na UNIFEI e gosto de explorar como a IA pode ajudar no desenvolvimento de software.",
    aboutNow: "Na graduação, trabalho em um projeto que explora como usar elementos de jogos no ensino.",
    experienceHeading: "Experiência",
    experienceTitle: "Gamificação da disciplina de Gestão do Conhecimento",
    startDate: "set. de 2025",
    present: "atual",
    experienceText: "Trabalho em um software para gamificar a disciplina de Gestão do Conhecimento com apoio de IA.",
    projectsHeading: "Projetos",
    devLabText: "Projetos feitos com código gerado por IA.",
    progressText: "Uso este aplicativo offline para Linux para planejar estudos e acompanhar treinos, alimentação e hábitos.",
    pulseText: "Monitor leve para a barra superior do GNOME. O painel em estilo terminal mostra CPU, memória, bateria e rede em tempo real.",
    codeWorkshopText: "Projetos e exercícios que programo para aprender e praticar desenvolvimento de software.",
    fullStackPracticeText: "Pratico desenvolvimento web com os exercícios do curso.",
    githubRepository: "Repositório no GitHub",
    courseLink: "Curso oficial",
    projectLink: "Ver o código deste portfólio no GitHub",
    educationHeading: "Formação",
    educationTitle: "Sistemas de Informação",
    university: "UNIFEI — Universidade Federal de Itajubá",
    educationSince: "Desde",
    skillsHeading: "Competências",
    backend: "Backend e banco de dados",
    tooling: "Ferramentas de build",
    coursesHeading: "Cursos e certificações",
    helsinki: "Universidade de Helsinque",
    courseStatus: "Curso em andamento",
    courseText: "Desenvolvimento web moderno com JavaScript, incluindo React e Node.js.",
    socialLabel: "Redes sociais",
  },
  es: {
    description: "Pedro H. Lopes — estudiante de Sistemas de Información en la UNIFEI.",
    pageTitle: "Pedro H. Lopes | Portafolio",
    languageLabel: "Idioma",
    portraitAlt: "Retrato de Pedro H. Lopes",
    profileRole: "Desarrollo e ingeniería de software",
    experienceAction: "Ver experiencia",
    aboutHeading: "Sobre mí",
    aboutText: "Estudio Sistemas de Información en la UNIFEI y me gusta explorar cómo la IA puede ayudar a desarrollar software.",
    aboutNow: "En la universidad trabajo en un proyecto que explora cómo usar elementos de juego en la enseñanza.",
    experienceHeading: "Experiencia",
    experienceTitle: "Gamificación de la asignatura de Gestión del Conocimiento",
    startDate: "sept. de 2025",
    present: "actualidad",
    experienceText: "Trabajo en un software que gamifica la asignatura de Gestión del Conocimiento con ayuda de IA.",
    projectsHeading: "Proyectos",
    devLabText: "Proyectos creados con código generado por IA.",
    progressText: "Uso esta aplicación sin conexión para Linux para planificar el estudio y registrar entrenamientos, comidas y hábitos.",
    pulseText: "Monitor ligero para la barra superior de GNOME. Su panel con estilo de terminal muestra CPU, memoria, batería y actividad de red en tiempo real.",
    codeWorkshopText: "Proyectos y ejercicios que programo para aprender y practicar el desarrollo de software.",
    fullStackPracticeText: "Practico desarrollo web con los ejercicios del curso.",
    githubRepository: "Repositorio en GitHub",
    courseLink: "Curso oficial",
    projectLink: "Ver el código de este portafolio en GitHub",
    educationHeading: "Formación",
    educationTitle: "Sistemas de Información",
    university: "UNIFEI — Universidad Federal de Itajubá",
    educationSince: "Desde",
    skillsHeading: "Habilidades",
    backend: "Backend y base de datos",
    tooling: "Herramientas de compilación",
    coursesHeading: "Cursos y certificaciones",
    helsinki: "Universidad de Helsinki",
    courseStatus: "Curso en progreso",
    courseText: "Desarrollo web moderno con JavaScript, incluyendo React y Node.js.",
    socialLabel: "Redes sociales",
  },
};

const storageKey = "portfolio-language";
const selector = document.querySelector("#language");
const copy = [...document.querySelectorAll("[data-copy]")].map((element) => {
  const attribute = element.dataset.copyAttribute;
  return {
    element,
    attribute,
    english: attribute ? element.getAttribute(attribute) : element.textContent,
  };
});

function setLanguage(language) {
  const messages = translations[language];
  for (const { element, attribute, english } of copy) {
    const text = messages?.[element.dataset.copy] ?? english;
    if (attribute) {
      element.setAttribute(attribute, text);
    } else {
      element.textContent = text;
    }
  }

  document.documentElement.lang = language;
  selector.value = language;
}

let preference;
try {
  preference = localStorage.getItem(storageKey);
} catch {
  // The selector still works if the browser blocks storage.
}

setLanguage(Object.hasOwn(translations, preference) ? preference : "en");
selector.closest("label").hidden = false;

selector.addEventListener("change", () => {
  setLanguage(selector.value);
  try {
    localStorage.setItem(storageKey, selector.value);
  } catch {
    // Keep the selected language for the current page.
  }
});
