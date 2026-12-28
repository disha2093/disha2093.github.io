export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  dataset: string;
  tools: string[];
  cleaning?: string;
  approach: string[];
  metrics: { label: string; value: string }[];
  findings: string[];
  recommendations?: string[];
  repository: string;
  repositoryName: string;
  screenshot?: string;
  screenshotAlt?: string;
  reportingPeriod?: string;
  documentationNote?: string;
};

export const profile = {
  name: "Disha Dhingra",
  headline: "Data Analyst | Business Intelligence | Data Visualization",
  summary:
    "I’m building my career in data analytics, bringing a background in MIS reporting, customer support, and business operations. I use Excel, Power BI, and SQL to make business performance easier to understand and act on.",
  email: "dishadhingra2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/disha-dhingra2003",
  github: "https://github.com/disha2093",
};

export const projects: Project[] = [
  {
    slug: "adidas-sales",
    title: "Adidas Sales Analysis",
    category: "Retail · Power BI",
    summary:
      "An interactive view of sales, profit, seasonal patterns, product categories, regions, and retailer contribution.",
    problem:
      "Compare sales and profit performance across regions, products, and retailers, and make seasonal patterns easier to spot.",
    dataset:
      "An Excel sales dataset is included in the repository. The README does not specify its row count or source.",
    tools: ["Power BI", "Excel", "Data visualization"],
    approach: [
      "Compare monthly sales performance and seasonal movement.",
      "Break performance down by region, product category, and retailer.",
      "Track sales, profit, units sold, average price, and average margin.",
    ],
    metrics: [
      { label: "Total sales", value: "$899.9M" },
      { label: "Total profit", value: "$332.1M" },
      { label: "Units sold", value: "2.5M" },
      { label: "Average margin", value: "42.3%" },
    ],
    findings: [
      "The README identifies July–August as the peak sales period.",
      "It reports that a few regions and retailers contribute a large share of sales.",
      "Men’s Street Footwear and Women’s Apparel are listed as leading categories.",
    ],
    repository:
      "https://github.com/disha2093/Adidas-Sales-Analysis-Dashboard",
    repositoryName: "Adidas-Sales-Analysis-Dashboard",
    screenshot:
      "https://github.com/user-attachments/assets/c9043d60-93bb-41f2-acd0-38f1b6aa1edf",
    screenshotAlt: "Adidas sales dashboard preview from the project README",
    documentationNote:
      "The figures and findings shown here are reported in the repository README and have not been recalculated from the workbook.",
  },
  {
    slug: "blinkit-sales",
    title: "Blinkit Sales Dashboard",
    category: "Retail · Power BI",
    summary:
      "A retail dashboard covering sales, product categories, outlet performance, customer ratings, and location tiers.",
    problem:
      "Explore sales and product performance by outlet size, outlet type, and location tier.",
    dataset:
      "The README describes retail sales data but does not include a dataset or document its source and row count.",
    tools: ["Power BI", "DAX", "Data modeling"],
    approach: [
      "Compare sales across product categories and fat-content groups.",
      "Review outlet performance by size, type, and location tier.",
      "Use dashboard filters and drill-downs to inspect segments.",
    ],
    metrics: [
      { label: "Total sales", value: "$1.20M" },
      { label: "Items", value: "8,523" },
      { label: "Average rating", value: "3.9" },
    ],
    findings: [
      "The README reports the highest sales from Tier 3 locations and medium-sized outlets.",
      "Supermarket Type1 is listed as the strongest outlet type.",
      "Fruits & Vegetables and Snack Foods are listed as leading categories.",
    ],
    repository: "https://github.com/disha2093/Blink-it-Dashboard",
    repositoryName: "Blink-it-Dashboard",
    screenshot:
      "https://github.com/user-attachments/assets/e533b060-ad58-4581-b034-d458606a243d",
    screenshotAlt: "Blinkit sales dashboard preview from the project README",
    documentationNote:
      "The repository currently provides a README preview and project description; it does not contain a PBIX file or dataset.",
  },
  {
    slug: "swiggy-sales",
    title: "Swiggy Sales Analytics",
    category: "Food delivery · Power BI",
    summary:
      "A food delivery dashboard for sales, order patterns, customer preferences, and geographic performance.",
    problem:
      "Understand food delivery sales trends, order behavior, and regional performance from a set of interactive views.",
    dataset:
      "The README describes food delivery sales data. It does not name the original source or give a row count.",
    tools: ["Power BI", "Power Query", "Data modeling"],
    cleaning:
      "The README lists Power Query for data cleaning and transformation. It does not document specific cleaning rules.",
    approach: [
      "Track monthly sales, daily order trends, and average order value.",
      "Compare Veg and Non-Veg sales.",
      "Review performance by city and state with month, restaurant, and state filters.",
    ],
    metrics: [
      { label: "Total sales", value: "53.01M+" },
      { label: "Total orders", value: "197K+" },
      { label: "Average order value", value: "₹268.51" },
      { label: "Average rating", value: "4.34" },
    ],
    findings: [
      "The README reports monthly sales variation and differing order volume by day.",
      "It states Non-Veg items contribute a higher share of revenue.",
      "It highlights a small group of cities as major revenue contributors.",
    ],
    repository:
      "https://github.com/disha2093/Swiggy-Sales-Dashboard-Data-Analytics-Project",
    repositoryName: "Swiggy-Sales-Dashboard-Data-Analytics-Project",
    screenshot:
      "https://github.com/user-attachments/assets/8ebd7f59-8065-47c1-abb0-e1f5f23dba1e",
    screenshotAlt: "Swiggy sales dashboard preview from the project README",
    documentationNote:
      "The repository includes a PBIX file. The figures and findings shown here are reported in its README.",
  },
  {
    slug: "myntra-sales",
    title: "Myntra E-commerce Analytics",
    category: "E-commerce · Power BI",
    summary:
      "A multi-page report for sales, products and brands, customer behavior, returns, and delivery performance.",
    problem:
      "Bring sales, customer, product, return, and delivery measures together for a broader view of e-commerce performance.",
    dataset:
      "The repository includes an Excel dataset. Its README describes reporting across 2023–2025.",
    tools: ["Power BI", "Dashboard design", "Data modeling"],
    approach: [
      "Compare category, brand, product, and payment-method performance.",
      "Review customer segments by gender, age, city, and state.",
      "Track returns, order status, delivery speed, and delivery time.",
    ],
    metrics: [
      { label: "Total sales", value: "366.60M" },
      { label: "Total orders", value: "55K" },
      { label: "Total quantity", value: "166K" },
      { label: "Return rate", value: "9.93%" },
    ],
    findings: [
      "The README identifies Non-Apparel as the largest category and Titan as the leading brand.",
      "It lists New Delhi as the top city and Uttar Pradesh as the highest-sales state.",
      "The report includes a return and delivery analysis page.",
    ],
    repository: "https://github.com/disha2093/Myntra-salse-Analysis-",
    repositoryName: "Myntra-salse-Analysis-",
    screenshot:
      "https://raw.githubusercontent.com/disha2093/Myntra-salse-Analysis-/main/assets/dashboard-overview.png",
    screenshotAlt: "Myntra dashboard overview from the project assets",
    reportingPeriod: "2023–2025",
    documentationNote:
      "The README also lists 124K on the product-analysis page. Confirm the definition of that page-level figure before displaying both quantity values.",
  },
  {
    slug: "car-sales",
    title: "Car Sales Dashboard",
    category: "Automotive · Power BI",
    summary:
      "An automotive sales dashboard covering revenue, average price, vehicle volume, body style, color, and dealer regions.",
    problem:
      "Compare automotive sales performance, customer preferences, and dealer-region trends.",
    dataset:
      "A dataset archive is included in the repository. The README does not give its row count or original source.",
    tools: ["Power BI", "Power Query", "Data modeling"],
    cleaning:
      "The README lists Power Query for data cleaning and transformation but does not describe individual cleaning steps.",
    approach: [
      "Review weekly sales patterns and year-to-date performance.",
      "Compare sales by body style, color, dealer region, and manufacturer.",
      "Track total sales, average price, cars sold, and monthly sales.",
    ],
    metrics: [
      { label: "YTD sales", value: "$371.2M" },
      { label: "Cars sold", value: "13.3K" },
      { label: "YTD average price", value: "$28.0K" },
      { label: "MTD sales", value: "$54.28M" },
    ],
    findings: [
      "The README lists SUVs as the top-selling body style.",
      "It reports premium-priced cars contributing more revenue at lower volume.",
      "It describes weekly sales fluctuations and regional differences.",
    ],
    repository:
      "https://github.com/disha2093/Car-sales-Dashboard-power-bi-and-excel-",
    repositoryName: "Car-sales-Dashboard-power-bi-and-excel-",
    screenshot:
      "https://github.com/user-attachments/assets/7cfe082a-5452-45db-ba4b-4af99ddcfaa9",
    screenshotAlt: "Car sales dashboard preview from the project README",
    documentationNote:
      "The figures and findings shown here are reported in the repository README.",
  },
  {
    slug: "supply-chain",
    title: "Supply Chain Analytics",
    category: "Operations · Power BI",
    summary:
      "A Power BI dashboard repository with a general description of trend, regional, and performance monitoring.",
    problem:
      "The repository does not define a specific business decision or supply chain question yet.",
    dataset:
      "The README gives a generic description of sales, revenue, product, and regional data, but does not identify a dataset or its grain.",
    tools: ["Power BI"],
    approach: [
      "The README describes trend analysis, top and bottom performers, and region-wise views.",
      "A PBIX file is present in the repository.",
    ],
    metrics: [],
    findings: [],
    repository: "https://github.com/disha2093/Supply-chain-Dashboard",
    repositoryName: "Supply-chain-Dashboard",
    documentationNote:
      "The README still has a placeholder for dashboard screenshots and does not document specific KPIs, findings, or recommendations.",
  },
];

