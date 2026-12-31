import './App.css'
import Jobs from './pages/user/jobs/Jobs'
import JobDeatails from './pages/user/jobs/JobDeatails'
import { Routes, Route } from 'react-router-dom'
import UserLayout from './Layout/UserLayout'
import ApplyJob from './pages/user/ApplyNow/ApplyJob'
import Profile from './pages/user/Profile/Profile'
import Application from './pages/user/Applications/Application'
import SavedJobs from './pages/user/SavedJob/SavedJobs'
import EmployerLayout from './Layout/EmployerLayout'
import Dashboard from './pages/employer/Dashboard/Dashboard'
import EmployerJobs from './pages/employer/Jobs/EmployerJobs'
import CreateJob from './pages/employer/Jobs/CreateJob'
import EmployerApplications from './pages/employer/Applications/EmployerApplications'
import EmployerCandidates from './pages/employer/Candidates/EmployerCandidates'
import AiScreening from './pages/employer/AiScreening/AiScreening'
import CompanyProfile from './pages/employer/Company/CompanyProfile'
import Settings from './pages/employer/Settings/Settings'
import AdminLayout from './Layout/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import Users from './pages/admin/Users'
import Companies from './pages/admin/Companies'
import JobMetadata from './pages/admin/JobMetadata'
import AdminSettings from './pages/admin/AdminSettings'


function App() {

  return (
    <div>
      <Routes>
        {/* User Routes  */}
        <Route element={<UserLayout />}>
          <Route path='/' element={<Jobs />} />
          <Route path='/jobs/:id' element={<JobDeatails />} />
          <Route path='/apply/:id' element={<ApplyJob />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/applications' element={<Application />} />
          <Route path='/saved-jobs' element={<SavedJobs />} />


        </Route>

        {/* Employer Routes  */}
        <Route path='/employer' element={<EmployerLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='jobs' element={<EmployerJobs />} />
          <Route path='jobs/create' element={<CreateJob />} />
          <Route path='applications' element={<EmployerApplications />} />
          <Route path='candidates' element={<EmployerCandidates />} />
          <Route path='ai-screening' element={<AiScreening />} />
          <Route path='company' element={<CompanyProfile />} />
          <Route path='settings' element={<Settings />} />
        </Route>

        {/* admin Routes  */}
        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path='users' element={<Users />} />
          <Route path='companies' element={<Companies />} />
          <Route path='job-metadata' element={<JobMetadata />} />
          <Route path='settings' element={<AdminSettings />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
