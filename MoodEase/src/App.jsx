import {BrowserRouter} from 'react-router-dom';
import { Route,Routes } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import HeroSection from './Components/HeroSection/HeroSection';
import './App.css'
import AboutUsPage from './Components/AboutUs/AboutUsPage';
import Contact from './Components/Contact/Contact';
import WellnessHubPage from './Components/WellnessHub/WellnessHubPage';
import AICompanionPage from './Components/AICompanionPage/AICompanionPage';
import TeenStoriesPage from './Components/TeenStoriesPage/TeenStoriesPage';
import StudyHacksPage from './Components/StudyHacksPage/StudyHacksPage';
import QuickGames from './Components/QuickGame/QuickGames';
import MoodCalendar from './Components/MoodCalendar';
import MoodAnalytics from './Components/MoodAnalytics';
import RelaxationPage from './Components/RelaxationPage';
import HappyFoodPage from './Components/HappyFoodPage';
import EnergyBoosterPage from './Components/EnergyBoosterPage';
import WeekendPlansPage from './Components/WeekendPlansPage';

const App = () => {
  return (
    <>
        <BrowserRouter>
        <Navbar/>
        <Routes>
            <Route path='/' element={<><HeroSection/></>}/>
            <Route path="/aboutus" element={<><AboutUsPage/></>}/>
            <Route path="/contact" element={<><Contact/></>}/>
            <Route path="/wellnesshub" element={<><WellnessHubPage/></>}/>
            <Route path="/aicompanion" element={<><AICompanionPage/></>}/>
            <Route path="/teenstoriespage" element={<><TeenStoriesPage/></>}/>
            <Route path="/studyhackspage" element={<><StudyHacksPage/></>}/>
            <Route path="/quickgames" element={<><QuickGames/></>}/>
            <Route path="/moodcalendar" element={<MoodCalendar/>}/>
            <Route path="/moodanalytics" element={<MoodAnalytics/>}/>
            <Route path="/relaxations" element={<RelaxationPage/>}/>
            <Route path="/happyfood" element={<HappyFoodPage/>}/>
            <Route path="/energy" element={<EnergyBoosterPage/>}/>
            <Route path="/weekend"element={<WeekendPlansPage/>}/>
           
            
        </Routes>
        </BrowserRouter>
      
    </>
  )
}

export default App
