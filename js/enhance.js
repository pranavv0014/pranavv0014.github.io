/* Enhancement layer: cursor spotlight, 3D tilt, magnetic buttons, heading reveal */
(function(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||matchMedia("(hover: none)").matches)return;
  var b=document.body,s=document.createElement("div");s.className="spot-glow";b.appendChild(s);
  addEventListener("pointermove",function(e){b.classList.add("has-pointer");b.style.setProperty("--mx",e.clientX+"px");b.style.setProperty("--my",e.clientY+"px")},{passive:true});
  var tilt=document.querySelectorAll(".proj-shell,.photo-wrap,.cta-box,.stats>*,.skill-grid>*,.form,.reach");
  tilt.forEach(function(el){
    el.classList.add("tilt");
    el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      el.style.setProperty("--ry",((x-.5)*8).toFixed(2)+"deg");el.style.setProperty("--rx",((.5-y)*8).toFixed(2)+"deg");
      el.style.setProperty("--sx",(x*100)+"%");el.style.setProperty("--sy",(y*100)+"%")});
    el.addEventListener("pointerleave",function(){el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg")});
  });
  document.querySelectorAll(".cta,.hero-actions .pill").forEach(function(el){
    el.addEventListener("pointermove",function(e){var r=el.getBoundingClientRect();el.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.25-3)+"px)"});
    el.addEventListener("pointerleave",function(){el.style.transform=""});
  });
})();
document.addEventListener("DOMContentLoaded",function(){
  var h=document.querySelectorAll(".block-head");
  if(!("IntersectionObserver" in window)){h.forEach(function(x){x.classList.add("in")});return}
  var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.5});
  h.forEach(function(x){io.observe(x)});
});
