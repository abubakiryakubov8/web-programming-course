import{j as e,r as c,m as p}from"./page-iZ2EYeiW.js";const a="https://github.com/abubakiryakubov8",i="https://abubakiryakubov8.github.io",d=[{id:"html-basics",title:"HTML basics",description:"Week 1: headings, links, images and my first profile page, all in hand-written HTML.",tech:["HTML"],github:`${a}/web-programming-course`,demo:"../archive.html#m-01"},{id:"css-layouts",title:"CSS layouts",description:"Week 3: selectors, the box model, flexbox, grid and responsive layouts.",tech:["CSS"],github:`${a}/web-programming-course`,demo:"../archive.html#m-03-2"},{id:"javascript-dom",title:"JavaScript & the DOM",description:"Week 4: selecting elements, handling events and changing the page with JavaScript.",tech:["JavaScript","DOM"],github:`${a}/web-programming-course`,demo:"../archive.html#m-04"},{id:"accessibility-audit",title:"Accessibility audit",description:"Week 9: a Lighthouse audit with fixes for labels, contrast and heading structure.",tech:["Accessibility","WCAG"],github:`${a}/web-programming-course`,demo:"../archive.html#m-09"},{id:"performance-audit",title:"Performance audit",description:"Week 9.2: measuring load performance and cutting the work the browser has to do.",tech:["Lighthouse","Performance"],github:`${a}/web-programming-course`,demo:"../archive.html#m-09-2"},{id:"react-components",title:"React components",description:"Week 11: components, props and children, rendered as reusable cards.",tech:["React","JSX"],github:`${a}/web-programming-course`,demo:"../archive.html#m-11-1"},{id:"react-state",title:"React state & effects",description:"Week 12: useState, useEffect, timers, fetch and a small shopping cart.",tech:["React","Hooks"],github:`${a}/web-programming-course`,demo:"../archive.html#m-12-1"}],g=({title:n,description:o,tech:s,github:t,demo:r})=>e.jsxs("article",{className:"flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900",children:[e.jsx("h3",{className:"text-lg font-bold",children:n}),e.jsx("p",{className:"mt-2 flex-1 text-sm text-gray-600 dark:text-gray-400",children:o}),e.jsx("ul",{className:"mt-4 flex flex-wrap gap-1.5","aria-label":"Technologies",children:s.map(l=>e.jsx("li",{className:"rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200",children:l},l))}),e.jsxs("div",{className:"mt-4 flex gap-2 text-sm font-semibold",children:[e.jsxs("a",{href:r,target:"_blank",rel:"noopener noreferrer",className:"rounded-lg bg-indigo-600 px-3 py-1.5 text-white transition hover:bg-indigo-700 dark:bg-indigo-400 dark:text-gray-950 dark:hover:bg-indigo-300",children:["Live demo",e.jsxs("span",{className:"sr-only",children:[" of ",n," (opens in a new tab)"]})]}),e.jsxs("a",{href:t,target:"_blank",rel:"noopener noreferrer",className:"rounded-lg border border-gray-300 px-3 py-1.5 transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800",children:["GitHub",e.jsxs("span",{className:"sr-only",children:[" repository of ",n," (opens in a new tab)"]})]})]})]}),h=({options:n,active:o,onChange:s})=>e.jsx("div",{className:"flex flex-wrap gap-2",role:"group","aria-label":"Filter projects by technology",children:n.map(t=>e.jsx("button",{onClick:()=>s(t),"aria-pressed":o===t,className:`rounded-full px-4 py-1.5 text-sm font-semibold transition ${o===t?"bg-indigo-600 text-white dark:bg-indigo-400 dark:text-gray-950":"border border-gray-300 hover:border-indigo-500 hover:text-indigo-700 dark:border-gray-700 dark:hover:text-indigo-300"}`,children:t},t))}),m=()=>{const[n,o]=c.useState("All"),s=["All",...new Set(d.flatMap(r=>r.tech))],t=n==="All"?d:d.filter(r=>r.tech.includes(n));return e.jsxs("div",{className:"space-y-5",children:[e.jsx(h,{options:s,active:n,onChange:o}),e.jsxs("p",{className:"text-sm text-gray-600 dark:text-gray-400","aria-live":"polite",children:["Showing ",t.length," of ",d.length," projects"]}),e.jsx("ul",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-3",children:t.map(r=>e.jsx("li",{children:e.jsx(g,{...r})},r.id))})]})},b=`import { useState } from "react";
import projects from "./projects";
import ProjectCard from "./ProjectCard";
import FilterBar from "./FilterBar";

// The parent: it owns the selected filter and works out which cards to show.
const ProjectList = () => {
  const [filter, setFilter] = useState("All");

  // Every technology used by any project, without duplicates, for the filter buttons
  const options = ["All", ...new Set(projects.flatMap((p) => p.tech))];

  // Calculated on every render, never stored in state
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <div className="space-y-5">
      <FilterBar options={options} active={filter} onChange={setFilter} />
      <p className="text-sm text-gray-600 dark:text-gray-400" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.id}>
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectList;
`,u=`// A row of buttons, one per technology. It keeps no state itself:
// the parent tells it which one is active and what to do on click.
const FilterBar = ({ options, active, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          aria-pressed={active === option}
          className={\`rounded-full px-4 py-1.5 text-sm font-semibold transition \${
            active === option
              ? "bg-indigo-600 text-white dark:bg-indigo-400 dark:text-gray-950"
              : "border border-gray-300 hover:border-indigo-500 hover:text-indigo-700 dark:border-gray-700 dark:hover:text-indigo-300"
          }\`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
`,f=`// One project: title, description, tech stack and two links.
const ProjectCard = ({ title, description, tech, github, demo }) => {
  return (
    <article className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-gray-600 dark:text-gray-400">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {tech.map((name) => (
          <li
            key={name}
            className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200"
          >
            {name}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2 text-sm font-semibold">
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-white transition hover:bg-indigo-700 dark:bg-indigo-400 dark:text-gray-950 dark:hover:bg-indigo-300"
        >
          Live demo<span className="sr-only"> of {title} (opens in a new tab)</span>
        </a>
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-gray-300 px-3 py-1.5 transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          GitHub<span className="sr-only"> repository of {title} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
};

export default ProjectCard;
`,x=`// My real public projects. Each one has a title, a description,
// the technologies it uses, and links to its code and live site.
const GITHUB = "https://github.com/abubakiryakubov8";
const PAGES = "https://abubakiryakubov8.github.io";

const projects = [
  {
    id: "html-basics",
    title: "HTML basics",
    description: "Week 1: headings, links, images and my first profile page, all in hand-written HTML.",
    tech: ["HTML"],
    github: \`\${GITHUB}/web-programming-course\`,
    demo: "../archive.html#m-01",
  },
  {
    id: "css-layouts",
    title: "CSS layouts",
    description: "Week 3: selectors, the box model, flexbox, grid and responsive layouts.",
    tech: ["CSS"],
    github: \`\${GITHUB}/web-programming-course\`,
    demo: "../archive.html#m-03-2",
  },
  {
    id: "javascript-dom",
    title: "JavaScript & the DOM",
    description: "Week 4: selecting elements, handling events and changing the page with JavaScript.",
    tech: ["JavaScript", "DOM"],
    github: \`\${GITHUB}/web-programming-course\`,
    demo: "../archive.html#m-04",
  },
  {
    id: "accessibility-audit",
    title: "Accessibility audit",
    description: "Week 9: a Lighthouse audit with fixes for labels, contrast and heading structure.",
    tech: ["Accessibility", "WCAG"],
    github: \`\${GITHUB}/web-programming-course\`,
    demo: "../archive.html#m-09",
  },
  {
    id: "performance-audit",
    title: "Performance audit",
    description: "Week 9.2: measuring load performance and cutting the work the browser has to do.",
    tech: ["Lighthouse", "Performance"],
    github: \`\${GITHUB}/web-programming-course\`,
    demo: "../archive.html#m-09-2",
  },
  {
    id: "react-components",
    title: "React components",
    description: "Week 11: components, props and children, rendered as reusable cards.",
    tech: ["React", "JSX"],
    github: \`\${GITHUB}/web-programming-course\`,
    demo: "../archive.html#m-11-1",
  },
  {
    id: "react-state",
    title: "React state & effects",
    description: "Week 12: useState, useEffect, timers, fetch and a small shopping cart.",
    tech: ["React", "Hooks"],
    github: \`\${GITHUB}/web-programming-course\`,
    demo: "../archive.html#m-12-1",
  },
];

export default projects;
`;p(m,[{name:"ProjectList.jsx",code:b},{name:"FilterBar.jsx",code:u},{name:"ProjectCard.jsx",code:f},{name:"projects.js",code:x}]);