export const skillGroups = [
  {
    title: "MIS & reporting",
    detail: "KPI reporting, variance analysis, management reporting, and exception tracking",
    skills: ["Daily / weekly / monthly MIS", "Target vs. actual", "SLA reporting", "Ad-hoc reporting"],
  },
  {
    title: "Advanced Excel",
    detail: "Reusable reporting workflows and analysis",
    skills: ["PivotTables", "XLOOKUP / VLOOKUP", "INDEX-MATCH", "SUMIFS / COUNTIFS", "Slicers"],
  },
  {
    title: "Business intelligence",
    detail: "Interactive dashboards and performance tracking",
    skills: ["Power BI", "DAX", "Power Query", "Data modeling", "Drill-through"],
  },
  {
    title: "SQL and automation",
    detail: "Querying and repeatable reporting",
    skills: ["MySQL", "SQL analysis", "Basic VBA", "Macros", "Reporting automation"],
  },
];

export const experience = [
  {
    role: "MIS Executive",
    organization: "G Tech",
    context: "",
    summary:
      "Prepared recurring MIS reports, validated and reconciled data, built Excel dashboards, monitored KPIs, and streamlined reporting workflows.",
  },
  {
    role: "Associate",
    organization: "Radical Minds Technologies Pvt. Ltd.",
    context: "Cleartrip travel process · Noida",
    summary:
      "Handled cancellation and refund operations, validated transaction discrepancies, and prepared daily refund-status reports. The resume states 60+ transactions per day.",
  },
  {
    role: "Associate Vendor Consultant",
    organization: "Tech Mahindra",
    context: "Flipkart retail process · Noida",
    summary:
      "Prepared Advanced Excel MIS reports for reconciliation and KPI tracking, coordinated vendor delivery escalations, and authored root-cause reports. The resume states 150+ POs per day and 95%+ SLA adherence.",
  },
];

export const education = {
  qualification: "Bachelor of Commerce (B.Com)",
  institution: "Delhi University",
  period: "2021–2024",
};

export const certifications = [
  { title: "Advanced Excel for Data Analysis and MIS Reporting", issuer: "GTEC", year: "2026" },
  { title: "SQL for Data Analysis", issuer: "HackerRank", year: "2026" },
  { title: "Microsoft Power BI Data Analyst", issuer: "Microsoft Learn", year: "2026" },
  { title: "Data Analytics Job Simulation", issuer: "Deloitte (Forage)", year: "" },
];
