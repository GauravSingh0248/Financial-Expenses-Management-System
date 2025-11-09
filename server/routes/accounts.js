import express from 'express';
import Account from '../models/Account.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all accounts for the authenticated user
router.get('/', async (req, res) => {
  try {
    const accounts = await Account.find({ userId: req.user.userId });
    res.json(accounts);
  } catch (error) {
    console.error('Get accounts error:', error);
    res.status(500).json({ error: 'Server error fetching accounts' });
  }
});

// Create a new account
router.post('/', async (req, res) => {
  try {
    const { name, type, balance } = req.body;

    if (!name || !type) {
      return res.status(400).json({ error: 'Name and type are required' });
    }

    const account = new Account({
      userId: req.user.userId,
      name,
      type,
      balance: balance || 0
    });

    await account.save();
    res.status(201).json(account);
  } catch (error) {
    console.error('Create account error:', error);
    res.status(500).json({ error: 'Server error creating account' });
  }
});

// Delete an account
router.delete('/:id', async (req, res) => {
  try {
    const account = await Account.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }

    await Account.deleteOne({ _id: req.params.id });
    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ error: 'Server error deleting account' });
  }
});

export default router;

