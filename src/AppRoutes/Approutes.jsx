import { Routes, Route, BrowserRouter,   } from "react-router-dom";

 
 
import SideNavAndHeader from "../Common/SideNavAndHeader";
import Dashboard from "../Pages/Dashboard";
import Users from "../Pages/Users";

const AppRoutes = () => {
  return (
   <BrowserRouter>
      <SideNavAndHeader>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          {/* other routes */}
        </Routes>
      </SideNavAndHeader>
    </BrowserRouter>
  );
};

export default AppRoutes;
