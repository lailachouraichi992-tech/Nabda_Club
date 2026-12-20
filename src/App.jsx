import { Routes, Route } from "react-router-dom";

import Nabda from "./components/nabda";
import Activitessportives from "./components/activitessportives";
import Activitescreatives from "./components/activitescreatives";
import Fitness from "./components/fitness";
import Yoga from "./components/yoga";








function App() {

  return (

    <Routes>

      <Route path="/" element={<Nabda />} />
      <Route path="/Nabda" element={<Nabda />} />
      <Route path="/Activitescreatives" element={<Activitescreatives />} />
      <Route path="/Activitessportives" element={<Activitessportives />} />
      <Route path="/Fitness" element={<Fitness />} />
     <Route path="/Yoga" element={<Yoga />} />


    </Routes>
  );
}

export default App;