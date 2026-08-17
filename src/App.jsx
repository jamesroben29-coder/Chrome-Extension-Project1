import { useEffect, useState } from 'react'

import NNA_Dev from "./assets/nnadeveloper.png";
import NNA_Brand from "./assets/nnaLogoBrand1.png";

import WeatherWidget from "./components/WeatherWidget.jsx";
import SearchBox from "./components/SearchBox.jsx";
import "./App.css";
import QuickLink from './components/QuickLink.jsx';
const App = () => {

  const learnex = "https://api.unsplash.com/photos/random?query=spiderman,wallpaper&orientation=landscape&client_id=..."
  const accesskey = "FLzh0KmkRlBK_oO2kH9VwWBmdLGr7GYorGnKiiLCzYQ";


  const [ bgImage , setBgImage ] = useState("");

  useEffect(() => {

      const apiDatFetching = async () => {
          try{
              const responce = await fetch(`https://api.unsplash.com/photos/random?query=flower,wallpaper&orientation=landscape&client_id=${accesskey}`);
              const data = await responce.json();
              setBgImage(data.urls.full);
              console.log(data.urls.full);
          }catch(error){
              console.log("Api Data Fetching is Failed!",error.message);
          }
      }

      apiDatFetching();
  },[]);

  return (

    <div style={{backgroundImage : bgImage  ? `url(${bgImage})` : "none" }} className="app-container">
        <div className="app-section">
             <header>
                    <WeatherWidget/>
             </header>

              <main>
                <div className="search-section">
                    <SearchBox/>
                    
                    <QuickLink />

                    
                
                </div>
            
              </main>

              <footer>
                  <div className="logo-box">
                      <img src={NNA_Brand} alt="nnadev" />

                      <div className="brand-text">
                          <span>Built in</span>
                          <p>NNA Web Development.</p>
                      </div>
                  </div>
              </footer>
        </div>
    </div>
  )
}

export default App;