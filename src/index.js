import ReactDOM from 'react-dom/client';
import './style.css';
import Navbar from './components/Navbar';
import Category from './components/category';
import Sale from './components/Sale';
import Topic from './components/topic';
import Popular from './components/popular';
import Recom from './components/recom';
import Footer from './components/Footer';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <div>
    <Navbar></Navbar>
 <Category></Category>
    <Sale></Sale>
    <Popular></Popular>
    <Topic></Topic>
    <Recom></Recom>
   <Footer></Footer>
  </div>
  
);
