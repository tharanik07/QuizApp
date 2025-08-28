const testModel = require('../models/testmodel');
const participationModel = require('../models/participationmodel');

exports.addTest = async (req, res) => {
    const {name,user_id} = req.body;
    try {
        const result = await testModel.createTest(name,user_id);
        if(result.affectedRows === 0){
            return res.status(500).json({error:"Failed to create test"});
        }
        return res.status(201).json({message:"Test created successfully"});
    }
    catch(err){
        return res.status(500).json({error:"Internal server error"});
    }
}

exports.getTestsByUser = async (req, res) => {
    const { userId } = req.params;
    try {
        const tests = await testModel.getTestsByUserId(userId);
        return res.status(200).json({ tests });
    }
    catch(err){
        console.error("Error fetching tests by user:", err);
        return res.status(500).json({error:"Internal server error"});
    }
}

exports.getTestsByUserId = async (req, res) => {
    try {
        const userId = req.params.userId;
        const tests = await testModel.getTestsByUserId(userId);
        res.json(tests);
    } catch (error) {
        console.error('Error fetching tests by user ID:', error);
        res.status(500).json({ error: 'Failed to fetch tests' });
    }
};

exports.getTestResults = async (req, res) => {
    try {
        const testId = req.params.testId;
        const results = await participationModel.getTestResults(testId);
        const stats = await participationModel.getTestStats(testId);
        
        res.json({
            results: results,
            stats: stats
        });
    } catch (error) {
        console.error('Error fetching test results:', error);
        res.status(500).json({ error: 'Failed to fetch test results' });
    }
};


