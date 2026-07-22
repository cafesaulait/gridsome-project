import { gsap } from "gsap";
import "../css/style.css";
import "../favicon.ico";

// ma premiere timeline avec gsap
gsap.timeline().to(".box", { rotation: 0, x: 0, y:0, duration: 1 })
    .to(".duck", {duration: 1, rotation: 360, x: 0, opacity: 1, ease: "power1.out"})
    .to(".duck", {duration: 1.25, y:10, repeat: -1, yoyo:true, ease: "power1.inOut"});