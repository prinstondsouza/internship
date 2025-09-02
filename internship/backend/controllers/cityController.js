    'use strict';
    const e = require('express');
    // var sha1 = require('sha1');
    var randtoken = require('rand-token');
    var mongoose = require('mongoose'),
        city = mongoose.model('city'),
        state = mongoose.model('state'),
        country = mongoose.model('country');
    var moment = require('moment');


    exports.add_city = function (req, res) {

        city.find({ city_name: req.body.city_name }, function (err, num) {
            if (num.length >= 1) {
            res.json(
                {msg:"City exists!"}
            );
            } else {

                var body = req.body;
                console.log(body)
                var new_city_task = new city({

                    city_name: body.city_name,
                    state_id: body.state_id,
                    created_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
                    // updated_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
                });

                new_city_task.save(function (err, task) {
                    if (err)
                        res.send(err);
                    res.json(task);
                });
            }
        })
    }


        exports.city_list = function (req, res) {
        var list = []
        city.find({ deleted_status: false }, async function (err, resp) {
            if (err) {
                return res.status(400).json({
                    error: err
                });
            } else {
                for (var i = 0; i < resp.length; i++) {

                    var stateArr = await state.find({ _id: resp[i].state_id }).exec();
                    var state_name = "";
                    var country_id = "";
                    var country_name = "";

                    if (stateArr[0] != undefined && stateArr[0] != "") {
                        state_name = stateArr[0].state_name;
                        country_id = stateArr[0].country_id;

                        // Get country using country_id from state
                        var countryArr = await country.find({ _id: country_id }).exec();
                        if (countryArr[0] != undefined && countryArr[0] != "") {
                            country_name = countryArr[0].country_name;
                        }
                    }

                    list.push({
                        sno: i + 1,
                        _id: resp[i].id,
                        city_name: resp[i].city_name,
                        state_id: resp[i].state_id,
                        state_name: state_name,
                        country_id: country_id,
                        country_name: country_name
                    });
                }
            }
            res.json({ city_list: list, error: false });
        })
    }



    // ERROR

    //   } else {
        //     for (var i = 0; i < resp.length; i++) {
                
        //         var stateArr = await state.find({ _id: resp[i].state_id }).exec();
        //         var state_name = "";
        //         if (stateArr[0] != undefined && stateArr[0] != "") {
        //             state_name = stateArr[0].state_name;
        //         }
        //         var countryArr = await country.find({ _id: resp[i].country_id }).exec();
        //         var country_name = "";
        //         if (countryArr[0] != undefined && countryArr[0] != "") {
        //             country_name = countryArr[0].country_name;
        //         }
        //         list.push({
        //             sno: i + 1,
        //             _id: resp[i]._id,
        //             city_name: resp[i].city_name,
        //             state_id: resp[i].state_id,
        //             state_name: state_name,
        //             country_id: resp[i].country_id,
        //             country_name: country_name
        //         })
        //     }













    exports.city_list_byID = function (req, res) {
        var list = []
        city.find({ deleted_status: false, _id: req.body.city_id }, async function (err, resp) {
        if (err) {
            return res.status(400).json({
            error: err
            });
        } else {
                for (var i = 0; i < resp.length; i++) {

                    var stateArr = await state.find({ _id: resp[i].state_id }).exec();
                    var state_name = "";
                    var country_id = "";
                    var country_name = "";

                    if (stateArr[0] != undefined && stateArr[0] != "") {
                        state_name = stateArr[0].state_name;
                        country_id = stateArr[0].country_id;

                        // Get country using country_id from state
                        var countryArr = await country.find({ _id: country_id }).exec();
                        if (countryArr[0] != undefined && countryArr[0] != "") {
                            country_name = countryArr[0].country_name;
                        }
                    }

                    list.push({
                        sno: i + 1,
                        _id: resp[i].id,
                        city_name: resp[i].city_name,
                        state_id: resp[i].state_id,
                        state_name: state_name,
                        country_id: country_id,
                        country_name: country_name
                    });
                }
            }
            res.json({ city_list: list, error: false });
        })
    }


    exports.city_update = async function(req, res){

        if (!req.body.city_id) {
            return res.status(400).json({
                error: 'Missing city id'
            });
        } else {
            var query = {
                city_name: req.body.city_name,
                state_id: req.body.state_id
            }
            await city.findOneAndUpdate({ _id: req.body.city_id}, query);
            res.json({
                message: "Updated successfully"
            });
        }
    }


    exports.city_delete = async function(req, res){

        if (!req.body.city_id) {
            return res.status(400).json({   
                error: 'Missing city id'
            });
        } else {
            var query = {
                deleted_status: true
            }
            await city.findOneAndUpdate({ _id: req.body.city_id}, query);
            res.json({
                message: "Record deleted successfully"
            });
        }
    }