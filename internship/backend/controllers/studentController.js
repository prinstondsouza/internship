'use strict';
const e = require('express');
// var sha1 = require('sha1');
var randtoken = require('rand-token');
var mongoose = require('mongoose'),
    student = mongoose.model('student');
var moment = require('moment');


exports.add_student_data = function (req, res) {

    student.find({ student_usn: req.body.student_usn }, function (err, num) {
        if (num.length >= 1) {
           res.json(
            {msg:"USN exists!"}
           );
        } else {

            var body = req.body;
            console.log(body)
            var new_student_task = new student({

                student_name: body.student_name,
                student_usn: body.student_usn,
                student_branch: body.student_branch,
                created_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
                // updated_date: moment().utcOffset("+05:30").format("DD MMM, YYYY hh:mm a"),
            });

            new_student_task.save(function (err, task) {
                if (err)
                    res.send(err);
                res.json(task);
            });
        }
    })
}


    exports.student_list = function (req, res) {
    var list = []
    student.find({ deleted_status: false }, function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            student_name: resp[i].student_name,
            student_usn: resp[i].student_usn,
            student_branch: resp[i].student_branch,
          })
        }
        res.json({ student_list: list, error: false });
      }
    })
}



exports.student_list_byID = function (req, res) {
    var list = []
    student.find({ deleted_status: false, _id: req.body.student_id }, function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            student_name: resp[i].student_name,
            student_usn: resp[i].student_usn,
            student_branch: resp[i].student_branch,
          })
        }
        res.json({ student_list: list, error: false });
      }
    })
}




exports.student_update = async function(req, res){

    if (!req.body.student_id) {
        return res.status(400).json({
            error: 'Missing student id'
        });
    } else {
        var query = {
            student_name: req.body.student_name,
            student_usn:req.body.student_usn,
            student_branch:req.body.student_branch,
        }
        await student.findOneAndUpdate({ _id: req.body.student_id}, query);
        res.json({
            message: "Updated successfully"
        });
    }
}



exports.student_delete = async function(req, res){

    if (!req.body.student_id) {
        return res.status(400).json({   
            error: 'Missing student id'
        });
    } else {
        var query = {
            deleted_status: true
        }
        await student.findOneAndUpdate({ _id: req.body.student_id}, query);
        res.json({
            message: "Record deleted successfully"
        });
    }
}