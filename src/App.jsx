import './App.css'
import Jobs from './pages/user/jobs/Jobs'
import JobDeatails from './pages/user/jobs/JobDeatails'
import { Routes, Route } from 'react-router-dom'
import Navbar from './pages/Navbar/Navbar'
import UserLayout from './Layout/UserLayout'
import ApplyJob from './pages/ApplyNow/ApplyJob'
import Profile from './pages/Profile/profile'
import Application from './pages/Applications/Application'
import SavedJobs from './pages/SavedJob/SavedJobs'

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

        {/* admin Routes  */}
      </Routes>
    </div>
  )
}

export default App
