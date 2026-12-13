import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_ITEMS } from "@/lib/site";
export function SiteHeader(){
 const [scrolled,setScrolled]=useState(false),[open,setOpen]=useState(false);
 const pathname=useRouterState({select:s=>s.location.pathname});
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{const sync=()=>setScrolled(window.scrollY>35);sync();window.addEventListener("scroll",sync,{passive:true});return()=>window.removeEventListener("scroll",sync)},[]);
 useEffect(()=>{if(!open)return;const escape=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};document.addEventListener("keydown",escape);return()=>document.removeEventListener("keydown",escape)},[open]);
 return <header className="r-header" data-scrolled={scrolled} data-menu={open}>
  <div className="r-header__bar"><div className="r-brand"><Logo/></div>
   <nav aria-label="Main navigation" className="r-nav">{NAV_ITEMS.map(i=><Link key={i.to} to={i.to}>{i.label}</Link>)}</nav>
   <Link className="quote-action r-header__quote" to="/contact">Get a Quote</Link>
   <button type="button" className="r-mobile-trigger" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="r-mobile-nav" onClick={()=>setOpen(!open)}>{open?<X size={21}/>:<Menu size={21}/>}</button>
  </div>
  {open&&<nav id="r-mobile-nav" aria-label="Mobile navigation" className="r-mobile-panel">{NAV_ITEMS.map(i=><Link onClick={()=>setOpen(false)} key={i.to} to={i.to}>{i.label}<ArrowUpRight size={15}/></Link>)}<Link onClick={()=>setOpen(false)} className="quote-action" to="/contact">Get a Quote</Link></nav>}
 </header>
}