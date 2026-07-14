import {motion} from "framer-motion";



export default function Question({onYes}){


return(


<div className="
h-screen
bg-[#120D0B]
flex
items-center
justify-center
overflow-hidden
relative
px-4
">





<div className="
absolute
w-[600px]
h-[600px]
bg-[#C98B8B]
opacity-20
blur-[180px]
rounded-full
"/>






<motion.div


initial={{

opacity:0,
y:50

}}



animate={{

opacity:1,
y:0

}}



className="
relative
z-10
text-center
px-8
max-w-4xl
"

>





<p className="
uppercase
tracking-[6px]
text-[#D4AF7A]
text-sm
">

One Last Thing

</p>







<h1 className="
mt-10
text-5xl
md:text-6xl
font-serif
text-[#F7EFE7]
leading-tight
">

After all my mistakes,

<br/>

and everything

<br/>

I have done...

<br/>

will you forgive me?

</h1>







<div className="
mt-14
flex
justify-center
gap-8
">







<motion.button


whileHover={{

scale:1.08

}}



whileTap={{

scale:.95

}}



onClick={onYes}



className="
px-12
py-4
rounded-full
bg-[#D4AF7A]
text-[#120D0B]
font-semibold
shadow-xl
"

>

I Forgive You ❤️

</motion.button>









<motion.button


whileHover={{

x:100

}}



className="
px-12
py-4
rounded-full
border
border-white/30
text-white
"

>

I Need Time

</motion.button>





</div>






</motion.div>





</div>



)


}