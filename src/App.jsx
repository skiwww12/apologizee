import { useState } from "react";

import Loading from "./components/Loading";
import Intro from "./components/Intro";
import Question from "./components/Question";
import Letter from "./components/Letter";
import Gallery from "./components/Gallery/Gallery";

export default function App() {

  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState("intro");

  if (loading) {
    return <Loading finish={() => setLoading(false)} />;
  }

  switch (page) {

    case "intro":
      return (
        <Intro
          onNext={() => setPage("question")}
        />
      );

    case "question":
      return (
        <Question
          onYes={() => setPage("letter")}
        />
      );

    case "letter":
      return (
        <Letter
          onNext={() => setPage("gallery")}
        />
      );

    case "gallery":
  return (
    <div className="min-h-screen overflow-y-auto">
        <Gallery />
    </div>
  );

    default:
      return null;

  }

}