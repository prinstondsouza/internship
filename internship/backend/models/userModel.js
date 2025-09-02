const mongoose = require('mongoose');
const crypto = require('crypto');

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            default:''
        },
        password: {
            type: String,
            default:''
        },
        deleted_status:{
            type:String,
            default:false
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('user', userSchema);