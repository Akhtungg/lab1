import './App.css';
import { Routes, Route } from 'react-router-dom';
import Header from './components/header'
import Main from './components/main'
import About from './components/about'

const root = document.getElementById("root")

function App() {
    return (
        
    <div>
    <Header/>
        <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/about" element={<About />} />
        </Routes>
    </div>
    );
}

export default App;
