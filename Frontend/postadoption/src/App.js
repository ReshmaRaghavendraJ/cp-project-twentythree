import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import Login from './Components/Login';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Admindashboard from "./Components/Admindashboard";
import Addorphanages from "./Components/Addorphanages";
import Addorphanagestaffs from './Components/Addorphanagestaffs';
import Addgovtstaffs from './Components/Addgovtstaffs';
import Viewchildprofile from './Components/Viewchildprofile';
import Orphanstaffsdashboard from "./Components/Orphanstaffsdashboard";
import Managechildparent from './Components/Managechildparent';
import Viewchildreport from './Components/Viewchildreport';
import Updatepasswd from './Components/Updatepasswd';
import Govtstaffsdashboard from "./Components/Govtstaffsdashboard";
import Viewchildprof from './Components/Viewchildprof';
import Submitreport from './Components/Submitreport';
import Updatepassword from './Components/Updatepassword';
import Viewcharts from "./Components/Viewcharts";


export default function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Contact" element={<Contact />} />

          <Route path="Admindashboard" element={<Admindashboard/>}>
           <Route path="Addorphanages" element={<Addorphanages/>} />
            <Route path="Addorphanagestaffs" element={<Addorphanagestaffs/>} />
             <Route path="Addgovtstaffs" element={<Addgovtstaffs/>} />
             <Route path="Viewchildprofile" element={<Viewchildprofile/>} />
              <Route path="Viewcharts" element={<Viewcharts/>} />
          </Route>

          <Route path="Orphanstaffsdashboard" element={<Orphanstaffsdashboard/>}>
          <Route path="Managechildparent" element={<Managechildparent/>} />
          <Route path="Viewchildreport" element={<Viewchildreport/>} />
          <Route path="Updatepasswd" element={<Updatepasswd/>} />
          </Route>


          <Route path="Govtstaffsdashboard" element={<Govtstaffsdashboard/>}>
           <Route path="Viewchildprof" element={<Viewchildprof/>} />
            <Route path="Submitreport" element={<Submitreport/>} />
             <Route path="Updatepassword" element={<Updatepassword/>} />
          </Route>

        </Routes>
      </Router>
      <ToastContainer />
    </>
  );
}
