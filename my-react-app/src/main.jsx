import React from 'react';
import ReactDOM from "react-dom/client";
import './index.css';
import App from './App.jsx';
import Navbar from './App.jsx';
import Greeting from './greeting.jsx';
import Counter from  './counter.jsx'

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
       
        <App />
        <Greeting name={"Karthikeyan"} />
        <Counter />   
    </React.StrictMode>
);