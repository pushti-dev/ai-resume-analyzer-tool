import Navbar from "~/Components/Navbar";
import { resumes } from "~/Components";
import type { Route } from "./+types/home";
import ResumeCard from "~/Components/ResumeCard";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your job applications" },
  ];
}

export default function Home() {
  return <main className="bg-gradient">
    <section className="main-section">
      <Navbar />

      <div className="page-heading py-16" >
        <h1>Track your Application & Resume Ratings</h1>
        <h2>Review your Submissions and AI powered feedback </h2>
        </div>
    
    {resumes.length >0 && (
       <div className="resumes-section">
         {resumes.map((resume) => (
     <ResumeCard key= {resume.id} resume={resume} />
    ))}
        </div>

    )}
   

    
   </section>
  </main>
}
