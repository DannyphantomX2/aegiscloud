export const articles = [
  {
    slug: "cloud-misconfigurations",
    title: "Start with your cloud misconfigurations",
    summary: "Simple settings checks that reduce avoidable exposure.",
    body: [
      "Many cloud risks come from settings rather than clever attacks. A storage bucket left public or a database port open to the internet is easy to miss.",
      "List what is reachable from outside, then ask whether each item needs to be. Close what doesn’t, and name an owner for what stays.",
    ],
  },
  {
    slug: "least-privilege",
    title: "Least privilege, in plain terms",
    summary: "Give each account only the access its job needs.",
    body: [
      "Least privilege means a user or service gets the permissions its task requires and no more. If that account is stolen, the damage is smaller.",
      "Review permissions on a schedule, remove unused accounts and avoid sharing administrator logins.",
    ],
  },
  {
    slug: "incident-playbooks",
    title: "Write the incident playbook before you need it",
    summary: "Decide who does what while things are still calm.",
    body: [
      "A playbook records who is contacted, which systems can be isolated and who approves each step.",
      "Practise it with your team. A short rehearsal usually shows which contacts or permissions are missing.",
    ],
  },
];
