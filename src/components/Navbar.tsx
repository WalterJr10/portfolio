
import { FaXTwitter } from 'react-icons/fa6'
import logo from '../assets/wdev-logo.webp'
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between py-6">
            <div className="flex shrink-0 items-center">
                <a
                    href={'/'}
                    aria-label='Home'
                ><img src={logo} alt="logo-img" className='mx-2' width={95} height={55}/></a>
            </div>
            <div className='m-8 flex items-center justify-center gap-4 text-2xl'>
                <a 
                    href={`${import.meta.env.VITE_URL_LINKEDIN}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='LinkedIn'
                    
                > <FaLinkedin /> </a>
                <a
                    href={`${import.meta.env.VITE_URL_GITHUB}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='Github'
                > <FaGithub /> </a>
                <a 
                    href={`${import.meta.env.VITE_URL_IG}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='Instagram'
                > <FaInstagram /> </a>
                <a 
                    href={`${import.meta.env.VITE_URL_TWITTER}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='Twitter'
                > <FaXTwitter /> </a>
            </div>
        </nav>
    )
}
