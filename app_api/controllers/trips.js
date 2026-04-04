const mongoose = require('mongoose');
const Trip = require('../models/travlr'); //Register model
const Model = mongoose.model('trips');


// GET: /trips - list all trips
const tripsList = async (req, res) => {
    try {
        const q = await Model
            .find({})
            .exec();

        return res
            .status(200)
            .json(q);
    } catch (err) {
        return res
            .status(500)
            .json(err);
    }
};

//GET: /trips - lists all the trips
//regardless of outcome, response must include HTML status code
//and JSON message to the requesting client
const tripsFindByCode = async(req, res) => {
    const q = await Model
    .find({'code' : req.params.tripCode }) //Return single record
    .exec();

    //Uncomment the following line to show results of querey
    //on the console
    // console.log(q);

    if(!q)
    { //Database returned no data
        return res
                .status(404)
                .json(err);
    } else { // Return resulting trip list
        return res
                .status(200)
                .json(q);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};