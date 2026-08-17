import React, { useEffect, useState } from 'react'
import "./QuickLink.css";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import QuickLinkForm from './QuickLinkForm';

const  DEFAULT_LINKS = () => {
            try{
                return JSON.parse(localStorage.getItem("james"));

            }catch(error){
                console.log("You have an error!");
                return DEFAULT_LINKS;
            }
        }

// JSON.parse(localStorage.getItem("james"))
const QuickLink = () => {

    const [ links ,setLinks ] = useState( DEFAULT_LINKS);

    const [ isClick , setIsClick ] = useState(false);

    const [ inputName , setInputName ] = useState("");
    const [ inputUrl , setInputUrl ] = useState("");


    useEffect(() => {
        localStorage.setItem("james", JSON.stringify(links));
    },[links]);

    const handleDelete1 = (e ,id ) => {
        e.preventDefault();
        const deleteData1 = links.filter((link) => {
            return link.id !== id;
        });

        setLinks(deleteData1);
    }

    const handleClick = (e) =>{
        e.preventDefault();
        setIsClick((prevClick) => !prevClick);
    }

    const handleAddItem = (e) =>{
        e.preventDefault();

        if(inputName.trim() === "" || inputUrl.trim() === ""){
            return;
        }
        const newAddItem = {
            id: Date.now(),
            name : inputName,
            url : inputUrl
        }

        setLinks([ ...links, newAddItem ]);
        setInputName("");
        setInputUrl("");
        setIsClick(false);
    }

  return (
    <div className='quickLink-container'>
        <div className="quick-link">
            {links.map((link) => 
                <a className="link-item" key={link.id} href={link.url}>
                    <div className="link-icon">
                        <span className='delete-btn' onClick={(e) => handleDelete1(e,link.id)}>✖</span>
                        <img src={`https://www.google.com/s2/favicons?domain=${link.url}&sz=64`} alt={link.name} />
                    </div>
                    <div className="link-text">
                        <p>{link.name}</p>
                    </div>
                </a>
            )}

            <button className="link-item" onClick={handleClick}>
                <div className="link-icon">
                    <FontAwesomeIcon icon={faPlus} className='plus-btn'/>
                </div>
                <div className="link-text">
                    <p>Add</p>
                </div>
            </button>

            
        </div>
        { isClick && 
        <QuickLinkForm
            isClick={isClick}
            setIsClick={setIsClick}
            inputName={inputName}
            inputUrl={inputUrl}
            setInputName={setInputName}
            setInputUrl={setInputUrl}
            handleAddItem={handleAddItem}
        />
        }

    </div>
  )
}

export default QuickLink;