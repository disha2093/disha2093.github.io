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
  {
    slug: "car-price-eda",
    title: "Car Price EDA",
    category: "Python · Pricing & EDA",
    summary:
      "Explore how fuel type, body style, drivetrain, horsepower, and engine size relate to vehicle prices.",
    problem:
      "Make price differences across vehicle types and technical attributes easier to compare.",
    dataset:
      "The repository includes CarPrice_Assignment.csv and a data dictionary. Its README does not report the dataset row count.",
    tools: ["Python", "Pandas", "NumPy", "Seaborn", "Matplotlib"],
    cleaning:
      "The notebook checks for missing values and inspects the dataset; the README does not document a full set of cleaning rules.",
    approach: [
      "Compare price distributions by fuel type, body style, and drive wheel.",
      "Explore horsepower and engine size alongside price.",
      "Create Budget, Premium, and Luxury price bands and review feature correlations.",
    ],
    metrics: [],
    findings: [],
    repository:
      "https://github.com/disha2093/Car-Sales-Price-Market-Analysis-Python-Pandas-NumPy-Seaborn",
    repositoryName: "Car-Sales-Price-Market-Analysis-Python-Pandas-NumPy-Seaborn",
    documentationNote:
      "The README describes exploratory analysis and visualizations, not a trained car-price prediction model.",
  },
  {
    slug: "imdb-movie-eda",
    title: "IMDb Movie Data Analysis",
    category: "Python · Movie EDA",
    summary:
      "Explore movie ratings, revenue, votes, genres, directors, runtimes, and yearly releases from 2006–2016.",
    problem:
      "Summarize movie and audience patterns while checking the dataset for missing values and inconsistent fields.",
    dataset:
      "The repository includes IMDB-Movie-Data.csv; the README does not document its original source or row count.",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib"],
    cleaning:
      "The README says missing Revenue and Metascore values are filled with their respective medians.",
    approach: [
      "Inspect the dataset and review missing values before analysis.",
      "Compare ratings, revenue, votes, genres, directors, and runtime.",
      "Explore release counts and average ratings by year, then combine results in a dashboard-style summary.",
    ],
    metrics: [],
    findings: [],
    repository: "https://github.com/disha2093/IMDb-Movie-Data-Analysis-2006-2016-",
    repositoryName: "IMDb-Movie-Data-Analysis-2006-2016-",
    documentationNote:
      "The README flags several notebook cells for refinement, including a year-filter mismatch; check the notebook before relying on affected results.",
  },
  {
    slug: "hr-employee-insights",
    title: "HR Employee Insights",
    category: "Python · HR Analytics",
    summary:
      "Review workforce composition, compensation, department performance, attrition, and attendance patterns.",
    problem:
      "Explore workforce measures across employee, department, manager, and state groupings.",
    dataset:
      "The notebook uses HRDataset_v14.csv with employee-level fields such as department, salary, performance, absences, and employment status.",
    tools: ["Python", "Pandas", "Jupyter"],
    cleaning:
      "The README documents missing-value and dataset-structure checks but does not describe a complete cleaning protocol.",
    approach: [
      "Compare salary and performance summaries across departments and states.",
      "Explore attrition, attendance, gender, and workforce distribution.",
      "Produce a dashboard-style summary from the notebook analyses.",
    ],
    metrics: [],
    findings: [],
    repository: "https://github.com/disha2093/HR-Dataset-Analysis-Employee-Insights",
    repositoryName: "HR-Dataset-Analysis-Employee-Insights",
    documentationNote:
      "This is an exploratory portfolio exercise on employee-level data, not a basis for employment or promotion decisions.",
  },
  {
    slug: "hospital-operations-analysis",
    title: "Hospital Operations Analysis",
    category: "Python · Healthcare Operations",
    summary:
      "Join patient, doctor, appointment, treatment, and billing records to inspect data quality and operational patterns.",
    problem:
      "Bring related hospital tables together and make appointment, department, treatment, and billing patterns easier to explore.",
    dataset:
      "The repository contains five CSV files for patients, doctors, appointments, treatments, and billing. Provenance and row counts are not documented.",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib"],
    cleaning:
      "The README lists column standardization, date and time conversion, missing and duplicate checks, and validation of appointment, payment, cost, and email fields.",
    approach: [
      "Join the related datasets into a consolidated analysis table.",
      "Review patients, doctors, appointments, departments, treatments, and billing.",
      "Explore monthly trends and statistical relationships with visual summaries.",
    ],
    metrics: [],
    findings: [],
    repository: "https://github.com/disha2093/Hospital-Data-Analysis-",
    repositoryName: "Hospital-Data-Analysis-",
    documentationNote:
      "The repository README does not state dataset provenance or publish numeric findings; treat the work as exploratory analysis.",
  },
  {
    slug: "customer-shopping-churn",
    title: "Customer Shopping & Churn EDA",
    category: "Python · EDA & Churn",
    summary:
      "Profile shopping behavior, test hypotheses, and examine links between delivery, ratings, and churn.",
    problem:
      "Analyze customer behavior while checking raw records for missing, duplicate, invalid, and outlier values.",
    dataset:
      "The repository contains raw and cleaned customer behavior CSV files; the README does not identify the original source or row count.",
    tools: ["Python", "Pandas", "Statistical testing", "Matplotlib"],
    cleaning:
      "The README documents checks for missing values, duplicates, invalid values, outliers, and inconsistent calculations.",
    approach: [
      "Compare spending patterns across membership groups.",
      "Test questions about delivery time and customer ratings.",
      "Review how customer ratings relate to churn and export summary tables and charts.",
    ],
    metrics: [],
    findings: [
      "The README reports the highest average spend among Gold members.",
      "It describes an association between longer delivery time and lower ratings.",
      "It reports that lower ratings are strongly linked with churn in the analyzed data.",
    ],
    repository: "https://github.com/disha2093/CodeAlpha-Internship-task-2",
    repositoryName: "CodeAlpha-Internship-task-2",
    documentationNote:
      "The reported relationships are associations from the project analysis and do not establish causation.",
  },
  {
    slug: "food-delivery-python-dashboard",
    title: "Food Delivery Sales & Customer Experience",
    category: "Python · Sales Visualization",
    summary:
      "Build a dashboard to surface monthly sales, city performance, category profit, and delivery-time patterns.",
    problem:
      "Turn order-level data into a visual story about sales, profit, delivery, and customer ratings.",
    dataset:
      "The repository includes food_delivery_sales.csv; its README does not document the dataset source or row count.",
    tools: ["Python", "Pandas", "Matplotlib", "Jupyter"],
    approach: [
      "Summarize sales performance by month, city, and category.",
      "Compare profit patterns and delivery time with customer ratings.",
      "Export a one-page dashboard and supporting charts.",
    ],
    metrics: [],
    findings: [
      "The README identifies October 2025 as the strongest sales month.",
      "It lists Delhi as the highest-sales city and North Indian as the highest-profit category.",
      "It describes a negative relationship between delivery time and customer ratings.",
    ],
    repository: "https://github.com/disha2093/CodeAlpha-Internship-task-3",
    repositoryName: "CodeAlpha-Internship-task-3",
    screenshot:
      "https://raw.githubusercontent.com/disha2093/CodeAlpha-Internship-task-3/main/Food_Delivery_Dashboard.png",
    screenshotAlt: "Python food delivery sales and customer experience dashboard",
    documentationNote:
      "The findings are reported in the project README and have not been recalculated from its CSV.",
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

export const education = [
  {
    qualification: "Master of Business Administration (MBA)",
    institution: "Amity University",
    period: "Pursuing",
    mark: "MBA",
  },
  {
    qualification: "Bachelor of Commerce (B.Com)",
    institution: "Delhi University",
    period: "2021–2024",
    mark: "B.Com",
  },
];

export const certifications = [
  { title: "Advanced Excel for Data Analysis and MIS Reporting", issuer: "GTEC", year: "2026" },
  { title: "SQL for Data Analysis", issuer: "HackerRank", year: "2026" },
  { title: "Microsoft Power BI Data Analyst", issuer: "Microsoft Learn", year: "2026" },
  { title: "Data Analytics Job Simulation", issuer: "Deloitte (Forage)", year: "" },
];

