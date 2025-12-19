/*import React from 'react'
import './PlayVideo.css'
import {useState, useEffect } from 'react';
import {useParams} from 'react-router-dom'
import video1 from '../../assets/video.mp4'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import jack from '../../assets/jack.png'
import moment from 'moment'
import user_profile from '../../assets/user_profile.jpg'
import {API_KEY, value_converter} from '../../data'
const PlayVideo = ({videoId}) => {
        const {videoId} = useParams();
        const [apiData, setApiData] = useState(null);
        const [channelData, setChannelData] = useState(null);
        const [commentData, setCommentData] = useState([])

        const fetchVideoData = async() => {
            const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part`
            await fetch(videoDetails_url).then(res=>res.json()).then(data=>setApiData(data.items[0]));
        }

        const fetchOtherData = async() => {
            const channelData_url =  `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;
            await fetch(channelData_url).then(res=>res.json()).then(data=>setChannelData(data.items[0]));

            const comment_url =` https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Crepiler&videoId=${videoId}&key=${API_KEY}`;
            await fetch(comment_url).then(res=>res.json()).then(data=>setCommentData(data.items))
        }
    
        useEffect(()=>{
            fetchVideoData();
        },[videoId])
        
        useEffect(()=>{
            fetchOtherData();
        },[apiData])
        return (
            <div className='play-video'>
            {/*<video src={video1} controls autoPlay m
            <h3>{apiData?apiData.snippet.title:"Title Here"}</h3>
            <div className='play-video-info'>
            <p>{apiData?value_converter(apiData.statistics.viewCount):"16K"} Views &bull</p>
            <div>
                <span><img src={like} alt=""/>{apiData ? value_converter(apiData.statistics.likeCount) : ""}</span>
                <span><img src={dislike} alt=""/> 2</span>
                <span><img src={share} alt=""/> Share</span>
                <span><img src={save} alt=""/>Save</span>
            </div>
            <hr />
            <div className="publisher">
                <img src={channelData?channelData.snippet.thumbnails.default.url:""} alt=""/>
                <div>
                    <p>{apiData?apiData.snippet.channelTitle:""}</p>
                    <span>{channelData?value_converter(channelData.statistics.subscriberCount):"1M"} Subscibers</span>
                </div>
                <button>Subscribe</button>
            </div>
            <div className="vid-description">
                <p>{apiData?apiData.snippet.description.slice(0,250):"Description Here"}</p> 
                <hr/>
                <h4>{apiData?value_converter(apiData.statistics.commentCount):102} Comment</h4>
                {commentData.map((item,index)=>{
                    return(
                        <div key={index} className="comment">
                        <img src={item.snippet.topLevelComment.snippet.author} alt="" />
                            <div>
                        <h3>{item.snippet.topLevelComment.snippet.authorDisplayName}<span>1 day ago</span></h3>
                        <p>{item.snippet.topLevelComment.snippet.textDisplay}
                        </p>
                        <div className="comment-action">
                            <img src={like} alt="" />
                            <span>{value_converter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                            <img src={dislike} alt="" />
                        </div>
                        </div>
                        </div>
                    )
                        
                }
            
        )
}
</div>
</div>


export default PlayVideo
*/
import React, { useState, useEffect } from 'react';
import './PlayVideo.css';
import like from '../../assets/like.png';
import dislike from '../../assets/dislike.png';
import share from '../../assets/share.png';
import save from '../../assets/save.png';
import { useParams } from 'react-router-dom';
import { API_KEY, value_converter } from '../../data';
import moment from 'moment';

const PlayVideo = ({}) => {
    const { videoId } = useParams();
    const [apiData, setApiData] = useState(null);
    const [channelData, setChannelData] = useState(null);
    const [commentData, setCommentData] = useState([]);

    const fetchVideoData = async () => {
        const videoDetails_url = 
            `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&id=${videoId}&key=${API_KEY}`;

        const res = await fetch(videoDetails_url);
        const data = await res.json();
        setApiData(data.items[0]);
    };

    const fetchOtherData = async () => {
        if (!apiData) return;

        const channelData_url = 
            `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,contentDetails,statistics&id=${apiData.snippet.channelId}&key=${API_KEY}`;

        const res1 = await fetch(channelData_url);
        const data1 = await res1.json();
        setChannelData(data1.items[0]);

        const comment_url =
            `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&videoId=${videoId}&key=${API_KEY}`;

        const res2 = await fetch(comment_url);
        const data2 = await res2.json();
        setCommentData(data2.items || []);
    };

    useEffect(() => {
        fetchVideoData();
    }, [videoId]);

    useEffect(() => {
        fetchOtherData();
    }, [apiData]);

    return (
        <div className="play-video">
          <iframe
  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowFullScreen
>
</iframe>

        
            <h3>{apiData ? apiData.snippet.title : "Title Here"}</h3>

            <div className="play-video-info">
                <p>
                    {apiData ? value_converter(apiData.statistics.viewCount) : "16K"} Views •
                </p>

                <div>
                    <span>
                        <img src={like} alt="" />
                        {apiData ? value_converter(apiData.statistics.likeCount) : ""}
                    </span>
                    <span><img src={dislike} alt="" /> 2</span>
                    <span><img src={share} alt="" /> Share</span>
                    <span><img src={save} alt="" /> Save</span>
                </div>
            </div>

            <hr />

            <div className="publisher">
                <img src={channelData ? channelData.snippet.thumbnails.default.url : ""} alt="" />
                <div>
                    <p>{apiData ? apiData.snippet.channelTitle : ""}</p>
                    <span>
                        {channelData ? value_converter(channelData.statistics.subscriberCount) : "1M"} Subscribers
                    </span>
                </div>
                <button>Subscribe</button>
            </div>

            <div className="vid-description">
                <p>
                    {apiData ? apiData.snippet.description.slice(0, 250) : "Description Here"}
                </p>

                <hr />

                <h4>
                    {apiData ? value_converter(apiData.statistics.commentCount) : 102} Comments
                </h4>

                {commentData.map((item, index) => (
                    <div key={index} className="comment">
                        <img
                            src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} 
                            alt=""
                        />
                        <div>
                            <h3>
                                {item.snippet.topLevelComment.snippet.authorDisplayName}
                                <span> • 1 day ago</span>
                            </h3>
                            <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>

                            <div className="comment-action">
                                <img src={like} alt="" />
                                <span>
                                    {value_converter(item.snippet.topLevelComment.snippet.likeCount)}
                                </span>
                                <img src={dislike} alt="" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PlayVideo;
