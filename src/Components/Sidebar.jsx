import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
const Sidebar = () => {
  return (
    <div className='sidebar'>
        <div className='sortcut-links'>
            <div className = 'side-link'>
                <img src="https://cdn-icons-png.flaticon.com/512/25/25694.png alt="/><p>Home</p>
        
            </div>
            <div className='side-link'>
                <img src="https://assets.streamlinehq.com/image/private/w_240,h_240,ar_1/f_auto/v1/icons/gaming/youtube-gaming-kbrba2fokdf61s2d2z0cny.png/youtube-gaming-9i2w0sv8n9hob9k5jk998r.png?_a=DATAg1AAZAA0" alt=""/><p>Gaming</p>
            </div>
            <div className = 'side-link'>
                <img src="https://www.shutterstock.com/shutterstock/videos/3688904757/thumb/1.jpg?ip=x480" alt=""/><p>Automobiles</p>
        
            </div>
            <div className='side-link'>
                <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAC4AUgMBIgACEQEDEQH/xAAaAAEAAgMBAAAAAAAAAAAAAAAABgcEBQgD/8QAMBAAAQMDAgQFAgYDAAAAAAAAAQIDBAAFEQYhEjFhcQcTIkGBFFEyQmKRocEWIyT/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8Ag1KUoBOATVy6L8NbdFjMzr2lE6S4kLDKt2m8+2PzHvt096qO322bdpIiW2K5JfUNkNjl1J5AdTtXTcJtTUNhtYwpDaUnuBQUn4jalui7xNsjDwi22Mvy0sRxwBYwD6iOfPly6VHLDqS7addLtslFCTuthfqbc7p/sYPWpd4j6LvCbxNvMVn6uI+vjUGQStrYDdPMjbmM9cVGdNaRu+pVf8DHBGzhUp3Zsdj+Y9B84oLeveibNqaA3JVHRCnOthYkRkgHJGfUOSh336iqRvVtes91lW6SpCnY6+FSkHY7Agj4IrpeM2IsRppawQ02lJVyzgYqh/Eu3zGdUz57kdYhyXElp/GUq9CRjPscg7GgidKUoFKUoFKUoOidBQI8DSVr+nZbbW/FbedUlIBWtSQSSfc71sG77aXLoq2N3CMqckbsBwcQ6d+nOqq1BqOajw8003bZjkdLrS48jyzhR8oBOM8x99udV2n0kFOxByCPY0HVVYj0xtocLQCj05CoF4bXm43SwPC4S3JBZkFpCl7q4eFJwTzO5O5rdagkvQrFcZUZXA8zGcW2rAOFBJIODQZF2vUOD5a7pOZjhw4QHF4z2H26+1ei0tSWClaW3mXE7ggKStJ/giufJcl+ZIXIlvOPPL/E44rJNS3w0uktm+NQDKWIK0OKW0o5SMJJyM8vigjN5YTFvE+O2AENSXUJA9gFECsOsi4yRMuEuWM4ffW6M/qUT/dY9ApSlApSlBtbQkXNCLO/MTGSpxTkZbg9AdUAOFR9goJG/sRy3rKb0bf13EwfoFpWncuqOGgPvx8j2G/StAdxg1N9MeIEi3obh3ZC5ccYSh1J/wBqOhz+Ifse9BOdIaf/AMcti4pkee466XVqCcAHAGB02rZ3OGi426VCcWpCJDSmlKTzAIxkVH9V6xasTEfyoq3pElvjaCzhCR+r3+B+9avSWvnbjNZt90jJ895WG3mBhJ98KSTt3B+KCK3vRF4tbwDLCpzC1cKHY6STvy4k80/yOteE+2SNMsj6qQhFyktKR9M2eItNKGFFauWSMgAdTmppq3Xptkh6322Moy0bKeexwoz9gOZ74+arGS+9KkOSJLinXnFcS1rOSo0HnSlKBSlKD//Z" alt=""/><p>Sports</p>
            </div>
            <div className = 'side-link'>
                <img src={entertainment} alt=""/><p>Entertainment</p>
        
            </div>
            <div className='side-link'>
                <img src={tech} alt=""/><p>Technology</p>
            </div>
            <div className = 'side-link'>
                <img src={music} alt=""/><p>Music</p>
        
            </div>
            <div className='side-link'>
                <img src={blogs} alt=""/><p>Blogs</p>
            </div>
            <div className='side-link'>
                <img src={news} alt=""/><p>News</p>
            </div>
        </div>
    </div>
  )
}

export default Sidebar