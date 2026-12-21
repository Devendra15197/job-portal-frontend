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
          {/* <Route path='/employer/dashboard' element={<EmployerDashboard />} />
          <Route path='/employer/jobs' element={<EmployerJobs />} />
          <Route path='/employer/jobs/:id' element={<EmployerJobDetails />} />
          <Route path='/employer/jobs/create' element={<CreateJob />} />
          <Route path='/employer/jobs/:id/edit' element={<EditJob />} />
          <Route path='/employer/applications' element={<EmployerApplications />} /> */}
        </Route>

        {/* admin Routes  */}
      </Routes>
    </div>
  )
}

export default App
