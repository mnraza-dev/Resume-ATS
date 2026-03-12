import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "ResumeATS" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  return <main>
    <Navbar />
    <section>

      <div className="text-center p-4">
        <h1 className="text-5xl text-blue-950 font-semibold">Track Your Appplications & Resume Ratings</h1>
        <h2 className="text-2xl mt-2"> Review your submissions and check AI-powered feedback</h2>
      </div>
    </section>

    {

    }
  </main>;
}
