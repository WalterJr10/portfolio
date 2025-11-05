import profilePic from '../assets/hero.webp'
import { HERO_CONTENT } from '../constants'
import { motion } from 'framer-motion'

const containerVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.5,
            staggerChildren: 0.5
        }
    }
}

const childVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.5
        }
    }
}

export default function Hero() {
    return (
        <div className="pb-4 lg:mb-36">
            <div className="flex flex-wrap lg:flex-row-reverse">
                <div className="w-full lg:w-1/2">
                    <div className="flex justify-center lg:p-8" >
                        <motion.img 
                            src={profilePic} 
                            alt="profile-picture" 
                            className='border border-stone-900 rounded-3xl'
                            initial={{x: 100, opacity: 0}}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 1.5 }}
                        />
                    </div>
                </div>
                <div className='w-full lg:w-1/2'>
                    <motion.div className='flex flex-col items-center lg:items-start mt-10' initial="hidden" animate="visible" variants={containerVariants}>
                        <motion.h2 className='pb-2 text-4xl tracking-tighter lg:text-8xl' variants={childVariants}>Walter A. Llanes</motion.h2>
                        <motion.span className='bg-linear-to-r from-stone-300 to-stone-600 bg-clip-text text-3xl tracking-light text-transparent' variants={childVariants}>Desarrollador de Software</motion.span>
                        <motion.p className='my-2 max-w-lg py-6 text-xl leading-released tracking-lighter' variants={childVariants}>{HERO_CONTENT}</motion.p>
                        <motion.a
                            variants={childVariants} 
                            href="/resume.pdf"
                            target='_blank'
                            rel='noopener noreferrer'
                            download
                            className='bg-gray-200 hover:bg-amber-400 cursor-pointer rounded-full p-4 text-sm text-blue-950 mb-10'
                        >Descargar CV</motion.a>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
