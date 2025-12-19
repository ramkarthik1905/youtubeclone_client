/*import React, {useEffect,useState} from 'react'
import './Recommended.css'

import {API_KEY} from '../../data'
import {value_converter} from '../../data'
const Recommended = ({categoryId}) => {
    const [apiData, setApiData] = useState([]);
    const fetchData = async() => {
        const relatedVideo_url = `https://signin.aws.amazon.com/signup?request_type=register`
       

        useEffect(()=>{
            fetchData();
        },[])
        return(
        
        <div className='recommended'>
            {apiData.map((item,index)=>{
                return(
                    <Link to={`/video/${item.snippet.categoryId}/${item.id}`} key={`/video/`} key={index} className="side-video-list">
                        <img src={item.snippet.thumbnails.medium.url} alt=""/>
                        <div className='vid-info'>
                            <h4>{item.snippet.title}</h4>
                            <p>{item.snippet.channelTitle}</p>
                            <p>{value_converter(item.statistics.viewCount)} Views</p>
                        </div>
                    </Link>
                )
            })}
        </div>
        )
}
            /*
            <div className='side-video-list'>
                <img src={thumbnail1} alt=""/>
                <div className="vid-info">
                    <h4>Best channel that help you to be a web developer</h4>
                    <p>GreatStack</p>
                    <p>199K Views</p>
                </div>
            </div>
            <div className="side-video-list">
                <img src={thumbnail2} alt=""/>
                <div className="vid-info">
                    <h4>Best channel that help you to be a web developer</h4>
                    <p>GreatStack</p>
                    <p>199k Views</p>
                </div>
            </div>
            <div className="side-video-list">
                <img src={thumbnail3} alt=""/>
                <div className="vid-info">
                    <h4>Best channel that help you to be a web developer</h4>
                    <p>GreatStack</p>
                    <p>199k Views</p>
                </div>
            </div>
            <div className="side-video-list">
                <img src={thumbnail4} alt=""/>
                <div className="vid-info">
                    <h4>Best channel that help you to be a web developer</h4>
                    <p>GreatStack</p>
                    <p>199k Views</p>
                </div>
            </div>
            <div className="side-video-list">
                <img src={thumbnail5} alt=""/>
                <div className="vid-info">
                    <h4>Best channel that help you to be a web developer</h4>
                    <p>GreatStack</p>
                    <p>199k Views</p>
                </div>
            </div>
            <div className="side-video-list">
                <img src={thumbnail6} alt=""/>
                <div className="vid-info">
                    <h4>Best channel that help you to be a web developer</h4>
                    <p>GreatStack</p>
                    <p>199k Views</p>
                </div>
            </div>
            <div className="side-video-list">
                <img src={thumbnail7} alt=""/>
                <div className="vid-info">
                    <h4>Best channel that help you to be a web developer</h4>
                    <p>GreatStack</p>
                    <p>199k Views</p>
                </div>
            </div>
            <div className="side-video-list">
                <img src={thumbnail8} alt=""/>
                <div className="vid-info">
                    <h4>Best channel that help you to be a web developer</h4>
                    <p>GreatStack</p>
                    <p>199k Views</p>
                </div>
            </div>
        </div>
    )
}
*/
import React, { useEffect, useState } from 'react';
import './Recommended.css';
import { Link } from 'react-router-dom';
import { API_KEY, value_converter } from '../../data';

const Recommended = ({ categoryId }) => {
    const [apiData, setApiData] = useState([]);

    const fetchData = async () => {
        const relatedVideo_url = 
            `https://youtube.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=20&videoCategoryId=${categoryId}&key=${API_KEY}`;

        const res = await fetch(relatedVideo_url);
        const data = await res.json();
        setApiData(data.items || []);
    };

    useEffect(() => {
        fetchData();
    }, [categoryId]);

    return (
        <div className="recommended">
            {apiData.map((item, index) => (
                <Link
                    to={`/video/${item.snippet.categoryId}/${item.id.videoId}`}
                    key={index}
                    className="side-video-list"
                >
                    <img 
                        src={item.snippet.thumbnails.medium.url} 
                        alt={item.snippet.title} 
                    />

                    <div className="vid-info">
                        <h4>{item.snippet.title}</h4>
                        <p>{item.snippet.channelTitle}</p>
                        <p>{item.statistics.viewCount} Views</p>
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default Recommended;
