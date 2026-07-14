import {motion, AnimatePresence} from "framer-motion";
import {useEffect,useState} from "react";
import {Heart} from "lucide-react";



export default function Loading({finish}){


const [progress,setProgress]=useState(0);




useEffect(()=>{


const timer=setInterval(()=>{


setProgress(prev=>{


if(prev>=100){


clearInterval(timer);


setTimeout(()=>{

finish();

},1000);



return 100;


}



return prev+1;


})


},40);



return()=>clearInterval(timer);



},[]);







return(


<AnimatePresence>



<motion.div


exit={{

opacity:0,
scale:1.05

}}



className="
fixed
inset-0
bg-[#120D0B]
flex
items-center
justify-center
overflow-hidden
"



>





<div className="
absolute
w-[700px]
h-[700px]
rounded-full
bg-[#C98B8B]
opacity-20
blur-[180px]
"/>





<div className="
absolute
bottom-[-200px]
right-[-100px]
w-[500px]
h-[500px]
bg-[#D4AF7A]
opacity-10
blur-[160px]
rounded-full
"/>






{
[...Array(25)].map((_,i)=>(


<motion.span


key={i}


animate={{

y:[0,-30,0],
opacity:[0,.8,0]

}}



transition={{

duration:3+i%3,
repeat:Infinity

}}



className="
absolute
w-1
h-1
rounded-full
bg-[#D4AF7A]
"



style={{


left:`${Math.random()*100}%`,
top:`${Math.random()*100}%`


}}



/>



))

}







<div className="
relative
z-10
text-center
">





<motion.div


animate={{

scale:[1,1.15,1]

}}



transition={{

duration:2,
repeat:Infinity

}}



>


<Heart

size={70}

className="
mx-auto
fill-[#D4AF7A]
text-[#D4AF7A]
"

/>



</motion.div>







<h1 className="
mt-8
text-5xl
font-serif
text-[#F7EFE7]
tracking-wide
">

A Letter Of Apology

</h1>






<p className="
mt-4
text-[#D4AF7A]
tracking-[5px]
uppercase
text-sm
">

Something I Need To Say

</p>







<div className="
mt-12
w-80
h-1
bg-white/10
rounded-full
overflow-hidden
">



<motion.div


className="
h-full
bg-gradient-to-r
from-[#D4AF7A]
to-[#C98B8B]
"



animate={{

width:`${progress}%`

}}



/>



</div>






<p className="
mt-5
text-white/50
">

{progress}%

</p>





</div>





</motion.div>



</AnimatePresence>



)

}