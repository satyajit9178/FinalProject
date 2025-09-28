const Class = require('../models/Class');

const generateClassCode = () => Math.random().toString(36).substring(2, 8).toUpperCase();

exports.createClass = async (req, res) => {
  try {
    const newClass = new Class({
      name: req.body.name,
      teacher: req.user.id,
      classCode: generateClassCode(),
    });
    const savedClass = await newClass.save();
    res.status(201).json(savedClass);
  } catch (error) { res.status(500).json({ message: 'Server error creating class' }); }
};

exports.getClasses = async (req, res) => {
  try {
    const query = req.user.role === 'teacher' ? { teacher: req.user.id } : { students: req.user.id };
    const classes = await Class.find(query).populate('teacher', 'username').sort({ createdAt: -1 });
    res.json(classes);
  } catch (error) { res.status(500).json({ message: 'Server error fetching classes' }); }
};

exports.joinClass = async (req, res) => {
  try {
    const classToJoin = await Class.findOne({ classCode: req.body.classCode });
    if (!classToJoin) return res.status(404).json({ message: 'Class not found with that code' });
    
    await Class.updateOne({ _id: classToJoin._id }, { $addToSet: { students: req.user.id } });
    res.json({ message: 'Successfully joined class' });
  } catch (error) { res.status(500).json({ message: 'Server error joining class' }); }
};

exports.startClass = async (req, res) => {
    try {
        const classToStart = await Class.findById(req.params.id);
        if (!classToStart || classToStart.teacher.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to start this class' });
        }
        classToStart.status = 'active';
        await classToStart.save();
        res.json(classToStart);
    } catch (error) { res.status(500).json({ message: 'Server error starting class' }); }
};
