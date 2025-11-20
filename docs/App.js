import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

// Style function for active links
const navLinkStyles = ({ isActive }) => ({
    color: isActive ? '#ffffff' : '#333',
    textDecoration: isActive ? 'none' : 'underline',
    fontWeight: isActive ? 'bold' : 'normal',
    padding: '5px 10px'
});

function Home() {
    return <h1>Home Page</h1>;
}

function HTML() {
    return <h1>About Page</h1>;
}

function Help() {
    return <h1>Contact Page</h1>;
}

function App() {
    return (
        <BrowserRouter>
            {/* Navigation with NavLink for active styling */}
            <nav className="topnav">
                <NavLink to="/" className="back" style={navLinkStyles}>Home</NavLink>
                <NavLink to="html.html" className="topopt" style={navLinkStyles}>HTML</NavLink>
                <NavLink to="help.html" className="topopt" style={navLinkStyles}>Help</NavLink></nav>

            <br/>
            <hr/>

            {/* Routes */}
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="html.html" element={<HTML/>}/>
                <Route path="help.html" element={<Help/>}/>
            </Routes>
        </BrowserRouter>
    );
}