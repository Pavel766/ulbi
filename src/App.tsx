import {Counter} from "./components/Counter";
import './styles/index.scss'
import {Suspense, useState} from "react";
import {Link, NavLink, Route, Routes} from "react-router-dom";
import {MainAsync} from './components/main/Main.async';
import {AboutAsync} from "./components/about/About.async";
import React from "react";
import {useTheme} from "./themes/useTheme";
import {classNames} from "./helpers/classnames/classNames";



const App = () => {

    const {theme, toggleTheme} = useTheme()

    return <div className={classNames('app', {hovered: true}, [theme])}>
        <Link to='/'>Main</Link>
        <Link to="/about">About</Link>

        <Suspense fallback={<div>Loading...</div>}>

        <Routes>
            <Route path="/about" element={<AboutAsync/>} />
            <Route path="/" element={<MainAsync/>} />
        </Routes>

        </Suspense>

        <Counter/>
        <button onClick={toggleTheme}>Change theme</button>
    </div>
}

export default App