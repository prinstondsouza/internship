'use strict';
const e = require('express');
// var sha1 = require('sha1');
var randtoken = require('rand-token');
var mongoose = require('mongoose'),
    country = mongoose.model('country');
var moment = require('moment');


exports.add_country = function (req, res) {

    country.find({ country_name: req.body.country_name }, function (err, num) {
        if (num.length >= 1) {
           res.json(
            {msg:"Country exists!"}
           );
        } else {

            var body = req.body;
            console.log(body)
            var new_country_task = new country({

                country_name: body.country_name,
                created_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
                // updated_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
            });

            new_country_task.save(function (err, task) {
                if (err)
                    res.send(err);
                res.json(task);
            });
        }
    })
}


    exports.country_list = function (req, res) {
    var list = []
    country.find({ deleted_status: false }, function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            country_name: resp[i].country_name
          })
        }
        res.json({ country_list: list, error: false });
      }
    })
}


exports.country_list_byID = function (req, res) {
    var list = []
    country.find({ deleted_status: false, _id: req.body.country_id }, function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            country_name: resp[i].country_name
          })
        }
        res.json({ country_list: list, error: false });
      }
    })
}


exports.country_update = async function(req, res){

    if (!req.body.country_id) {
        return res.status(400).json({
            error: 'Missing country id'
        });
    } else {
        var query = {
            country_name: req.body.country_name,
        }
        await country.findOneAndUpdate({ _id: req.body.country_id}, query);
        res.json({
            message: "Updated successfully"
        });
    }
}

exports.country_delete = async function(req, res){

    if (!req.body.country_id) {
        return res.status(400).json({   
            error: 'Missing country id'
        });
    } else {
        var query = {
            deleted_status: true
        }
        await country.findOneAndUpdate({ _id: req.body.country_id}, query);
        res.json({
            message: "Record deleted successfully"
        });
    }
}