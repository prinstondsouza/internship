import Topbar from './topbar';
import Link from 'next/link';
import Sidebar from './sidebar';
import Head  from 'next/head';
import Content from './content';


import { useEffect } from 'react';
import Router from 'next/router';
import { isAuthenticated } from '../utils/auth';  // Import auth helper


const Signup = () => {
    

    useEffect(() => {
        // If the user is not authenticated, redirect to login page
        if (!isAuthenticated()) {
            Router.push('/login');
        }
    }, []);
    
    
    
    
    
    return (
        <div id="wrapper">

            <Head>
            <title>Dashboard</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
<meta name="title" content='Dashboard' />
            </Head>
        <Topbar/>
        <Sidebar/>
        <Content/>
        </div> 
    );
};

export default Signup;