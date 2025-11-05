import { motion, type Variants } from 'framer-motion'
import { RiReactjsLine } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { DiPython } from "react-icons/di";
import { FaNodeJs } from "react-icons/fa";
import { SiMysql } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
// import { FaLaravel } from "react-icons/fa";


const iconsVariants = (n : number) : Variants => ({
    initial: { y: -10 },
    animate: { 
        y: [10, -10],
        transition: {
            duration: n,
            ease: "linear",
            repeat: Infinity,
            repeatType: "reverse",
        }
    }
})


export default function Technologies() {
    return (
        <div className="pb-20">
            <motion.h2 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -100 }}
                transition={{ duration: 1.5 }}
                className="my-16 text-center text-4xl"
            >Tecnologías</motion.h2>
            <motion.div
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -100 }}
                transition={{ duration: 1.5 }}
                className="flex flex-wrap items-center justify-center gap-4"
            >
                <motion.div className="p-4" variants={iconsVariants(3)} initial="initial" animate="animate" >
                    <RiReactjsLine className="text-7xl text-cyan-400 hover:text-cyan-600"/>
                </motion.div>
                <motion.div className="p-4" variants={iconsVariants(4)} initial="initial" animate="animate">
                    <TbBrandNextjs className="text-7xl hover:text-gray-500" />
                </motion.div>
                <motion.div className="p-4" variants={iconsVariants(3)} initial="initial" animate="animate">
                    <SiMysql className="text-7xl text-blue-300 hover:text-sky-400"/>
                </motion.div>
                <motion.div className="p-4" variants={iconsVariants(4)} initial="initial" animate="animate">
                    <FaNodeJs className="text-7xl text-green-400 hover:text-amber-600" />
                </motion.div>
                <motion.div className="p-4" variants={iconsVariants(3)} initial="initial" animate="animate">
                    <DiPython className="text-7xl text-amber-600 hover:text-blue-600" />
                </motion.div>
                <motion.div className="p-4" variants={iconsVariants(4)} initial="initial" animate="animate">
                    <RiTailwindCssFill className="text-7xl text-cyan-700 hover:text-cyan-500" />
                </motion.div>
            </motion.div>
        </div>
    )
}
