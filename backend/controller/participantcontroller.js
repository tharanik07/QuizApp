const participantModel = require('../models/participantmodel');

exports.createParticipant = async (req, res) => {
    const { name, hostname } = req.body;
    try {
        const result = await participantModel.createParticipant(name, hostname);
        res.status(201).json({ message: 'Participant created successfully', id: result.insertId });
    } catch (error) {
        console.error('Error creating participant:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

