import {useNavigate } from "react-router-dom";
import Navbarss from "./Navbarss";
import { toast } from "react-toastify";
import { useState } from "react";
import axios from "axios";

export default function Login() 
{
    const[emailid,setEmailid]=useState('');
    const[password,setPassword]=useState('');
    const usertypes=["Admin","Govtstaffs","Orphanagestaffs"];
    const[selectedtype,setSelectedtype]=useState('');

    const navigate=useNavigate('');

    function handleLoginCheck(e)  /* Login Check */
  { 
    e.preventDefault();
      if(selectedtype==="Admin" || selectedtype==="admin")
      {
        axios
        .get(`http://localhost:8080/adminlogincheck/${emailid}/${password}`)
        .then((res)=>{
          sessionStorage.setItem('admnid',res.data.adminid);
          navigate('/Admindashboard');
        })
        .catch((err)=>{
          toast.error(err.response.data);
        });
      }
      if(selectedtype==="Govtstaffs" || selectedtype==="govtstaffs")
      {
        axios
        .get(`http://localhost:8080/govtstaffslogincheck/${emailid}/${password}`)
        .then((res)=>{
          sessionStorage.setItem('gvtstafid',res.data.govtstaffid);
          navigate('/Govtstaffsdashboard');
        })
        .catch((err)=>{
          toast.error(err.response.data);
        });
      }
       if(selectedtype==="Orphanagestaffs" || selectedtype==="orphanagestaffs")
      {
        axios
        .get(`http://localhost:8080/orphanagestaffslogincheck/${emailid}/${password}`)
        .then((res)=>{
          sessionStorage.setItem('orphanstfid',res.data.orphanstaffid);
          navigate('/Orphanstaffsdashboard');
        })
        .catch((err)=>{
          toast.error(err.response.data);
        });
      }
  }


  return (
    <>
      <Navbarss/>
<div className="bg-pink-100 flex justify-center items-center h-screen">
<div className="w-1/2 h-screen hidden lg:block">
  <img src="https://gsbagga.com/wp-content/uploads/2020/07/woman-carrying-baby-at-beach-during-sunset-51953.jpg" alt="Placeholder Image" class="object-cover w-full h-full"/>
</div>
<div className= "lg:p-36 md:p-52 sm:20 p-8 w-full lg:w-1/2">
  <h1 className="text-2xl font-semibold mb-4 text-center text-pink-800">Login Page</h1>
  <form action="#" method="POST">
    <div className="mb-4 bg-pink-100">

       <label htmlFor="usertype" className="block text-gray-700 font-medium mb-1">
                Select User Type
              </label>
              <select
                id="usertype"
                value={selectedtype}
                onChange={(e) => setSelectedtype(e.target.value)}
                className="w-full border border-gray-300 rounded-md py-2 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Choose Option --</option>
                {usertypes.map((type, index) => (
                  <option key={index} value={type}>{type}</option>
                ))}
              </select><br></br><br></br>

      <label for="username" className="block text-gray-600">Username</label>
      <input type="text" id="username" value={emailid} onChange={(e)=>setEmailid(e.target.value)} name="username" className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500" autocomplete="off"/>
    </div>
    <div className="mb-4">
      <label for="password" className="block text-gray-800">Password</label>
      <input type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} name="password" className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:border-blue-500" autocomplete="off"/>
    </div>
 

    <button type="submit" className="bg-red-500 hover:bg-blue-600 text-white font-semibold rounded-md py-2 px-4 w-full" onClick={handleLoginCheck}>Login</button>
  </form>
</div>
</div> 
    </>
  )
}
