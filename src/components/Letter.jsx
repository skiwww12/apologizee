import { motion } from "framer-motion";
import { useEffect, useState } from "react";


const message = `
Dear You...

I want to start this letter by saying
I'm truly sorry.

I'm sorry for every mistake I've made,
for every word that hurt you,
and for every moment when I failed
to make you feel loved.

I know I'm not perfect.
There were times when I should have listened more,
understood you better,
and cared for your feelings more.

I'm sorry for every disappointment
and every moment that made you feel sad.

Please know that hurting you
was never something I wanted.

Thank you for your patience,
your kindness,
and for staying with me
even when I wasn't the best version of myself.

I can't change the past,
but I promise to learn from my mistakes
and become someone who loves you better.

Thank you for every laugh,
every memory,
and every moment we've shared.

I'm truly sorry,
and I hope you know
that my heart will always choose you.

❤️
`;



export default function Letter({ onNext }) {


    const [text, setText] = useState("");
    const [finished, setFinished] = useState(false);



    useEffect(() => {

        let i = 0;


        const typing = setInterval(() => {


            setText(message.slice(0, i));


            i++;


            if (i > message.length) {

                clearInterval(typing);
                setFinished(true);

            }


        }, 45);



        return () => clearInterval(typing);


    }, []);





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



            {/* Background Light */}

            <div className="
                absolute
                top-[-220px]
                left-1/2
                -translate-x-1/2
                w-[350px]
                h-[350px]
                sm:w-[600px]
                sm:h-[600px]
                rounded-full
                bg-[#D4AF7A]
                opacity-[0.08]
                blur-[140px]
                pointer-events-none
            "/>



            <div className="
                absolute
                bottom-[-150px]
                right-[-100px]
                w-[300px]
                h-[300px]
                sm:w-[450px]
                sm:h-[450px]
                rounded-full
                bg-[#C98B8B]
                opacity-[0.12]
                blur-[120px]
                pointer-events-none
            "/>





            {/* Letter Card */}


            <motion.div


            initial={{
                opacity:0,
                y:50,
                rotateX:10
            }}


            animate={{
                opacity:1,
                y:0,
                rotateX:0
            }}


            transition={{
                duration:1
            }}



            className="
                relative
                w-full
                max-w-[680px]
                max-h-[90vh]
                bg-[#F8EFE5]
                rounded-[28px]
                shadow-[0_20px_45px_rgba(0,0,0,0.18)]
                overflow-hidden
            "

            >




                {/* Top Fade */}

                <div className="
                    absolute
                    top-0
                    left-0
                    w-full
                    h-10
                    bg-gradient-to-b
                    from-[#F8EFE5]
                    to-transparent
                    z-20
                    pointer-events-none
                "/>



                {/* Bottom Fade */}

                <div className="
                    absolute
                    bottom-0
                    left-0
                    w-full
                    h-10
                    bg-gradient-to-t
                    from-[#F8EFE5]
                    to-transparent
                    z-20
                    pointer-events-none
                "/>





                {/* Gold Line */}

                <div className="
                    absolute
                    top-0
                    left-0
                    w-full
                    h-1
                    bg-[#D4AF7A]
                    opacity-70
                "/>






                {/* Scroll Area */}

                <div className="
                    max-h-[90vh]
                    overflow-y-auto
                    letter-scroll
                    px-6
                    py-10
                    sm:px-10
                    sm:py-12
                ">





                    <div className="
                        absolute
                        top-6
                        right-8
                        text-[#D4AF7A]
                        text-xl
                    ">

                        ✦

                    </div>



                    <div className="
                        absolute
                        bottom-6
                        left-8
                        text-[#D4AF7A]
                    ">

                        ♡

                    </div>







                    <h1 className="
                        text-center
                        font-serif
                        text-3xl
                        sm:text-4xl
                        text-[#3B2924]
                        mb-8
                    ">

                        Dear You

                    </h1>







                    <div className="
                        text-[#5B463E]
                        text-base
                        sm:text-lg
                        leading-8
                        sm:leading-9
                        whitespace-pre-wrap
                        font-light
                    ">

                        {text}

                    </div>








                    {
                        finished && (


                            <motion.button


                            initial={{
                                opacity:0,
                                y:20
                            }}


                            animate={{
                                opacity:1,
                                y:0
                            }}



                            whileHover={{
                                scale:1.03
                            }}



                            whileTap={{
                                scale:.96
                            }}



                            onClick={onNext}



                            className="
                                mt-10
                                w-full
                                py-3
                                sm:py-4
                                rounded-full
                                bg-[#3B2924]
                                text-[#F8EFE5]
                                text-sm
                                sm:text-base
                                tracking-wide
                                cursor-pointer
                            "

                            >

                                Continue ❤️


                            </motion.button>


                        )
                    }





                </div>



            </motion.div>



        </div>

    );

}