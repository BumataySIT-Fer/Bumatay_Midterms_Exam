
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import About from './Links/About';
import BookRequest from './Links/BookRequest';
import Contact from './Links/Contact';
import EventFeedback from './Links/EventFeedback';
import Home from './Links/Home';
import Services from './Links/Services';
import NavBar from './Links/NavBar';



function App() {
  return (
  <>
<BrowserRouter>
<NavBar/>
<Routes>

<Route path="/"element={<Home/>}/>
<Route path="/about"element={<About/>}/>
<Route path="/services"element={<Services/>}/>
<Route path="/eventfeedback"element={<EventFeedback/>}/>
<Route path="/bookrequest"element={<BookRequest/>}/>
<Route path="/contact"element={<Contact/>}/>


</Routes>
</BrowserRouter>  
  </>
  );
}

export default App;
