const router = require('express').Router();

router.post('/analyze', (req, res) => {
  const { stepCount, reasoning, code } = req.body;

  // Mock AI Logic - Connect OpenAI API here in future
  let feedback = {
    type: 'socratic',
    title: 'Reflective Prompt',
    message: 'How does this step bring you closer to the solution?'
  };

  if (!reasoning || reasoning.length < 5) {
    feedback = {
      type: 'metacognition_alert',
      title: 'Missing Rationale',
      message: 'The system cannot track your logic without reasoning. Please explain "Why".'
    };
  } else if (code.includes('for') || code.includes('while')) {
    feedback = {
      type: 'guide',
      title: 'Loop Structure Detected',
      message: 'Ensure your loop has a valid termination condition to avoid infinite cycles.'
    };
  }

  // Simulate 1s thinking time
  setTimeout(() => res.json(feedback), 1000);
});

module.exports = router;