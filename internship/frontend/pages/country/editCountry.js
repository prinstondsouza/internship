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
import { edit_country, countryListById } from '../../actions/countryAction';
// import { areaListById, stateList, countryList, stateListById } from '../../actions/locationAction';
import axios from 'axios';
import { API } from '../../config';


const cookies = new Cookies();

const CountryEdit = () => {
        const router = useRouter();
        const country_id=router.query._id;
    const [values, setValues] = useState({
        country_name:''
    });

    const [msg, setmsg] = useState('');
    const { country_name, loading} = values;
    useEffect(() => {
            loadCountryDetails();
        }, []);
    
        const loadCountryDetails = () => {
            countryListById(country_id).then(data => {
                //    alert(JSON.stringify(data));
                if (data.error) {
                    console.log(data.error);
                } else {
                    //alert(data.caretakerLists);
                    // console.log(data.caretakerDetailLists);
                    setValues({ ...values, country_name: data.country_list[0].country_name
                     });
                }
            })
        }
    const handleSubmit = (e) => {
        e.preventDefault();
        
        var country_data={country_id,country_name}

        edit_country(country_data).then(res => {

            if (res.error) {
                setValues({ ...values });
            } else {
                setTimeout(() => {
                    setValues({ ...values, loading: true })
                });
                setTimeout(() => {
                    setValues({ ...values, loading: false })
                    Router.push(`/country/viewCountry`);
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
                <title>Country Edit</title>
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
                                    <h4 className="page-title float-left">Country Edit</h4>
                                    <ol className="breadcrumb float-right" style={{ marginRight: "300px" }}>
                                        <li className="breadcrumb-item"> <Link href='/dashboard'><a>Dashboard</a></Link></li>
                                        <li className="breadcrumb-item active">Country Edit</li>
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
                                        <label>Edit Country Details</label>
                                    </div>
                                    <form role="form" onSubmit={handleSubmit} >
                                        <div className="form-group">
                                            <label htmlFor="text">Country Name</label>

                                            <input type="text" value={country_name} className="form-control" placeholder="Country Name" id="country_name" name="country_name" onChange={handleChange('country_name')} required />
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
export default CountryEdit;