import Link from 'next/link';
import React, { Fragment } from 'react';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import Head from 'next/head';
import { useState, useEffect } from 'react';
import Router from 'next/router';
import Cookies from 'universal-cookie';
import { BootstrapTable, TableHeaderColumn } from 'react-bootstrap-table';
// import Sidebar from '../sidebar';
// import Topbar from '../topbar';
// import { AddCaretaker, CaretakerList, EditCaretaker, DeleteCaretaker } from '../../actions/caretakerAction';
// import { UserList } from '../../actions/userAction';
import { admin_login } from '../actions/adminAction';
// import { areaListById, stateList, countryList, stateListById } from '../../actions/locationAction';
import axios from 'axios';
import { API } from '../config';


import { isAuthenticated } from '../utils/auth';  // Import auth check


const cookies = new Cookies();

const AdminLogin = () => {
    const [values, setValues] = useState({
        username:'',
        password:'',
        mssg:''
    });

    const [msg, setmsg] = useState('');
    const { username, password, mssg, loading} = values;




    useEffect(() => {
        if (isAuthenticated()) {
            Router.push('/dashboard');  // Redirect if user is already logged in
        }
    }, []);


    // const handleSubmit = (e) => {
    //     e.preventDefault();
        
    //     var admin_data={username, password}

    //     admin_login(admin_data).then(res => {

    //         if (res.error) {
    //             setValues({ ...values });
    //         } else {
    //             setTimeout(() => {
    //                 setValues({ ...values, loading: true, mssg:res.msg })
    //             });
    //             if(mssg === "Login Successful") {
    //             setTimeout(() => {
    //                 setValues({ ...values, loading: false })
    //                 Router.push(`/dashboard`);
    //             });
    //         }

    //         }
    //     });
    // };



const handleSubmit = (e) => {
    e.preventDefault();
    
    var admin_data = { username, password };

    admin_login(admin_data).then(res => {
        if (res.error) {
            setValues({ ...values });
        } else {
            setValues({ ...values, loading: true, mssg: res.msg });

            if (res.msg === "Login Successful") {
                setTimeout(() => {
                    localStorage.setItem('id', res.admin_id);
                    cookies.set('auth_token', res.token, { path: '/' });  // Save token in cookies
                    setValues({ ...values, loading: false });
                    Router.push('/dashboard');
                }, 500); // Slight delay to ensure loading state is displayed
            }
        }
    }).catch(error => {
        console.error("Login error:", error);
        // Optionally handle errors here (e.g., show an alert)
    });
};





    const handleChange = name => e => {
        setValues({ ...values, [name]: e.target.value });
        
    };

    return (
        <div id="wrapper">
            <Head>
                <title>Admin Login</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
                <meta name="title" content='Country' />
                <meta property="og:image" content="/icons/app_logo.jpeg" />
                <meta itemprop="image" content="/icons/app_logo.jpeg"></meta>
                <meta property="og:image:width" content="200" />
                <meta property="og:image:height" content="200" />
            </Head>
            {/* <Topbar />
            <Sidebar /> */}
            <div className="content-page">
                <div className="content">
                    <div className="container-fluid">
                        {/* <div className="row">
                            <div className="col-12" style={{ position: "fixed", zIndex: "1" }}>
                                <div className="page-title-box">
                                    <h4 className="page-title float-left">Admin Login</h4>
                                    <ol className="breadcrumb float-right" style={{ marginRight: "300px" }}>
                                        <li className="breadcrumb-item"> <Link href='/dashboard'><a>Dashboard</a></Link></li>
                                        <li className="breadcrumb-item active">Admin Login</li>
                                    </ol>
                                    <div className="clearfix"></div>
                                </div>
                            </div>
                        </div> */}
                        <br></br><br></br><br></br>

                        <div className="row">
                            <div className="col-md-6">
                                <div className="card-box" style={{ paddingBottom: "50px" }}>
                                    <h4 className="m-t-0 m-b-30 header-title"></h4>
                                    <div className="form-group form-inline">
                                        <label>Admin Login</label>
                                    </div>
                                    <form role="form" onSubmit={handleSubmit} >
                                        <div className="form-group">
                                            <label htmlFor="text">Username</label>

                                            <input type="text" className="form-control" placeholder="Username" id="username" name="username" onChange={handleChange('username')} required />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="text">Password</label>

                                            <input type="password" className="form-control" placeholder="Password" id="password" name="password" onChange={handleChange('password')} required />
                                        </div>

                                        <br></br>
                                        <button type="submit" className="btn btn-primary" >Login</button>
                                        {loading ? (<div class="alert alert-success margin-top-10">{mssg}</div>) : null}
                                    </form>
                                </div>
                            </div>

                        </div>
                        {msg ? (<div class="alert alert-success margin-top-10"> {msg}</div>) : null}
                    </div>
                </div>
            </div>

        </div>
    );

};
export default AdminLogin;