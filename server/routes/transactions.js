import express from 'express';
import Transaction from '../models/Transaction.js';
import Account from '../models/Account.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all transactions for the authenticated user
router.get('/', async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.userId })
      .populate('accountId', 'name type')
      .sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Server error fetching transactions' });
  }
});

// Get dashboard summary (total income, expenses, balance)
router.get('/summary', async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.userId });
    
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const netBalance = totalIncome - totalExpenses;

    res.json({
      totalIncome,
      totalExpenses,
      netBalance
    });
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({ error: 'Server error fetching summary' });
  }
});

// Get chart data for dashboard
router.get('/charts', async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.userId })
      .sort({ date: 1 });

    // Daily expenses for last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const dailyData = {};
    const categoryData = {};
    
    transactions.forEach(transaction => {
      const date = new Date(transaction.date).toISOString().split('T')[0];
      
      // Daily expenses
      if (transaction.type === 'expense' && new Date(transaction.date) >= thirtyDaysAgo) {
        if (!dailyData[date]) {
          dailyData[date] = 0;
        }
        dailyData[date] += transaction.amount;
      }
      
      // Category breakdown (expenses only)
      if (transaction.type === 'expense') {
        if (!categoryData[transaction.category]) {
          categoryData[transaction.category] = 0;
        }
        categoryData[transaction.category] += transaction.amount;
      }
    });

    // Convert daily data to array format
    const dailyExpenses = Object.keys(dailyData)
      .sort()
      .map(date => ({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        amount: dailyData[date]
      }));

    // Convert category data to array format
    const categoryBreakdown = Object.keys(categoryData)
      .map(category => ({
        name: category,
        value: categoryData[category]
      }))
      .sort((a, b) => b.value - a.value);

    // Monthly income vs expenses (last 6 months)
    const monthlyData = {};
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    transactions
      .filter(t => new Date(t.date) >= sixMonthsAgo)
      .forEach(transaction => {
        const date = new Date(transaction.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        const monthLabel = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        
        if (!monthlyData[monthKey]) {
          monthlyData[monthKey] = {
            month: monthLabel,
            income: 0,
            expenses: 0
          };
        }
        
        if (transaction.type === 'income') {
          monthlyData[monthKey].income += transaction.amount;
        } else {
          monthlyData[monthKey].expenses += transaction.amount;
        }
      });

    const monthlyComparison = Object.keys(monthlyData)
      .sort()
      .map(key => monthlyData[key]);

    res.json({
      dailyExpenses,
      categoryBreakdown,
      monthlyComparison
    });
  } catch (error) {
    console.error('Get charts error:', error);
    res.status(500).json({ error: 'Server error fetching chart data' });
  }
});

// Create a new transaction
router.post('/', async (req, res) => {
  try {
    const { accountId, type, amount, category, note, date } = req.body;

    if (!accountId || !type || !amount || !category) {
      return res.status(400).json({ error: 'Account, type, amount, and category are required' });
    }

    // Verify account belongs to user
    const account = await Account.findOne({
      _id: accountId,
      userId: req.user.userId
    });

    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }

    // Update account balance
    if (type === 'income') {
      account.balance += amount;
    } else {
      account.balance -= amount;
    }
    await account.save();

    const transaction = new Transaction({
      userId: req.user.userId,
      accountId,
      type,
      amount,
      category,
      note: note || '',
      date: date ? new Date(date) : new Date()
    });

    await transaction.save();
    const populatedTransaction = await Transaction.findById(transaction._id)
      .populate('accountId', 'name type');

    res.status(201).json(populatedTransaction);
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({ error: 'Server error creating transaction' });
  }
});

// Delete a transaction
router.delete('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    // Update account balance (reverse the transaction)
    const account = await Account.findById(transaction.accountId);
    if (account) {
      if (transaction.type === 'income') {
        account.balance -= transaction.amount;
      } else {
        account.balance += transaction.amount;
      }
      await account.save();
    }

    await Transaction.deleteOne({ _id: req.params.id });
    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Delete transaction error:', error);
    res.status(500).json({ error: 'Server error deleting transaction' });
  }
});

export default router;

