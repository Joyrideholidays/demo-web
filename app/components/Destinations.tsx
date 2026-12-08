"use client";
import {useState} from "react";
export default function Destinations(){
  const destinations = [
    {
      name: "Kashmir",
      location: "India",
      image: "/destinations/kashmir.jpg",
      price: "15,999",
      duration: "5N/6D",
      badge: "Popular",
      badgeClass: "badge-popular",
    },
    {
      name: "Goa",
      location: "India",
      image: "/destinations/goa.jpg",
      price: "12,999",
      duration: "4N/5D",
      badge: "Best Seller",
      badgeClass: "badge-popular",
    },
    {
      name: "Kerala",
      location: "India",
      image: "/destinations/kerala.jpg",
      price: "18,999",
      duration: "5N/6D",
      badge: null,
      badgeClass: "",
    },
    {
      name: "Rajasthan",
      location: "India",
      image: "/destinations/rajasthan.jpg",
      price: "14,999",
      duration: "5N/6D",
      badge: null,
      badgeClass: "",
    },
    {
      name: "Dubai",
      location: "UAE",
      image: "/destinations/dubai.jpg",
      price: "45,999",
      duration: "4N/5D",
      badge: "International",
      badgeClass: "badge-new",
    },
    {
      name: "Thailand",
      location: "Asia",
      image: "/destinations/thailand.jpg",
      price: "35,999",
      duration: "5N/6D",
      badge: "Sale",
      badgeClass: "badge-sale",
    },
    {
      name: "Maldives",
      location: "Asia",
      image: "/destinations/maldives.jpg",
      price: "65,999",
      duration: "4N/5D",
      badge: "Honeymoon",
      badgeClass: "badge-new",
    },
    {
      name: "Singapore",
      location: "Asia",
      image: "/destinations/singapore.jpg",
      price: "55,999",
      duration: "5N/6D",
      badge: null,
      badgeClass: "",
    },
  ];
 const [query,setQuery]=useState("");
 const [region,setRegion]=useState("All");
 const [selected,setSelected]=useState<string|null>(null);
 const visible=destinations.filter(d=>(region==="All"||(region==="India"?d.location==="India":d.location!=="India"))&&(d.name+" "+d.location).toLowerCase().includes(query.toLowerCase()));
 return <section id="destinations" className="section-padding bg-slate-50"><div className="container">
 <p className="text-blue-700 font-semibold uppercase tracking-widest text-sm">Explore the world</p><h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">Find your perfect holiday</h2><p className="text-slate-600 mb-6">Choose a destination and request a personalized quotation.</p>
 <div id="packages" className="flex flex-wrap gap-3 mb-8 items-center"><input aria-label="Search packages" placeholder="Search destinations" className="form-input max-w-xs" value={query} onChange={e=>setQuery(e.target.value)}/>{["All","India","International"].map(r=><button key={r} type="button" aria-pressed={region===r} onClick={()=>setRegion(r)} className={region===r?"btn-primary":"btn-secondary"}>{r}</button>)}</div>
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{visible.map(d=><article key={d.name} className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
 <div className="bg-gradient-to-br from-blue-950 to-sky-600 text-white p-6 min-h-36 flex flex-col justify-end"><p className="text-sm text-blue-100">{d.location}</p><h3 className="text-2xl font-bold">{d.name}</h3></div>
 <div className="p-5"><p className="text-sm text-slate-500">{d.duration} · Customizable</p><p className="text-xl font-bold text-blue-900 mt-2">From ₹{d.price}</p><p className="text-xs text-slate-500 mb-4">Indicative price; subject to availability</p><button className="btn-secondary w-full" onClick={()=>setSelected(selected===d.name?null:d.name)} aria-expanded={selected===d.name}>{selected===d.name?"Hide details":"View package"}</button>{selected===d.name&&<div className="text-sm text-slate-600 mt-4">Request a tailored itinerary, hotel options, sightseeing and transfer quotation.</div>}<a className="btn-primary w-full mt-3" href={"https://wa.me/917974957193?text="+encodeURIComponent("Hi JoyRide Holidays, please send a customized "+d.name+" "+d.duration+" package quotation.")}>Enquire now</a></div></article>)}</div>
 {visible.length===0&&<p className="py-8 text-slate-600">No matching packages. Try another destination or contact us for a custom trip.</p>}
 </div></section>
}
