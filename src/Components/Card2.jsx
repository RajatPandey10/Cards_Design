import { BadgeCheck, User, BookCheck } from 'lucide-react';

const Card2 = ()=> {
    return (
        <div className = ' w-80 bg-zinc-700 rounded-4xl p-3       shadow-[inset_0_1px_0_rgba(255,255,255,0.08),_0_8px_20px_rgba(0,0,0,0.7)] '>

                {/* Image Section */}

                <div className = ' relative w-full h-full rounded-4xl overflow-hidden'>

                    <img className = 'h-full w-full object-cover ' 
                        src='https://images.unsplash.com/photo-1627161683077-e34782c24d81?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b2ZmaWNlJTIwZ2lybHxlbnwwfHwwfHx8MA%3D%3D'
                        alt = 'profile' />
                

                    <div className =' absolute bottom-0 left-0 w-full
                                        p-4 text-white
                                        backdrop-blur-xl
                                        bg-gradient-to-t
                                        from-black/60 via-black/30 to-transparent'>

                         <div className='flex gap-1 pt-3 pl-6 '>
                            <h3 className='font-bold text-2xl text-white'>Sofia Bennet</h3>
                            <span className='pt-1'><BadgeCheck size={28} color="#2eff31" /></span>
                        </div>
                        {/* Content row-1 */}
                        <div className='pl-6 pt-2'>
                            <p className='text-gray-200'>Product Designer who focuses on simplicity & usability.</p>
                        </div>

                        {/*  bottom */}
                        <div className='pt-5 px-6 flex justify-between  items-center'>

                            {/* user-section */}
                            <div className='flex gap-1'>
                                <User size={19} color="#f7f7f7"/>
                                <span className='text-white'>312</span>
                            </div>

                            {/* bookcheck-section */}
                            <div className='flex gap-1'>
                                <BookCheck size={19} color="#f7f7f7" />
                                <span className='text-white'>48</span>
                            </div>

                
                
                            <button className='bg-white
                                shadow-[inset_0_1px_0_rgba(255,255,255,0.08),_0_8px_20px_rgba(0,0,0,0.7)] 
                                rounded-4xl 
                                text-black
                                font-medium 
                                px-5 py-2'>
                                    Follow + 
                            </button>
                
                
                        </div>
                    </div>  
                </div>  
        </div>
    )
}

export default Card2;