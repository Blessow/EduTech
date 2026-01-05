const router = require('express').Router();
const Session = require('../models/Session');
const auth = require('../middleware/auth');

router.post('/save', auth, async (req, res) => {
  try {
    const { problemTitle, domain, steps } = req.body;
    const newSession = new Session({
      userId: req.user.id,
      problemTitle,
      domain,
      steps
    });
    const session = await newSession.save();
    res.json(session);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(sessions);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;