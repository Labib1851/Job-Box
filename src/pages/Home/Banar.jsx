import React from 'react';
import { motion } from "motion/react";
import tame1 from '../../assets/thim/tame-1.jpg'
import tame2 from '../../assets/thim/tame-2.jpg'
 

const Banar = () => {
    return (

        <div className="hero bg-base-200 min-h-screen">

  <div className="hero-content flex-col lg:flex-row">
   <div className='flex-1'>
     <motion.img
      src= {tame1}
      animate={{y: [100,150, 100]}}
      transition={{duration: 5, repeat: Infinity}}
      className="max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-4xl rounded-r-4xl shadow-2xl"
    />
         <motion.img
      src= {tame2}
      animate={{x: [100,150,100]}}
      transition={{duration: 10, delay:5, repeat: Infinity}}
      className="max-w-sm border-blue-500 border-s-8 border-b-8 rounded-t-4xl rounded-r-4xl shadow-2xl"></motion.img>
   </div>
    <div className='flex-1'>
      {/* <motion.h1
        animate={{rotate:180,
            X: 200,
            y: 200,
            transition: {duration: 4}
         }}
       className="text-5xl font-bold"> Latest jobs For you!</motion.h1> */}
      <motion.h1
        initial={{scale: 0}}
        animate = {{scale:1, transition: {duration: 4}}}
       className="text-5xl font-bold "> Remote <motion.span
       animate=
       {{
        color: ['#ff5733', '#33ff33', '#8a33ff'],
        transition: {duration: 2, repeat: Infinity}
    }}
       >Jobs</motion.span>  For you!</motion.h1>
      <p className="py-6 ">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary">Get Started</button>
    
    </div>
  </div>
</div>
    );
};

export default Banar;


 