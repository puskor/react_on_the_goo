import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css"
import ShowFlag from './ShowFlag';

const Countries = ({ countriesData }) => {
    const countriesDatas = use(countriesData);
    const countries = countriesDatas.countries;
    const [visitCount,setVisiteCount] = useState([])

    const handelVisited = (flag)=>{
        const newVisitedFlag = [...visitCount,flag]
        setVisiteCount(newVisitedFlag)
    }

    // console.log(countries)
    return (
        <div>
            <h1>
                <p>Country Number : {countries.length}</p>
                <div>Visited Country : {visitCount.map(flag=>{
                    return <ShowFlag flag={flag}></ShowFlag>
                })}</div>
                <div className='countriesCss'>
                    {
                        countries.map((country) => {
                            return <Country key={country.ccn3.ccn3} country={country} handelVisited={handelVisited}></Country>
                        })
                    }
                </div>

            </h1>
        </div>
    );
};

export default Countries;