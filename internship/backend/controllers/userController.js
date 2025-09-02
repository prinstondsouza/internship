'use strict';
const e = require('express');
// var sha1 = require('sha1');
var randtoken = require('rand-token');
var mongoose = require('mongoose'),
    user = mongoose.model('user');
var moment = require('moment');


exports.add_user = function (req, res) {

    user.find({ username: req.body.username }, function (err, num) {
        if (num.length >= 1) {
           res.json(
            {msg:"User already exist!"}
           );
        } else {

            var body = req.body;
            console.log(body)
            var new_user_task = new user({

                username: body.username,
                password: body.password,
                created_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
                // updated_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
            });

            new_user_task.save(function (err, task) {
                if (err)
                    res.send(err);
                res.json(task);
            });
        }
    })
}


    exports.user_list = function (req, res) {
    var list = []
    user.find({ deleted_status: false }, function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            username: resp[i].username
          })
        }
        res.json({ user_list: list, error: false });
      }
    })
}


exports.user_list_byID = function (req, res) {
    var list = []
    user.find({ deleted_status: false, _id: req.body.user_id }, function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            username: resp[i].username
          })
        }
        res.json({ user_list: list, error: false });
      }
    })
}



exports.user_update = async function(req, res){

    if (!req.body.user_id) {
        return res.status(400).json({
            error: 'Missing user id'
        });
    } else {
        var query = {
            username: req.body.username
        }
        await user.findOneAndUpdate({ _id: req.body.user_id}, query);
        res.json({
            message: "Updated successfully"
        });
    }
}



exports.user_delete = async function(req, res){

    if (!req.body.user_id) {
        return res.status(400).json({   
            error: 'Missing user id'
        });
    } else {
        var query = {
            deleted_status: true
        }
        await user.findOneAndUpdate({ _id: req.body.user_id}, query);
        res.json({
            message: "Record deleted successfully"
        });
    }
}



exports.user_login = function (req, res) {
  const { username, password } = req.body;
  user.find({ deleted_status: false, username: username }, function (err, resp) {
    if (err) {
      return res.status(400).json({ error: err });
    }
    if (resp.length === 0) {
      return res.json({ msg: "Invalid username or password" });
    }
    if (resp[0].password === password) {
      return res.json({ msg: "Login Successful" });
    } else {
      return res.json({ msg: "Invalid username or password" });
    }
  });
};
