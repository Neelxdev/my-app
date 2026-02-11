"use client";
import Card from "../components/card"
import Body from "./bodyContent"
import  Sidebar from "./Sidebar";
import Footer from "./Footer"
import Nav from "./Nav";
import Dynamiccard from "../components/card2"
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [open, setOpen] = useState(false)
  return (
   <main>

      <header>
        <p>Identify, Get Care & Grow Healthy Plants with Us</p>
        <div className="nav">
          
        <button className="side-button"
        onClick={() => setOpen(!open)}
        
        >
        {open ? <X size={24} /> : <Menu size={20} />}
        
      </button>

        <Nav />
        </div>
      </header>
      {open && <div className="main"><Sidebar/>  <Body /></div>}
      {!open && <Body/>}
      <div className="first-card">
        <h1>What is Plantin?</h1>
        <div className="first-card-content">

        <Card text = "nbwq  bhjbjhbjnnk"/>
        <Card text = "nbwq  bhjbjhbjnnk"/>
        <Card text = "nbwq  bhjbjhbjnnk"/>
        <Card text = "nbwq  bhjbjhbjnnk"/>
        <Card text = "nbwq  bhjbjhbjnnk"/>
        <Card text = "nbwq  bhjbjhbjnnk"/>
        </div>
      </div>
      <Dynamiccard/>
      <Footer/>
        </main>
  );
}
