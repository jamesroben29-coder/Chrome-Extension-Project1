

function QuickLinkForm({
    isClick, setIsClick,
    inputName , setInputName ,
    inputUrl , setInputUrl,handleAddItem
}){

    const handleDelete2 = (e) =>{
        e.preventDefault();
        setIsClick(!isClick);
    }

    const handleInputName = (e) =>{
        e.preventDefault();
        setInputName(e.target.value);
    }

    const handleInputUrl = (e) =>{
        e.preventDefault();
        setInputUrl(e.target.value);
    }



    return(
        <form action="" className="link-form" onSubmit={handleAddItem} >

            <span className="delete-btn2" onClick={handleDelete2}>✖</span>

            <input type="text"
            placeholder="App name..."
            onChange={handleInputName}
            value={inputName}
            />

            <input type="url"
            placeholder="htpps://www.com..."
            onChange={handleInputUrl}
            value={inputUrl}
            />

            <button type="submit" className="save-btn">Save</button>
        </form>
    )
}

export default QuickLinkForm;