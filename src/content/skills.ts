// Skill groups shown in the Skills section and used by the Mahi guide.
// `match` lists the project tool names that count as using the skill.
export const skillGroups = [
  {
    name: "SQL",
    match: ["SQL", "MySQL"],
    items: ["Joins", "CTEs", "Window functions", "Group by & aggregations", "Subqueries"],
  },
  {
    name: "Power BI",
    match: ["Power BI", "DAX", "Power Query"],
    items: [
      "DAX measures",
      "Power Query",
      "KPI cards",
      "Slicers & filters",
      "Interactive dashboards",
    ],
  },
  {
    name: "Advanced Excel",
    match: ["Advanced Excel"],
    items: [
      "Pivot tables",
      "XLOOKUP / INDEX-MATCH",
      "SUMIFS / COUNTIFS",
      "MIS reports",
      "Data validation",
    ],
  },
  {
    name: "Python",
    match: ["Python", "Pandas", "NumPy"],
    items: ["Pandas", "NumPy", "Data cleaning", "EDA", "Automation scripts"],
  },
];
