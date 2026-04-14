const Lab = require('../models/Lab');

exports.getAllLabs = async (req, res) => {
    try {
        const labs = await Lab.find();
        res.json(labs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getLabById = async (req, res) => {
    try {
        const lab = await Lab.findById(req.params.id);
        if (!lab) return res.status(404).json({ msg: 'Lab not found' });
        res.json(lab);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.createLab = async (req, res) => {
    try {
        const { labCode, labName, block, floor, totalSystems, labType } = req.body;
        
        let lab = await Lab.findOne({ labCode });
        if (lab) {
            return res.status(400).json({ msg: 'Lab already exists' });
        }

        lab = new Lab({
            labCode,
            labName,
            block,
            floor,
            totalSystems,
            labType
        });

        await lab.save();
        res.json(lab);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateLab = async (req, res) => {
    try {
        const { availabilityStatus } = req.body;

        let lab = await Lab.findById(req.params.id);
        if (!lab)
            return res.status(404).json({ msg: 'Lab not found' });

        lab.availabilityStatus = availabilityStatus || lab.availabilityStatus;

        await lab.save();
        res.json(lab);
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
