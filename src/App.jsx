import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserProfile from './component/UserProfile/index.jsx'

const userDetailsList = [
  {
    uniqueNo: 1,
    imageUrl: "https://i.ibb.co/kV41R82x/profile-photo.png",
    name: "K Vivekananda Chary",
    role: "Software Developer",
  },
  {
    uniqueNo: 2,
    imageUrl: "https://assets.ccbp.in/frontend/react-js/floyd-miles-img.png",
    name: "Floyd Miles",
    role: "Software Developer",
  },
  {
    uniqueNo: 3,
    imageUrl: "https://assets.ccbp.in/frontend/react-js/esther-howard-img.png",
    name: "Esther Howard",
    role: "Software Developer",
  },
  {
    uniqueNo: 4,
    imageUrl: "https://assets.ccbp.in/frontend/react-js/devon-lane-img.png",
    name: "Devon Lane",
    role: "Software Developer",
  },
];

const App = () => (
  <div className="list-container">
    <h1 className="title">Users List</h1>
    <UserProfile userDetails={userDetailsList[0]}/> 
    <UserProfile userDetails={userDetailsList[1]}/>
    <UserProfile userDetails={userDetailsList[2]}/>
    <UserProfile userDetails={userDetailsList[3]}/>
  </div>
);

export default App