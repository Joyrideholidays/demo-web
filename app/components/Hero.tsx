"use client";
import { useState } from "react";
export default function Hero(){
 const [destination,setDestination]=useState("");
 const [date,setDate]=useState("");
 const [guests,setGuests]=useState("2 adults");
 return <section id="home" className="relative isolate overflow-hidden bg-[#102b57] text-white pt-32 pb-20 md:pt-40 md:pb-28">
 <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081c40] via-[#123e78] to-[#1769a0]"/>
 <div className="container">
 <div className="max-w-3xl">
 <p className="uppercase tracking-[.25em] text-sm text-blue-200 mb-4">Your World, Your Way.</p>
 <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">Extraordinary holidays.<br/>Made just for you.</h1>
 <p className="text-lg text-blue-100 mb-8">Discover handpicked destinations, personalized itineraries and expert travel planning with JoyRide Holidays.</p>
 </div>
 <form className="bg-white text-slate-900 rounded-2xl p-5 grid gap-4 md:grid-cols-4 shadow-2xl items-end" onSubmit={e=>{e.preventDefault();const message="Hi JoyRide Holidays! Please customize a trip to "+destination+". Travel date: "+(date||"Flexible")+". Travellers: "+guests;window.location.href="https://wa.me/917974957193?text="+encodeURIComponent(message);}}>
 <label className="text-sm font-semibold">Destination<input required className="form-input mt-2" placeholder="Where to?" value={destination} onChange={e=>setDestination(e.target.value)}/></label>
 <label className="text-sm font-semibold">Travel date<input type="date" className="form-input mt-2" value={date} onChange={e=>setDate(e.target.value)}/></label>
 <label className="text-sm font-semibold">Travellers<input required className="form-input mt-2" value={guests} onChange={e=>setGuests(e.target.value)}/></label>
 <button type="submit" className="btn-primary min-h-12">Get my quotation</button>
 </form>
 <div className="flex flex-wrap gap-5 mt-8 text-sm text-blue-100"><a href="#packages" className="underline">Explore holiday packages</a><span>Tailor-made trips</span><span>Dedicated travel support</span></div>
 </div></section>
}
