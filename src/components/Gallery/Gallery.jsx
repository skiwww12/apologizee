import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import GalleryCard from "./GalleryCard";
import galleryData from "./GalleryData";


export default function Gallery(){


const [selected,setSelected] = useState(null);



return (


<div className="
min-h-screen
bg-[#F5EFE6]
px-4
sm:px-6
lg:px-10
py-12
sm:py-16
overflow-x-hidden
">





{/* HEADER */}


<div className="
max-w-3xl
mx-auto
text-center
mb-12
sm:mb-16
">



<p className="
text-xs
sm:text-sm
tracking-[4px]
uppercase
text-[#8B6F47]
">

Our Memories

</p>





<h1 className="
mt-5
text-3xl
sm:text-4xl
md:text-5xl
font-serif
leading-tight
text-[#3B2924]
">

The Moments
<br/>
I Never Want To Forget

</h1>





<p className="
mt-5
text-sm
sm:text-base
text-[#6B5548]
leading-7
max-w-xl
mx-auto
">

These are little pieces of our story.
Thank you for every moment,
every smile,
and every memory we shared.

</p>



</div>








{/* GALLERY GRID */}



<div className="
max-w-6xl
mx-auto
grid
grid-cols-1
xs:grid-cols-2
sm:grid-cols-2
lg:grid-cols-3
gap-6
sm:gap-8
pb-10
">



{


galleryData.map((photo,index)=>(



<motion.div


key={photo.id}


initial={{

opacity:0,
y:30

}}



whileInView={{

opacity:1,
y:0

}}



viewport={{

once:true,
amount:.2

}}



transition={{

duration:.5,
delay:index*0.08

}}



className="
w-full
"



>



<GalleryCard

photo={photo}

onClick={()=>setSelected(photo)}

/>




</motion.div>



))


}



</div>









{/* MODAL */}



<AnimatePresence>


{


selected && (


<motion.div


initial={{

opacity:0

}}


animate={{

opacity:1

}}



exit={{

opacity:0

}}



onClick={()=>setSelected(null)}



className="
fixed
inset-0
z-50
bg-black/70
backdrop-blur-sm
flex
items-center
justify-center
p-4
"



>






<motion.div


initial={{

scale:.9,
y:40

}}



animate={{

scale:1,
y:0

}}



exit={{

scale:.9

}}



onClick={(e)=>e.stopPropagation()}



className="
relative
w-full
max-w-xl
max-h-[90vh]
bg-[#F5EFE6]
rounded-2xl
overflow-y-auto
p-3
sm:p-5
"



>







{


selected.type === "video" ? (



<video

src={selected.video}

controls

autoPlay

playsInline

className="
w-full
max-h-[65vh]
object-contain
rounded-xl
bg-black
"

/>



):(



<img

src={selected.image}

className="
w-full
max-h-[65vh]
object-cover
rounded-xl
"

/>



)



}









<div className="
px-3
py-5
sm:px-5
">





<h2 className="
text-xl
sm:text-2xl
font-serif
text-[#3B2924]
">

{selected.title}

</h2>






<p className="
mt-3
text-sm
sm:text-base
text-[#6B5548]
leading-7
">

{selected.description}

</p>




</div>





</motion.div>





</motion.div>



)


}



</AnimatePresence>





</div>


)

}