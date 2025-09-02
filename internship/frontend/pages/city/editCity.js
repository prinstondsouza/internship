import Link from 'next/link';
import React, { Fragment } from 'react';
import Swal from 'sweetalert2/dist/sweetalert2.js'
import Head from 'next/head';
import { useState, useEffect } from 'react';
import Router from 'next/router';
import { useRouter } from 'next/router';
import Cookies from 'universal-cookie';
import { BootstrapTable, TableHeaderColumn } from 'react-bootstrap-table';
import Sidebar from '../sidebar';
import Topbar from '../topbar';
// import { AddCaretaker, CaretakerList, EditCaretaker, DeleteCaretaker } from '../../actions/caretakerAction';
// import { UserList } from '../../actions/userAction';
import { edit_city, cityListById } from '../../actions/cityAction';
import { state_list } from '../../actions/stateAction';
import { country_list } from '../../actions/countryAction';
import { state_list_by_country } from '../../actions/stateAction';
// import { areaListById, stateList, countryList, stateListById } from '../../actions/locationAction';
import axios from 'axios';
import { API } from '../../config';


const cookies = new Cookies();

const CityEdit = () => {
        const router = useRouter();
        const city_id=router.query._id;
    const [values, setValues] = useState({
        city_name:'',
        state_id:'',
        country_id:''

    });

    const [states, setStates] = useState([]);
    const [countries, setCountries] = useState([]);    
    const [msg, setmsg] = useState('');
    const { city_name,state_id, country_id, loading} = values;
    



    useEffect(() => {
            loadCityDetails();
        }, []);
    
        const loadCityDetails = () => {
            cityListById(city_id).then(data => {
                   alert(JSON.stringify(data));
                if (data.error) {
                    console.log(data.error);
                } else {
                    //alert(data.caretakerLists);
                    // console.log(data.caretakerDetailLists);
                    setValues({ ...values, city_name: data.city_list[0].city_name,
                        state_id: data.city_list[0].state_id, 
                        country_id: data.city_list[0].country_id
                     });
                }
            })
        }





        useEffect(() => {
            country_list().then(data => {
                alert(JSON.stringify(data));
                if (data.error) {
                    console.log(data.error);
                } else {
                    setCountries(data.country_list);
                }
            });
        }, []);


        
        // useEffect(() => {
        //     state_list().then(data => {
        //         // alert(JSON.stringify(data));
        //         if (data.error) {
        //             console.log(data.error);
        //         } else {
        //             setStates(data.state_list);
        //         }
        //     });
        // }, []);


    

    useEffect(() => {
            if (country_id) {
                // Fetch states for the selected country
                state_list_by_country(country_id).then(data => {
                    alert(JSON.stringify(data));
                    if (data.error) {
                        console.log(data.error);
                    } else {
                        setStates(data.state_list);
                    }
                });
            } else {
                setStates([]);  // Clear states when no country is selected
            }
        }, [country_id]); // This effect runs when country_id changes


    const handleSubmit = (e) => {
        e.preventDefault();
        
        var city_data={city_id,city_name,state_id}

        edit_city(city_data).then(res => {

            if (res.error) {
                setValues({ ...values });
            } else {
                setTimeout(() => {
                    setValues({ ...values, loading: true })
                });
                setTimeout(() => {
                    setValues({ ...values, loading: false })
                    Router.push(`/city/viewCity`);
                }, 1000);

            }
        });
    };
    const handleChange = name => e => {
        setValues({ ...values, [name]: e.target.value });
        
    };

    return (
        <div id="wrapper">
            <Head>
                <title>City Edit</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
                <meta name="title" content='Country' />
                <meta property="og:image" content="/icons/app_logo.jpeg" />
                <meta itemprop="image" content="/icons/app_logo.jpeg"></meta>
                <meta property="og:image:width" content="200" />
                <meta property="og:image:height" content="200" />
            </Head>
            <Topbar />
            <Sidebar />
            <div className="content-page">
                <div className="content">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12" style={{ position: "fixed", zIndex: "1" }}>
                                <div className="page-title-box">
                                    <h4 className="page-title float-left">City Edit</h4>
                                    <ol className="breadcrumb float-right" style={{ marginRight: "300px" }}>
                                        <li className="breadcrumb-item"> <Link href='/dashboard'><a>Dashboard</a></Link></li>
                                        <li className="breadcrumb-item active">City Edit</li>
                                    </ol>
                                    <div className="clearfix"></div>
                                </div>
                            </div>
                        </div>
                        <br></br><br></br><br></br>

                        <div className="row">
                            <div className="col-md-6">
                                <div className="card-box" style={{ paddingBottom: "50px" }}>
                                    <h4 className="m-t-0 m-b-   30 header-title"></h4>
                                    <div className="form-group form-inline">
                                        <label>Edit City Details</label>
                                    </div>
                                    <form role="form" onSubmit={handleSubmit} >
                                        <div className="form-group">
                                            <label htmlFor="text">City Name</label>
                                            <input type="text" value={city_name} className="form-control" placeholder="City Name" id="city_name" name="city_name" onChange={handleChange('city_name')} required />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="text">Country</label>
                                            <select className="form-control" id="country_id" name="country_id" value={country_id} onChange={handleChange('country_id')} required>
                                                <option value="">Select Country</option>
                                                {countries.map((country) => (
                                                    <option key={country._id} value={country._id}>{country.country_name}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="form-group">
                                        <label htmlFor="text">State</label>
                                        <select className="form-control" id="state_id" name="state_id" value={state_id} onChange={handleChange('state_id')} required disabled={!country_id}>
                                            <option value="">Select State</option>
                                            {states.map(state => (
                                                <option key={state._id} value={state._id}>{state.state_name}</option>
                                            ))}
                                        </select>
                                        </div>


                                        <br></br>
                                        <button type="submit" className="btn btn-primary" >Save</button>
                                        {loading ? (<div class="alert alert-success margin-top-10">Updated Successfully</div>) : null}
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
export default CityEdit;