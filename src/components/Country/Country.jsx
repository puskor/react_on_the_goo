import React, { useState } from 'react';
import "./Country.css"
const Country = ({ country, handelVisited }) => {
    // console.log("hhhh")
    // console.log(country.flags.flags)

    const [visited, setVisited] = useState(false);

    const btnChange = () => {
        setVisited(!visited);
        
    }
    return (
        <div className={`countryCss ${visited && 'bgChange'}`}>
            <p>{country.name.common}</p>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <button onClick={()=>{btnChange() ; handelVisited(country?.flags?.flags?.png)}}>{visited ? "Not Visited" : "Visited"}</button>
        </div>
    );
};

export default Country;