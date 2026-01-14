import Card1 from './Card1';
import Card2 from './Card2';


const Section = ()=> {
    return (
        <div className='py-20 px-50 flex item-center justify-center gap-15 h-screen w-full bg-zinc-800'>
            
            <Card1 />
            <Card2 />
        </div>
    )
}

export default Section;