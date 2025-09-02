'use strict';
const e = require('express');
// var sha1 = require('sha1');
var randtoken = require('rand-token');
var mongoose = require('mongoose'),
    state = mongoose.model('state'),
    country = mongoose.model('country');
var moment = require('moment');


exports.add_state = function (req, res) {

    state.find({ state_name: req.body.state_name }, function (err, num) {
        if (num.length >= 1) {
           res.json(
            {msg:"State exists!"}
           );
        } else {

            var body = req.body;
            console.log(body)
            var new_state_task = new state({

                state_name: body.state_name,
                country_id: body.country_id,
                created_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
                // updated_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
            });

            new_state_task.save(function (err, task) {
                if (err)
                    res.send(err);
                res.json(task);
            });
        }
    })
}


    exports.state_list = function (req, res) {
    var list = []
    state.find({ deleted_status: false }, async function (err, resp) {
        if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
            
            var countryArr = await country.find({ _id: resp[i].country_id }).exec();
            var country_name = "";
            if (countryArr[0] != undefined && countryArr[0] != "") {
                country_name = countryArr[0].country_name;
            }
            list.push({
                sno: i + 1,
                _id: resp[i]._id,
                state_name: resp[i].state_name,
                country_id: resp[i].country_id,
                country_name: country_name
            })
        }
        res.json({ state_list: list, error: false });
      }
    })
}


exports.state_list_byID = function (req, res) {
    var list = []
    state.find({ deleted_status: false, _id: req.body.state_id }, async function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
            var countryArr = await country.find({ _id: resp[i].country_id }).exec();
            var country_name = "";
            if (countryArr[0] != undefined && countryArr[0] != "") {
                country_name = countryArr[0].country_name;
            }
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            state_name: resp[i].state_name,
            country_id: resp[i].country_id,
            country_name: country_name
          })
        }
        res.json({ state_list: list, error: false });
      }
    })
}


exports.state_update = async function(req, res){

    if (!req.body.state_id) {
        return res.status(400).json({
            error: 'Missing state id'
        });
    } else {
        var query = {
            state_name: req.body.state_name,
            country_id: req.body.country_id
        }
        await state.findOneAndUpdate({ _id: req.body.state_id}, query);
        res.json({
            message: "Updated successfully"
        });
    }
}


exports.state_delete = async function(req, res){

    if (!req.body.state_id) {
        return res.status(400).json({   
            error: 'Missing state id'
        });
    } else {
        var query = {
            deleted_status: true
        }
        await state.findOneAndUpdate({ _id: req.body.state_id}, query);
        res.json({
            message: "Record deleted successfully"
        });
    }
}






// Add the new function to your existing stateController

exports.state_list_by_country = async function (req, res) {
    const { country_id } = req.params; // Expecting country_id in the URL parameter
    
    var list = [];
    try {
        const states = await state.find({ deleted_status: false, country_id }).exec();
        for (let i = 0; i < states.length; i++) {
            const countryArr = await country.find({ _id: states[i].country_id }).exec();
            const country_name = countryArr[0] ? countryArr[0].country_name : '';
            list.push({
                sno: i + 1,
                _id: states[i]._id,
                state_name: states[i].state_name,
                country_id: states[i].country_id,
                country_name: country_name,
            });
        }
        res.json({ state_list: list, error: false });
    } catch (err) {
        res.status(400).json({ error: 'Failed to fetch states' });
    }
};
