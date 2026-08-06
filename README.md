<div align="center">
  <img src="./ssg-app/public/logo.png" alt="CIT-U SSG Logo" width="120" />
  <h1>CIT-U Supreme Student Government Website</h1>
  <p>The official digital platform for the student body of the Cebu Institute of Technology – University.</p>
  
  <div>
    <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  </div>
</div>

<br />

## 📌 About The Project

The SSG website is a digital platform created by the SSG representatives to improve communication, accessibility, and transparency between the Supreme Student Government and the Technologians (the student community). It serves as a central hub for important announcements, legislative sessions, student services, and government transparency.

### ✨ Key Features
- **📝 Transparency** – Share plans, executive orders, and legislative resolutions openly with all students.
- **🏛 Government Structure** – Detailed overviews of the Executive, Legislative, and Judiciary branches.
- **📅 Session Records** – Public logs of student government sessions, minutes, and outcomes.
- **🔒 Secure Admin Dashboard** – A protected portal for SSG officers to manage website content using Supabase authentication and Row Level Security.
- **📱 Responsive Design** – A fully responsive experience built with Tailwind CSS and Shadcn UI, optimized for desktop and mobile.

---

## 🛠 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Database & Auth**: [Supabase](https://supabase.com/)
- **Hosting**: [Vercel](https://vercel.com/)

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/CIT-U-SSG-WEBSITE/CIT-U-SSG-Website.git
   cd CIT-U-SSG-Website/ssg-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env.local` file inside the `/ssg-app` directory and add your Supabase keys (contact the project lead for these keys):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

---

## 📖 Developer Guide
If you are contributing to this project, please read our [**Developer Guide (DEVELOPER_GUIDE.md)**](./DEVELOPER_GUIDE.md) before starting. It contains critical information regarding:
- Git Workflow (branching and PR rules)
- Design Tokens (Colors, Fonts, Sizes)
- Component Creation Flow

---

## ☁️ Deployment

This project is configured to be seamlessly deployed on **Vercel**. 
1. Import the repository into Vercel.
2. Ensure the **Framework Preset** is set to `Next.js`.
3. Set the **Root Directory** to `ssg-app`.
4. Add the Supabase Environment Variables in the Vercel dashboard.
5. Click **Deploy**.

---

## 🤝 Built & Maintained By
The 41st Supreme Student Government Representatives of CIT-U, committed to serving and empowering the Technologians.
