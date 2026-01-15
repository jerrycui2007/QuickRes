export const SAMPLE_LATEX_TEMPLATE = `\\documentclass[11pt,a4paper]{article}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{enumitem}
\\setlist{nosep}

\\begin{document}

\\begin{center}
{\\LARGE \\textbf{Your Name}}\\\\
\\vspace{2mm}
email@example.com | (123) 456-7890 | City, State\\\\
linkedin.com/in/yourprofile | github.com/yourusername
\\end{center}

\\section*{Summary}
Experienced software engineer with 5+ years of expertise in full-stack development. Passionate about building scalable applications and mentoring junior developers. Strong background in React, Node.js, and cloud technologies.

\\section*{Experience}

\\textbf{Senior Software Engineer} \\hfill TechCorp Inc.\\\\
\\textit{January 2022 -- Present} \\hfill San Francisco, CA
\\begin{itemize}
\\item Led development of customer-facing dashboard, reducing load time by 40\\%
\\item Architected microservices infrastructure serving 1M+ daily active users
\\item Mentored team of 5 junior developers, improving code review completion rate by 60\\%
\\item Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes
\\end{itemize}

\\textbf{Software Engineer} \\hfill StartupXYZ\\\\
\\textit{June 2019 -- December 2021} \\hfill Remote
\\begin{itemize}
\\item Built React Native mobile app from scratch, achieving 50K+ downloads in first month
\\item Designed and implemented RESTful APIs handling 10K+ requests per minute
\\item Reduced infrastructure costs by 35\\% through AWS optimization
\\item Collaborated with product team to define technical requirements for new features
\\end{itemize}

\\textbf{Junior Developer} \\hfill WebAgency Co.\\\\
\\textit{August 2017 -- May 2019} \\hfill New York, NY
\\begin{itemize}
\\item Developed responsive websites for 20+ clients using HTML, CSS, and JavaScript
\\item Created automated testing suite improving bug detection by 45\\%
\\item Participated in agile sprints and daily stand-ups
\\end{itemize}

\\section*{Projects}

\\textbf{Open Source Contribution - React Component Library}
\\begin{itemize}
\\item Contributed 15+ reusable components to popular open-source UI library
\\item Maintained documentation and responded to community issues
\\end{itemize}

\\textbf{Personal Project - Task Management App}
\\begin{itemize}
\\item Built full-stack task management application using Next.js and PostgreSQL
\\item Implemented real-time collaboration features using WebSockets
\\end{itemize}

\\section*{Education}

\\textbf{Bachelor of Science in Computer Science} \\hfill University of Technology\\\\
\\textit{Graduated: May 2017} \\hfill GPA: 3.8/4.0

\\section*{Skills}

\\textbf{Languages:} JavaScript, TypeScript, Python, Java, SQL\\\\
\\textbf{Frontend:} React, Next.js, Vue.js, HTML/CSS, Tailwind CSS\\\\
\\textbf{Backend:} Node.js, Express, Django, PostgreSQL, MongoDB\\\\
\\textbf{Tools:} Git, Docker, AWS, Kubernetes, Jenkins, Jira\\\\
\\textbf{Soft Skills:} Team Leadership, Technical Writing, Agile/Scrum

\\section*{Certifications}

\\begin{itemize}
\\item AWS Certified Solutions Architect - Associate (2023)
\\item Google Cloud Professional Developer (2022)
\\end{itemize}

\\end{document}`;
