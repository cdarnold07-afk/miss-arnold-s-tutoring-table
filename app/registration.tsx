"use client";
import Link from "next/link";
import {useEffect,useState} from "react";

const tiers = [
  {until:"2026-12-25", dates:"Dec 21–24", off:75, fee:"$7.50"},
  {until:"2026-12-28", dates:"Dec 25–27", off:50, fee:"$15"},
  {until:"2026-12-31", dates:"Dec 28–30", off:35, fee:"$19.50"},
  {until:"2027-01-02", dates:"Dec 31–Jan 1", off:20, fee:"$24"}
];
function activeTier(now: Date) {
  const day = new Intl.DateTimeFormat("sv-SE",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).format(now);
  return day < "2026-12-21" ? undefined : tiers.find(t=>day<t.until);
}
export default function Registration({banner=false}:{banner?:boolean}) {
  const [current,setCurrent]=useState<ReturnType<typeof activeTier>>(undefined);
  useEffect(()=>{
    const refresh=()=>setCurrent(activeTier(new Date()));
    refresh();
    const timer=setInterval(refresh,10000);
    window.addEventListener("focus",refresh);
    return ()=>{clearInterval(timer);window.removeEventListener("focus",refresh)};
  },[]);
  if(banner) return <div className="topbar" style={{height:"auto",minHeight:34}}>
    <Link href="/pricing">{current ? <>New Year registration • {current.fee} today ({current.off}% off) →</> : <>Tutoring $45/hour • See all rates →</>}</Link>
  </div>;
  return <section className="section-wrap" style={{maxWidth:840,paddingBlock:"2rem"}}>
    <p className="eyebrow">New students • One-time registration</p>
    <h2>{current ? "New Year registration special" : "Getting started"}</h2>
    <p>Registration is normally <strong>$30 per student</strong> and covers enrollment, individual planning and progress tracking. The <strong>60-minute pre-assessment is $45</strong> and billed separately.</p>
    {current && <>
      <p><strong>Today’s registration fee is {current.fee}.</strong> Pay the fee and book your assessment during the same offer period to qualify. Your appointment can be in January.</p>
      <table style={{width:"100%",borderCollapse:"collapse",textAlign:"center",fontSize:"clamp(.85rem,3.5vw,1rem)",marginBottom:16}}>
        <caption style={{paddingBottom:10}}>December 2026 – January 2027 · Eastern time</caption>
        <thead style={{background:"var(--green)",color:"white"}}><tr><th style={{padding:8}}>Sign up</th><th>Discount</th><th>You pay</th></tr></thead>
        <tbody>{tiers.map(t=><tr key={t.until} style={{background:t===current?"var(--sage)":"transparent",borderBottom:"1px solid var(--line)"}}>
          <th scope="row" style={{padding:"10px 0"}}>{t.dates}{t===current && <small> · Now</small>}</th><td>{t.off}% off</td><td><strong>{t.fee}</strong></td>
        </tr>)}<tr><th scope="row" style={{paddingTop:8}}>Jan 2 onward</th><td>Regular</td><td>$30</td></tr></tbody>
      </table>
    </>}
    <p>Registration becomes nonrefundable once enrollment preparation begins. To register, text <strong>TUTOR TIME</strong> to <a className="text-link" href="sms:+18035803011">803-580-3011</a> or call and leave a voicemail.</p>
    <Link className="button primary" href="/preassessment">Book a Pre-Assessment →</Link>
  </section>;
}
