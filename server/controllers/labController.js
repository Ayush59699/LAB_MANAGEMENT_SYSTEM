const Lab = require('../models/Lab');

// @route   GET api/labs
exports.getAllLabs = async (req, res) => {
    try {
        const labs = await Lab.find();
        res.json(labs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   PUT api/labs/:id
exports.updateLab = async (req, res) => {
    try {
        const { availabilityStatus } = req.body;
        
        let lab = await Lab.findById(req.params.id);
        if (!lab) return res.status(404).json({ msg: 'Lab not found' });
        
        lab.availabilityStatus = availabilityStatus || lab.availabilityStatus;
        
        await lab.save();
        res.json(lab);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
