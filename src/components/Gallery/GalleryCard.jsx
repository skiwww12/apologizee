import { motion } from "framer-motion";


export default function GalleryCard({ photo, onClick }) {


return (

<motion.div


whileHover={{
    y:-8,
    rotate:1
}}



whileTap={{
    scale:.97
}}



onClick={onClick}



className="
cursor-pointer
bg-[#FFFDF8]
rounded-sm
p-4
shadow-md
hover:shadow-lg
transition-all
duration-300
"



>



<div className="
relative
overflow-hidden
rounded-sm
aspect-[4/5]
">



{

photo.type === "video" ? (


<video

src={photo.video}

autoPlay

loop

muted

playsInline

className="
w-full
h-full
object-cover
"

/>



) : (



<img


src={photo.image}


className="
w-full
h-full
object-cover
"

/>



)


}



</div>







<div className="
pt-5
pb-2
text-center
">



<h2 className="
font-serif
text-xl
text-[#3B2924]
">

{photo.title}

</h2>




<p className="
mt-2
text-sm
text-[#6B5548]
leading-6
">

{photo.description}

</p>



</div>





</motion.div>


)

}