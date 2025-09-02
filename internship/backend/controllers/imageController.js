'use strict';
const e = require('express');
// var sha1 = require('sha1');
var randtoken = require('rand-token');
var mongoose = require('mongoose'),
    image = mongoose.model('image');
var moment = require('moment');


exports.add_image = function (req, res) {

    image.find({ image_name: req.body.image_name }, function (err, num) {
        if (num.length >= 1) {
           res.json(
            {msg:"Image exists!"}
           );
        } else {
            
            var body = req.body;
            console.log(body)
            var image_url = "";
             if (req.file) {
                image_url = process.env.IMAGE_URL + "demo_image/" + req.file.filename
            }
            var new_image_task = new image({
                image_name: body.image_name,
                image_url: image_url
            });

            new_image_task.save(function (err, task) {
                if (err)
                    res.send(err);
                res.json(task);
            });
        }
    })
}



exports.image_list = function (req, res) {
    var list = []
    image.find({ deleted_status: false }, function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            image_name: resp[i].image_name,
            image_url: resp[i].image_url
          })
        }
        res.json({ image_list: list, error: false });
      }
    })
}




exports.image_list_byID = function (req, res) {
    var list = []
    image.find({ deleted_status: false, _id: req.body.image_id }, function (err, resp) {
      if (err) {
        return res.status(400).json({
          error: err
        });
      } else {
        for (var i = 0; i < resp.length; i++) {
          list.push({
            sno: i + 1,
            _id: resp[i]._id,
            image_name: resp[i].image_name,
            image_url: resp[i].image_url
          })
        }
        res.json({ image_list: list, error: false });
      }
    })
}




exports.image_edit = async function(req, res){

    if (!req.body.image_id) {
        return res.status(400).json({
            error: 'Missing image id'
        });
    } else {
        var image_url = "";
        // if (req.file) {
        //     image_url = process.env.IMAGE_URL + "demo_image/" + req.file.filename
        // }
        // var query = {
        //     image_name: req.body.image_name,
        //     image_url: image_url
        // }

        if (req.file) {
            image_url = process.env.IMAGE_URL + "demo_image/" + req.file.filename
            var query = {
              image_name: req.body.image_name,
              image_url: image_url
            }
        }
        else {
            var query = {
              image_name: req.body.image_name,
            }
        }


        await image.findOneAndUpdate({ _id: req.body.image_id}, query);
        res.json({
            message: "Updated successfully"
        });
    }
}




exports.image_delete = async function(req, res){

    if (!req.body.image_id) {
        return res.status(400).json({   
            error: 'Missing image id'
        });
    } else {
        var query = {
            deleted_status: true
        }
        await image.findOneAndUpdate({ _id: req.body.image_id}, query);
        res.json({
            message: "Image deleted successfully"
        });
    }
}