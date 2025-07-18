import React from 'react';
import Banner from '../Banner/Banner';
import Homepage from '../Homepage/Homepage';

const Home = () => {
    return (
        <div className='bg-gradient-to-br from-blue-50 to-yellow-200'>
            <Banner></Banner>
            <Homepage></Homepage>
        </div>
    );
};

export default Home;