/**
 * Everything the site says about Karthikay, in one place. Facts come from
 * the resume and certificates; update them here and every page follows.
 */

export type Certificate = {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  /** Public path of the PDF to download. */
  pdf?: string;
  /** Preview image (first page). */
  image?: string;
  /** Verification link, if the issuer offers one. */
  verify?: string;
};

export const profile = {
  name: "Karthikay Ampolu",
  short: "AK",
  location: "Visakhapatnam, India",
  roles: ["Founding Engineer, RunwayCRM", "Software developer", "Finance & markets researcher", "FinTech builder"],
  tagline:
    "I build software, study finance and how markets work, and ship products where technology meets money.",
  email: "ampolukarthikay@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/karthikampolu" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/karthik-a-942573328/" },
  ],
  /** The downloadable CV (phone number left out on purpose). */
  resume: {
    pdf: "/resume/Karthikay_Ampolu_CV.pdf",
    image: "/resume/Karthikay_Ampolu_CV.jpg",
    updated: "Nov 2026",
  } as { pdf: string; image?: string; updated: string } | null,

  experience: [
    {
      org: "RunwayCRM",
      role: "Founding Engineer",
      period: "Jan 2026 – Jul 2026",
      points: [
        "Built and launched a SaaS CRM for email campaigns, lead-capture forms and customer engagement workflows.",
        "Owned product strategy, feature prioritisation, pricing and end-to-end delivery.",
      ],
    },
    {
      org: "Visakhapatnam Steel Plant (RINL)",
      role: "Summer Intern, Database Management Systems",
      period: "Summer 2024",
      points: [
        "Worked with industry experts on enterprise SQL Server databases for manufacturing operations.",
        "Applied database optimisation and administration practices in an industrial setting.",
      ],
    },
  ],

  research: [
    {
      title: "Growth and Composition of FPI Assets Under Custody in India",
      kind: "Market analysis",
      points: [
        "Analysed 9 years of NSDL data on FPI assets under custody, growth trends and investor concentration.",
        "Built an Excel model of AUC growth to size the opportunity for custodian banks.",
      ],
    },
    {
      title: "Market Reaction to Corporate Action Announcements in Indian Equity Markets",
      kind: "Event study",
      points: [
        "Measured the effect of bonus issues and buybacks on stock returns across Nifty 500 companies.",
        "Collected price and announcement data in Python and computed abnormal returns.",
      ],
    },
  ],

  education: [
    {
      school: "Mittal School of Business, Lovely Professional University",
      degree: "MBA, FinTech & Artificial Intelligence",
      period: "Jul 2026 – Present",
    },
    {
      school: "Rajiv Gandhi University of Knowledge Technologies, Srikakulam",
      degree: "B.Tech, Computer Science Engineering",
      period: "Jul 2022 – Apr 2026",
    },
  ] as { school: string; degree: string; period: string; note?: string }[],

  skills: {
    Business: ["Financial Analysis", "Market Research", "Product Management", "Business Strategy"],
    Technical: ["SQL", "Python", "Excel", "Power BI", "Next.js", "TypeScript"],
    Tools: ["Git", "GitHub", "Postman", "Firebase", "Google Cloud"],
  } as Record<string, string[]>,

  certificates: [
    {
      slug: "nism-series-viii",
      title: "NISM Series VIII: Equity Derivatives",
      issuer: "National Institute of Securities Markets",
      date: "Aug 2024",
      detail: "Passed with 69 marks · valid till Aug 2027",
      pdf: "/certificates/nism-series-viii-equity-derivatives.pdf",
      image: "/certificates/nism-series-viii-equity-derivatives.jpg",
    },
    {
      slug: "nptel-blockchain",
      title: "Blockchain and its Applications",
      issuer: "NPTEL · IIT Kharagpur",
      date: "Jan–Apr 2026",
      detail: "Elite · Top 5% · 78%",
      pdf: "/certificates/nptel-blockchain.pdf",
      image: "/certificates/nptel-blockchain.jpg",
    },
    {
      slug: "nptel-hci",
      title: "Human Computer Interaction",
      issuer: "NPTEL · IIIT Delhi",
      date: "Jan–Apr 2026",
      detail: "Elite · 94%",
      pdf: "/certificates/nptel-human-computer-interaction.pdf",
      image: "/certificates/nptel-human-computer-interaction.jpg",
    },
    {
      slug: "nptel-cloud-computing",
      title: "Cloud Computing",
      issuer: "NPTEL · IIT Kharagpur",
      date: "Jan–Apr 2026",
      detail: "Elite · 76%",
      pdf: "/certificates/nptel-cloud-computing.pdf",
      image: "/certificates/nptel-cloud-computing.jpg",
    },
    {
      slug: "nptel-discipline-star",
      title: "NPTEL Discipline Star, Computer Science and Engineering",
      issuer: "NPTEL · IIT Madras",
      date: "Jan–Apr 2026",
      detail: "Certificate of Appreciation",
      pdf: "/certificates/nptel-discipline-star.pdf",
      image: "/certificates/nptel-discipline-star.jpg",
    },
    {
      slug: "nyif-stock-trading",
      title: "Stock Trading Professional Certification (Stpcx.3.0)",
      issuer: "New York Institute of Finance · edX",
      date: "Mar 2024",
      detail: "Verified certificate",
      pdf: "/certificates/nyif-stock-trading-professional.pdf",
      image: "/certificates/nyif-stock-trading-professional.jpg",
      verify: "https://courses.edx.org/certificates/4950a20494a9451fa29ef93642e3265b",
    },
    {
      slug: "nism-sebi-investor",
      title: "SEBI Investor Certification Examination",
      issuer: "NISM × SEBI",
      date: "Jan 2025",
      detail: "Scored 47 / 50 · valid till Jan 2027",
      pdf: "/certificates/nism-sebi-investor-certification.pdf",
      image: "/certificates/nism-sebi-investor-certification.jpg",
    },
  ] as Certificate[],
};
