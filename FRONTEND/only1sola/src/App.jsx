// import './App.css'
// import LoginPage from './component/Admin/LoginPage';
// import AdminDashboard from './component/Admin/AdminDashboard';

// function App() {
//   return (
//     <div>
//       {/* <LoginPage /> */}
//       <AdminDashboard />
//     </div>
//   );
// }

// export default App;

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './component/Admin/LoginPage';

// Import your Layout
import AdminDashboard from './component/Admin/AdminDashboard';

// Import your Views
import { DashboardOverview } from "./component/Admin/views/DashboardOverview";
import { ProjectsManager } from "./component/Admin/views/ProjectsManager";
import { MessagesInbox } from "./component/Admin/views/MessagesInbox";
import { ProfileEditor } from "./component/Admin/views/ProfileEditor";

function App() {
  return (
    // BrowserRouter MUST wrap the components that use routing hooks
      <Routes>
        {/* The AdminDashboard acts as the layout wrapper */}
        <Route path="/admin" element={<AdminDashboard />}>
          
          {/* Index route: This loads by default when visiting /admin */}
          <Route index element={<DashboardOverview />} />
          
          {/* Sub-routes */}
          <Route path="projects" element={<ProjectsManager />} />
          <Route path="messages" element={<MessagesInbox />} />
          <Route path="profile" element={<ProfileEditor />} />
          
          {/* Placeholders for other routes */}
          <Route path="settings" element={<div className="p-10 text-white">Settings View Coming Soon</div>} />
        </Route>
        
        {/* If the user goes to a route that doesn't exist, redirect to /admin */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
  );
}

export default App;