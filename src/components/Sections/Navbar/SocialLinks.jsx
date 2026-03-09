import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import React from 'react'

const SocialLinks = () => {
  return (
    <div className='w-full bg-white'>
        <div className='w-[92%] sm:w-[90%] m-auto flex items-center justify-end gap-4 mt-3'>
            <a title="facebook link" href="https://www.facebook.com/" target='_blank'><Facebook className='w-5 h-5 text-[#01135c]' alt="facebook" /></a>
            <a title="instagram link" href="https://www.instagram.com/" target='_blank'><Instagram className='w-5 h-5 text-[#01135c]' alt="instagram" /></a>
            <a title="Linkedin link" href="https://www.linkedin.com/in/" target='_blank'><Linkedin className='w-5 h-5 text-[#01135c]' alt="linkedin" /></a>
            <a title="Youtube link" href="https://www.youtube.com/" target='_blank'><Youtube className='w-5 h-5 text-[#01135c]' alt="youtube" /></a>
            {/* <Twitch className='w-5 h-5 text-[#01135c]    '/> */}
        </div>
    </div>
  )
}

export default SocialLinks