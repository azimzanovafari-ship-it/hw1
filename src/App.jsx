import './app.css';
import Header from "./components/Header";
import Banner from "./components/Banner";
import About from './components/About';
import Products from './components/Products';
import Simple from './components/Simple';

export default function App() {
  return (
    <div>
        <Header />
        <Banner />
        <About />
        <Products />
        <Simple/>
    </div>
  )
}

