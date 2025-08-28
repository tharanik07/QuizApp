const leaderboardModel = require('../models/leaderboardModel');

exports.addleaderBoard = async (req, res) => {
    const {test_id, participant_id, score, rank} = req.body;
    try{
        const result = await leaderboardModel.addleaderBoard(test_id, participant_id, score, rank);
        if(result.affectedRows === 0){
            return res.status(400).json({message:'Can not updated the Leaderboard'});
        }
        return res.status(201).json({message:'Leaderboard Updated sucessfully'});
    }
    catch(error){
        console.error('Error Message'+error);
        return res.status(500).json({error:'Internal servor error'});
    }
}