import React from 'react';

const ShowFlag = (flag) => {
    return (
        <div className='showFlag'>
            <img className='smallImg' src={flag.flag} alt="" />
        </div>
    );
};

export default ShowFlag;