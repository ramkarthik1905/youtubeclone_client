import React,{useEffect,useState} from 'react'
/*
const Home = () => {

    return (
        <div className="home mb-15"><h1>Home</h1>
        <div class="grid grid-cols-4 gap-4">
            <div><img src="https://i.ytimg.com/vi/q4GdJVvdxss/maxresdefault.jpg" alt=""></img><button 
            class="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Spider-Man
</button></div>
            <div><img src="https://i.ytimg.com/vi/JXZKLfLZkv8/maxresdefault.jpg" alt=""></img><button class="bg-red-500 hover:bg-blue-700 text-white 
            font-bold py-2 px-4 rounded">Red Dead Redemption 2
</button></div>
            <div><img src="https://i.ytimg.com/vi/AaOWRvmtEFQ/maxresdefault.jpg" alt=""></img>
            <button class="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Last of Us
</button></div>
            <div><img src="https://i.ytimg.com/vi/AF_f8kl8lJQ/maxresdefault.jpg" alt=""></img>
            <button class="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Wolverine
</button></div>
    
        </div>
        <div class="grid grid-cols-4 gap-4">
            <div><img src="https://i.ytimg.com/vi/K0u_kAWLJOA/maxresdefault.jpg" alt=""></img><button 
            class="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">God of War
</button></div>
            <div><img src="https://i.ytimg.com/vi/JeGAQXY2FzI/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBOygOtghEiG1A-WnXueIBaq2IZ-A" alt=""></img><button class="bg-red-500 hover:bg-blue-700 text-white 
            font-bold py-2 px-4 rounded">Batman : Arkham Knight
</button></div>
            <div><img src="https://cdn.dlcompare.com/game_tetiere/upload/gameimage/file/7432.jpeg.webp" alt=""></img>
            <button class="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Uncharted : Last Thief
</button></div>
            <div><img src="https://i.ytimg.com/vi/AF_f8kl8lJQ/maxresdefault.jpg" alt=""></img>
            <button class="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Wolverine
</button></div>
        <div><aside class="fixed top-0 left-0 h-screen w-10 md:w-14 bg-gray-900 text-white transition-all duration-300 ease-in-out">
    <button>Home</button>
    <button>History</button>
    <button>Shorts</button>
    <button>Library</button>
    </aside>
    <main class="ml-16 md:ml-64 p-4">
    <h1>History</h1>
    </main></div>
        </div>

        </div>
    )
}

export default Home
*/

import './Home.css'
import Sidebar from '../../Components/Sidebar/Sidebar'
import Feed from '../../Components/Feed/Feed'

const Home = ({sidebar}) => {

    
    const [category,setCategory] = useState(0);
    return(
        <>
            <Sidebar sidebar={sidebar} category={category} setCategory={setCategory}/>
            <div className={`container ${sidebar?"":'large-container'}`}>
                <Feed category={category}/>
            </div>
        </>
    )
}

export default Home