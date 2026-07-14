import { motion } from "framer-motion";
import Typed from "typed.js";
import { useEffect, useRef } from "react";


export default function Intro({onNext}) {


const typedElement = useRef(null);



useEffect(()=>{


const typed = new Typed(typedElement.current,{

strings:[

"Hi...",
"Ada sesuatu yang ingin aku sampaikan.",
"Sebuah permintaan maaf dari hatiku untuk kamu."

],

typeSpeed:50,
backSpeed:20,
backDelay:1800,
showCursor:true


});


return()=>typed.destroy();


},[]);





return (

<div className="
relative
h-screen
bg-[#120D0B]
flex
items-center
justify-center
overflow-hidden
px-4
">



{/* Ambient Light */}

<div className="
absolute
top-[-200px]
left-1/2
-translate-x-1/2
w-[700px]
h-[700px]
rounded-full
bg-[#D4AF7A]
opacity-10
blur-[180px]
"/>



<div className="
absolute
bottom-[-200px]
right-[-100px]
w-[500px]
h-[500px]
rounded-full
bg-[#C98B8B]
opacity-20
blur-[160px]
"/>





<motion.div

initial={{

opacity:0,
y:40

}}

animate={{

opacity:1,
y:0

}}

transition={{

duration:1.2

}}

className="
relative
z-10
text-center
max-w-3xl
px-8
"

>



<p className="
uppercase
tracking-[8px]
text-xs
text-[#D4AF7A]
">

A Message From My Heart

</p>




<h1 className="
mt-8
text-6xl
md:text-7xl
font-serif
text-[#F7EFE7]
">

I'm Sorry

<br/>

My Love

</h1>




<div

ref={typedElement}

className="
mt-10
text-xl
text-white/70
h-10
"

/>






<motion.button

whileHover={{

scale:1.08

}}

whileTap={{

scale:.95

}}

onClick={onNext}


className="
mt-14
px-14
py-4
rounded-full
bg-[#D4AF7A]
text-[#120D0B]
font-semibold
tracking-wide
shadow-xl
"

>

Read My Apology

</motion.button>



</motion.div>



</div>


)

}