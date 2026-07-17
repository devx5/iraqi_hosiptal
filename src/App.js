import React from 'react';
import Nav from './Home/Nav';
import Header from './Home/Header';
import FeateurdSection from './Home/FeateurdSection';
import BestDoctorSection from './Home/BestDoctorSection';
import ReservationSection from './Home/ReservationSection';
import Testimonials from './Home/Testimonials';
import Faq from './Home/Faq';
import Footer from './Home/Footer';

function App() {
  return (
  
   <div className="App overflow-x-hidden">
    <Nav/>
<Header/>
<FeateurdSection/>
<BestDoctorSection/>
<ReservationSection/>
<Testimonials/>
<Faq/>
<Footer/>
    </div>
  );
}

export default App;
