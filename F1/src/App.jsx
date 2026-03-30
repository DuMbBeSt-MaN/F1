import { useState } from "react";
import "./index.css";
import Home from "./homePage.jsx"
import {motion} from "framer-motion";

function App(){
    const [activeIndex,setActiveIndex]=useState(-1);
    const content=["Mercedes’ modern F1 revival started with the creation of a works squad for 2010 - the platform for a meteoric rise up the Grand Prix order. The team generated huge excitement from the off with the sensational return of Michael Schumacher, but headlines soon followed on track: three podiums in their debut season, all via Nico Rosberg - who then claimed a breakthrough pole/victory double at China in 2012.\nThe following season he was paired with Lewis Hamilton, the duo going on to stage some epic title battles as the Silver Arrows swept all before them to become one of the most dominant forces of the modern F1 era – until Red Bull came and stole that crown. Nevertheless, with proven race-winner George Russell now partnered by rising star Kimi Antonelli, Mercedes remain very much one of the teams to beat…","Red Bull were no strangers to F1 - as sponsors - prior to formally entering as a works team in 2004. Nonetheless, the scale of their success over the following decade was staggering. After a first podium in 2006, the team hit their stride in 2009, claiming six victories and second in the constructors' standings. Over the next four seasons they were a tour de force, claiming consecutive title doubles between 2010 and 2013, with Sebastian Vettel emerging as the sport's youngest quadruple champion. Now they are recapturing that glory with an equally exciting talent – one named Max Verstappen…","For many, Ferrari and Formula 1 racing have become inseparable. The only team to have competed in every season since the world championship began, the Prancing Horse has grown from the humble dream of founder Enzo Ferrari to become one of the most iconic and recognised brands in the world. Success came quickly through the likes of Alberto Ascari and John Surtees, and continued – in amongst leaner times – with Niki Lauda in the 1970s and then Michael Schumacher in the 2000s, when Ferrari claimed a then unprecedented five consecutive title doubles, securing their status as the most successful and decorated team in F1 history...","Since entering the sport in 1966 under the guidance and restless endeavour of eponymous founder Bruce, McLaren's success has been nothing short of breathtaking. Five glittering decades have yielded countless victories, pole positions and podiums, not to mention nine constructors' championships. What's more, some of the sport's greatest drivers made their names with the team, including Emerson Fittipaldi, Ayrton Senna, Mika Hakkinen and Lewis Hamilton...","Alpine may be a relatively new name to Formula 1, but Renault’s famous sportscar arm has plenty of motorsport heritage. The 2021 rebrand of the team marked the next step in Renault’s F1 revival, begun in 2016 with the takeover of the then-Lotus squad. Already race winners in their new guise, regular podiums and a tilt at the title must be their next target…"];
    const cars=["./src/assets/2025mercedescarright.avif","./src/assets/redbull.avif","./src/assets/ferrari.avif","./src/assets/mclaren.avif","./src/assets/alpine.avif"];
    return (
        <>
        <div className="header">
            <img className="logo" src="/F1 logo.png" alt="F1 Logo"></img>
            <h1 className="title">Formula 1 Racing Teams</h1>
        </div>
        <menu className="navbar">
            <button className={`${activeIndex===0?"navbut active":"navbut"}`} onClick={()=>setActiveIndex(0)}>Mercedes</button>
            <button className={`${activeIndex===1?"navbut active":"navbut"}`} onClick={()=>setActiveIndex(1)}>Red Bull Racing</button>
            <button className={`${activeIndex===2?"navbut active":"navbut"}`} onClick={()=>setActiveIndex(2)}>Ferrari</button>
            <button className={`${activeIndex===3?"navbut active":"navbut"}`} onClick={()=>setActiveIndex(3)}>McLaren</button>
            <motion.button className={`${activeIndex===4?"navbut active":"navbut"}`} onClick={()=>setActiveIndex(4)} animate={{opacity:1}}>Alpine</motion.button>
        </menu>
        {activeIndex>=0?(
            <div className="container">
            <div className="Content">
                <p>{content[activeIndex]}</p>
            </div>
            <img className="carimg" src={cars[activeIndex]} alt="Car Image"></img>
            <h1 className="drivers">Drivers</h1>
        </div>
        ):
        <Home/>
        }
        </>
    )
}
export default App;