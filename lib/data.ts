
export const portfolioData = {
  pt: {
    nav: {
      about: "Sobre",
      experience: "Experiência",
      projects: "Projetos",
      education: "Educação",
      certificates: "Certificados",
      contact: "Contato",
    },
    hero: {
      name: "Lucas Henrique",
      role: "Engenheiro de Software",
      subRole: "Analista de Suporte Técnico no LuizaLabs",
      location: "Franca - São Paulo",
      description: "Foco em desenvolvimento back-end e automação.",
      techs: ["Python", "Node.js", "Git", "GCP"],
    },
    about: {
      title: "Sobre",
      content: "Engenheiro de Software, atualmente trabalhando no LuizaLabs como Analista de suporte técnico desde 2025. Com foco em desenvolvimento back-end, busco criar soluções eficientes e escaláveis."
    },
    experience: [
      {
        company: "Luizalabs",
        role: "Analista de Suporte",
        period: "Jan 2025 - Presente",
        duration: "1 ano 2 meses",
        description: [
          "Suporte técnico para os colaboradores dos escritórios Magalu.",
          "Desenvolvimento de scripts para automatizações de processos e tarefas.",
          "Formatação e configuração de máquinas corporativas, aplicando políticas de segurança nos 3 S.O's (Windows, Linux Ubuntu e macOS).",
          "Acompanhamento em implementações de novos sistemas.",
          "Aplicação e alteração de políticas no Active Directory.",
          "Suporte multimídia utilizando Q-SYS em grandes ambientes.",
          "Manutenção corretiva e preditiva em hardware.",
          "Atualização e correção em softwares licenciados."
        ]
      }
    ],
    projects: [
      {
        title: "Monitoramento de IPs Corporativo",
        type: "Projeto Interno",
        description: "Algoritmo que faz o monitoramento de IPs corporativos como equipamentos de multimídia, impressoras e relógios de ponto.",
        techs: ["Python"]
      },
      {
        title: "Search Link",
        type: "Ferramenta",
        description: "Algoritmo que faz a busca de hiperlinks dentro de um arquivo markdown.",
        techs: ["Node.js", "JavaScript", "Regex"]
      },
      {
        title: "Projeto Full Stack",
        type: "Aplicação Web",
        description: "Aplicação web com página de login e cadastro. Criptografia com bcrypt, JWT e Supabase via PrismaORM.",
        techs: ["Node.js", "Express.js", "React.js", "PrismaORM"]
      },
      {
        title: "CRUD API",
        type: "API Backend",
        description: "API Rest criada com Express e MongoDB.",
        techs: ["Node.js", "Express.js", "MongoDB", "Postman"]
      }
    ],
    education: [
      {
        institution: "EAD",
        degree: "Pós-graduação em IA para Devs",
        period: "Atualmente",
        location: ""
      },
      {
        institution: "Uni-FACEF",
        degree: "Bacharelado em Engenharia de Software",
        period: "2021 - 2024",
        location: "Franca, São Paulo, Brasil"
      },
      {
        institution: "Senai São Paulo",
        degree: "Curso Técnico em Eletroeletrônica",
        period: "2019 - 2020",
        location: "Franca, São Paulo, Brasil"
      }
    ],
    certificates: [
      {
        name: "Create and Manage Cloud Resources",
        issuer: "Google",
        year: "2023",
        link: "https://www.skills.google/public_profiles/4d807abf-2dbc-44fb-9702-88a157cb2b60/badges/5508488?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share"
      },
      {
        name: "Programming with PL/SQL",
        issuer: "Oracle",
        year: "2023",
        link: "https://drive.google.com/file/d/1ih7X9L1Dk1LjKQRyYm4HCmr25fxVWavK/view"
      },
      {
        name: "Programming with SQL",
        issuer: "Oracle",
        year: "2023",
        link: "https://drive.google.com/file/d/1aT8etylJ-UxFzFqtYedcQSpRfpp70joF/view"
      },
      {
        name: "Linux",
        issuer: "CCM Tecnologia",
        year: "2022",
        link: "https://drive.google.com/file/d/1aYt39AxyogeXHFO5t8RPPhNPfoiFL42T/view"
      },
      {
        name: "Database Design",
        issuer: "Oracle",
        year: "2022",
        link: "https://drive.google.com/file/d/1bRVMGDDUb426gm5kYZBiLV50Y66isNJx/view"
      }
    ],
    contact: {
      title: "Entre em contato",
      description: "Estou sempre aberto a novas oportunidades e conversas. Sinta-se à vontade para entrar em contato.",
      socials: [
        { name: "Email", url: "mailto:lucas.barbosa3680@gmail.com" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/1lucashenrique/" },
        { name: "GitHub", url: "https://github.com/luchenrique" },
        { name: "Instagram", url: "https://www.instagram.com/luchenrique__" }

      ]
    }
  },
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      certificates: "Certificates",
      contact: "Contact",
    },
    hero: {
      name: "Lucas Henrique",
      role: "Software Engineer",
      subRole: "Technical Support Analyst at LuizaLabs",
      location: "Franca - São Paulo, Brazil",
      description: "Focused on back-end development and automation.",
      techs: ["Python", "Node.js", "Git", "GCP"],
    },
    about: {
      title: "About",
      content: "Software Engineer, currently working at LuizaLabs as a Technical Support Analyst since 2025. Focused on back-end development, I aim to create efficient and scalable solutions."
    },
    experience: [
      {
        company: "Luizalabs",
        role: "Support Analyst",
        period: "Jan 2025 - Present",
        duration: "1 yr 2 mos",
        description: [
          "Technical support for Magalu office employees.",
          "Development of scripts for process and task automation.",
          "Formatting and configuration of corporate machines, applying security policies across 3 OSs (Windows, Linux Ubuntu, and macOS).",
          "Monitoring new system implementations.",
          "Application and modification of Active Directory policies.",
          "Multimedia support using Q-SYS in large environments.",
          "Corrective and predictive hardware maintenance.",
          "Updates and fixes for licensed software."
        ]
      }
    ],
    projects: [
      {
        title: "Corporate IP Monitoring",
        type: "Internal Project",
        description: "Algorithm that monitors corporate IPs such as multimedia equipment, printers, and time clocks.",
        techs: ["Python"]
      },
      {
        title: "Search Link",
        type: "Tool",
        description: "Algorithm that searches for hyperlinks within a markdown file.",
        techs: ["Node.js", "JavaScript", "Regex"]
      },
      {
        title: "Full Stack Project",
        type: "Web Application",
        description: "Web application with login and registration pages. Password encryption using bcrypt, JWT validation, and Supabase connection via PrismaORM.",
        techs: ["Node.js", "Express.js", "React.js", "PrismaORM"]
      },
      {
        title: "CRUD API",
        type: "Backend API",
        description: "REST API created with Express and MongoDB.",
        techs: ["Node.js", "Express.js", "MongoDB", "Postman"]
      }
    ],
    education: [
      {
        institution: "Distance Learning (EAD)",
        degree: "Postgraduate in AI for Devs",
        period: "Currently",
        location: ""
      },
      {
        institution: "Uni-FACEF",
        degree: "Bachelor's in Software Engineering",
        period: "2021 - 2024",
        location: "Franca, São Paulo, Brazil"
      },
      {
        institution: "Senai São Paulo",
        degree: "Technical Course in Electro-electronics",
        period: "2019 - 2020",
        location: "Franca, São Paulo, Brasil"
      }
    ],
    certificates: [
      {
        name: "Create and Manage Cloud Resources",
        issuer: "Google",
        year: "2023",
        link: "https://www.skills.google/public_profiles/4d807abf-2dbc-44fb-9702-88a157cb2b60/badges/5508488?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share"
      },
      {
        name: "Programming with PL/SQL",
        issuer: "Oracle",
        year: "2023",
        link: "https://drive.google.com/file/d/1ih7X9L1Dk1LjKQRyYm4HCmr25fxVWavK/view"
      },
      {
        name: "Programming with SQL",
        issuer: "Oracle",
        year: "2023",
        link: "https://drive.google.com/file/d/1aT8etylJ-UxFzFqtYedcQSpRfpp70joF/view"
      },
      {
        name: "Linux",
        issuer: "CCM Tecnologia",
        year: "2022",
        link: "https://drive.google.com/file/d/1aYt39AxyogeXHFO5t8RPPhNPfoiFL42T/view"
      },
      {
        name: "Database Design",
        issuer: "Oracle",
        year: "2022",
        link: "https://drive.google.com/file/d/1bRVMGDDUb426gm5kYZBiLV50Y66isNJx/view"
      }
    ],
    contact: {
      title: "Get In Touch",
      description: "I'm always open to new opportunities and conversations. Feel free to reach out.",
      socials: [
        { name: "Email", url: "mailto:lucas.barbosa3680@gmail.com" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/1lucashenrique/" },
        { name: "GitHub", url: "https://github.com/luchenrique" },
        { name: "Instagram", url: "https://www.instagram.com/luchenrique__" }
      ]
    }
  }
};
