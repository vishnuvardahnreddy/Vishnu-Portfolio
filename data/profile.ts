export const profile = {
  name: "Tangirala Vishnu Vardhan Reddy",
  description:
    "Aeronautical engineering student working in CFD, FEA, thermal analysis and CAD. Author of a scramjet combustion research paper and technical writer at PRYM Aerospace.",
  email: "vishnutangirala7@gmail.com",
  phone: "+91 93908 98178",
  phoneHref: "tel:+919390898178",
  linkedin: "https://www.linkedin.com/in/tangiralavishnuvardhanreddy",
  github: "https://github.com/vishnuvardahnreddy",
  resume: "/Vishnu_Vardhan_Reddy_Resume.pdf",
};

// Vercel sets its variable by itself; other hosts need NEXT_PUBLIC_SITE_URL.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
