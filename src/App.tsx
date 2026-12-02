import React, { useState } from "react";
import { Routes, Route, Navigate, useRoutes } from "react-router-dom";
import Home from "./components/home";
import FarmQuiz from "./components/farm-quiz/FarmQuiz";
import { initialServices } from "./data/services";
import routes from "tempo-routes";

function App() {
  return (
    <>
      {/* For tempo routes */}
      {import.meta.env.VITE_TEMPO && useRoutes(routes)}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/farm-test" element={<FarmQuiz />} />
        {import.meta.env.VITE_TEMPO && <Route path="/tempobook/*" />}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
