
import { NavLink, Route, Routes } from "react-router";
import "./App.css";
import UserAdd from "./userAdd";
import UserList from "./userList";
import UserEdit from "./UserEdit";


export default function APP() { 

  return ( 
    <div> 
    <ul className = "nav-list">
      <li>
        <NavLink to = "/">List </NavLink> 
      </li> 

      <li> 
      <NavLink to = "/add"> Add User </NavLink>
      </li>
    </ul>
      {/* <h2> Integrate JSON Server API and Loader /Make routes and pages for add user and user list UI </h2>  */}

<Routes >
  <Route path = "/" element = {<UserList /> } /> 
  <Route path = "/add" element = {<UserAdd /> } />
  <Route path = "/edit/:id" element = {<UserEdit /> } />
  </Routes>
    </div>
  );
}
