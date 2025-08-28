const participationModel = require('../models/participationmodel');

exports.createParticipation = async (req, res) => {
    const {participant_id, test_id, position } = req.body;
    try{
        const result = await participationModel.createParticipation(participant_id, test_id, position);
        if(result.affectedRows === 0) {
            return res.status(400).json({error: 'Failed to create participation'});
        }
        return res.status(201).json({message:'participation created successfully'});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({error:'Internal Server Error'});
    }
}