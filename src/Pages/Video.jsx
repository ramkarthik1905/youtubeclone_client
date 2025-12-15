import React from 'react'

const Video = () => {
  const {videoId, categoryId} = useParams();

  return (
    <div className='play-container'>
      <PlayVideo videoI={videoId}/>Video
      <Recommended/>
    </div>
  )
}

export default Video