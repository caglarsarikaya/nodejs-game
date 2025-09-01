'use strict';

const bcrypt = require('bcrypt');

const saltRounds = 10;

const options = {
  individualHooks: true,
};

module.exports = {
  up: async (queryInterface) => {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      // Hash passwords with bcrypt
      const hashedPasswords = await Promise.all(
        ['SecurePass123!', 'Trading2024!', 'Investor456!', 'Trader789!', 'Finance2024!'].map((pwd) => 
          bcrypt.hash(pwd, saltRounds)
        ),
      );

      // Insert realistic users with proper names
      const userData = [
        {
          username: 'john_trader',
          email: 'john.trader@email.com',
          password: hashedPasswords[0],
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-15'),
          balance: 0,
        },
        {
          username: 'sarah_investor',
          email: 'sarah.investor@email.com',
          password: hashedPasswords[1],
          createdAt: new Date('2024-02-20'),
          updatedAt: new Date('2024-02-20'),
          balance: 0,
        },
        {
          username: 'mike_portfolio',
          email: 'mike.portfolio@email.com',
          password: hashedPasswords[2],
          createdAt: new Date('2024-03-10'),
          updatedAt: new Date('2024-03-10'),
          balance: 0,
        },
        {
          username: 'emma_stocks',
          email: 'emma.stocks@email.com',
          password: hashedPasswords[3],
          createdAt: new Date('2024-04-05'),
          updatedAt: new Date('2024-04-05'),
          balance: 0,
        },
        {
          username: 'david_finance',
          email: 'david.finance@email.com',
          password: hashedPasswords[4],
          createdAt: new Date('2024-05-12'),
          updatedAt: new Date('2024-05-12'),
          balance: 0,
        },
      ];

      await queryInterface.bulkInsert('users', userData, { ...options, transaction });

      const usersQuery = await queryInterface.sequelize.query(`SELECT id FROM users;`, {
        transaction,
      });
      const userRows = usersQuery[0];

      // Insert realistic shares with current market symbols and prices
      const shareData = [
        {
          symbol: 'APL',
          name: 'Apple Inc.',
          latest_price: 195.89,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          symbol: 'TSL',
          name: 'Tesla, Inc.',
          latest_price: 248.50,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          symbol: 'GGL',
          name: 'Alphabet Inc. (GGLe)',
          latest_price: 142.65,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          symbol: 'AMZ',
          name: 'Amazon.com, Inc.',
          latest_price: 151.94,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          symbol: 'MST',
          name: 'Microsoft Corporation',
          latest_price: 374.58,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          symbol: 'NDA',
          name: 'NVIDIA Corporation',
          latest_price: 485.09,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          symbol: 'MTA',
          name: 'MTA Platforms, Inc.',
          latest_price: 334.92,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
        {
          symbol: 'FLX',
          name: 'Netflix, Inc.',
          latest_price: 485.09,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date('2024-01-01'),
        },
      ];

      await queryInterface.bulkInsert('shares', shareData, { ...options, transaction });

      // Get shares and share IDs from the database
      const sharesQuery = await queryInterface.sequelize.query(`SELECT share_id, symbol FROM shares;`, { transaction });
      const shareRows = sharesQuery[0];
      
      if (!shareRows || shareRows.length === 0) {
        throw new Error('No shares found in database. Migration may have failed.');
      }

      // Insert realistic share prices (current market prices as of 2024)
      const sharePricesData = [
        // APL - Apple
        { share_id: shareRows.find(s => s.symbol === 'APL').share_id, price: 195.89, recorded_at: new Date('2024-12-01 09:30:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'APL').share_id, price: 196.45, recorded_at: new Date('2024-12-01 10:00:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'APL').share_id, price: 197.12, recorded_at: new Date('2024-12-01 10:30:00'), createdAt: new Date(), updatedAt: new Date() },
        
        // TSL - Tesla
        { share_id: shareRows.find(s => s.symbol === 'TSL').share_id, price: 248.50, recorded_at: new Date('2024-12-01 09:30:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'TSL').share_id, price: 249.75, recorded_at: new Date('2024-12-01 10:00:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'TSL').share_id, price: 251.20, recorded_at: new Date('2024-12-01 10:30:00'), createdAt: new Date(), updatedAt: new Date() },
        
        // GGL - GGLe
        { share_id: shareRows.find(s => s.symbol === 'GGL').share_id, price: 142.65, recorded_at: new Date('2024-12-01 09:30:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'GGL').share_id, price: 143.20, recorded_at: new Date('2024-12-01 10:00:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'GGL').share_id, price: 143.85, recorded_at: new Date('2024-12-01 10:30:00'), createdAt: new Date(), updatedAt: new Date() },
        
        // AMZ - Amazon
        { share_id: shareRows.find(s => s.symbol === 'AMZ').share_id, price: 151.94, recorded_at: new Date('2024-12-01 09:30:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'AMZ').share_id, price: 152.50, recorded_at: new Date('2024-12-01 10:00:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'AMZ').share_id, price: 153.15, recorded_at: new Date('2024-12-01 10:30:00'), createdAt: new Date(), updatedAt: new Date() },
        
        // MST - Microsoft
        { share_id: shareRows.find(s => s.symbol === 'MST').share_id, price: 374.58, recorded_at: new Date('2024-12-01 09:30:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'MST').share_id, price: 375.25, recorded_at: new Date('2024-12-01 10:00:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'MST').share_id, price: 376.10, recorded_at: new Date('2024-12-01 10:30:00'), createdAt: new Date(), updatedAt: new Date() },
        
        // NDA - NVIDIA
        { share_id: shareRows.find(s => s.symbol === 'NDA').share_id, price: 485.09, recorded_at: new Date('2024-12-01 09:30:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'NDA').share_id, price: 486.75, recorded_at: new Date('2024-12-01 10:00:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'NDA').share_id, price: 488.50, recorded_at: new Date('2024-12-01 10:30:00'), createdAt: new Date(), updatedAt: new Date() },
        
        // MTA - MTA
        { share_id: shareRows.find(s => s.symbol === 'MTA').share_id, price: 334.92, recorded_at: new Date('2024-12-01 09:30:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'MTA').share_id, price: 335.60, recorded_at: new Date('2024-12-01 10:00:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'MTA').share_id, price: 336.25, recorded_at: new Date('2024-12-01 10:30:00'), createdAt: new Date(), updatedAt: new Date() },
        
        // FLX - Netflix
        { share_id: shareRows.find(s => s.symbol === 'FLX').share_id, price: 485.09, recorded_at: new Date('2024-12-01 09:30:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'FLX').share_id, price: 486.75, recorded_at: new Date('2024-12-01 10:00:00'), createdAt: new Date(), updatedAt: new Date() },
        { share_id: shareRows.find(s => s.symbol === 'FLX').share_id, price: 488.50, recorded_at: new Date('2024-12-01 10:30:00'), createdAt: new Date(), updatedAt: new Date() },
      ];

      await queryInterface.bulkInsert('share_prices', sharePricesData, { ...options, transaction });

      // Insert initial deposits for users
      const transactionsDepositData = [
        {
          user_id: userRows[0].id,
          transaction_type: 'DEPOSIT',
          amount: 50000.00,
          description: 'Initial deposit for trading',
          transaction_date: new Date('2024-01-15 10:00:00'),
          createdAt: new Date('2024-01-15 10:00:00'),
          updatedAt: new Date('2024-01-15 10:00:00'),
        },
        {
          user_id: userRows[1].id,
          transaction_type: 'DEPOSIT',
          amount: 75000.00,
          description: 'Investment capital',
          transaction_date: new Date('2024-02-20 14:30:00'),
          createdAt: new Date('2024-02-20 14:30:00'),
          updatedAt: new Date('2024-02-20 14:30:00'),
        },
        {
          user_id: userRows[2].id,
          transaction_type: 'DEPOSIT',
          amount: 100000.00,
          description: 'Portfolio funding',
          transaction_date: new Date('2024-03-10 09:15:00'),
          createdAt: new Date('2024-03-10 09:15:00'),
          updatedAt: new Date('2024-03-10 09:15:00'),
        },
        {
          user_id: userRows[3].id,
          transaction_type: 'DEPOSIT',
          amount: 25000.00,
          description: 'Starting investment',
          transaction_date: new Date('2024-04-05 16:45:00'),
          createdAt: new Date('2024-04-05 16:45:00'),
          updatedAt: new Date('2024-04-05 16:45:00'),
        },
        {
          user_id: userRows[4].id,
          transaction_type: 'DEPOSIT',
          amount: 150000.00,
          description: 'Finance portfolio funding',
          transaction_date: new Date('2024-05-12 11:20:00'),
          createdAt: new Date('2024-05-12 11:20:00'),
          updatedAt: new Date('2024-05-12 11:20:00'),
        },
      ];

      await queryInterface.bulkInsert('transactions', transactionsDepositData, { ...options, transaction });

      // Create portfolios for each user
      const portfolioData = userRows.map((user) => ({
        user_id: user.id,
        balance: 0.00,
        createdAt: new Date(),
        updatedAt: new Date(),
      }));

      await queryInterface.bulkInsert('portfolios', portfolioData, { ...options, transaction });

      // Get portfolios and their IDs from the database
      const portfolioQuery = await queryInterface.sequelize.query(`SELECT portfolio_id, user_id FROM portfolios;`, { transaction });
      const portfolioRows = portfolioQuery[0];

      // Insert realistic trades with current market prices
      const tradesData = [
        // John Trader - APL trades
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[0].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'APL').share_id,
          trade_type: 'BUY',
          quantity: 100,
          price: 195.89,
          price_type: 'MARKET',
          trade_date: new Date('2024-01-16 10:30:00'),
          createdAt: new Date('2024-01-16 10:30:00'),
          updatedAt: new Date('2024-01-16 10:30:00'),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[0].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'TSL').share_id,
          trade_type: 'BUY',
          quantity: 50,
          price: 248.50,
          price_type: 'MARKET',
          trade_date: new Date('2024-01-17 14:15:00'),
          createdAt: new Date('2024-01-17 14:15:00'),
          updatedAt: new Date('2024-01-17 14:15:00'),
        },
        
        // Sarah Investor - GGL and MST
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[1].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'GGL').share_id,
          trade_type: 'BUY',
          quantity: 200,
          price: 142.65,
          price_type: 'MARKET',
          trade_date: new Date('2024-02-21 09:45:00'),
          createdAt: new Date('2024-02-21 09:45:00'),
          updatedAt: new Date('2024-02-21 09:45:00'),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[1].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'MST').share_id,
          trade_type: 'BUY',
          quantity: 75,
          price: 374.58,
          price_type: 'MARKET',
          trade_date: new Date('2024-02-22 11:20:00'),
          createdAt: new Date('2024-02-22 11:20:00'),
          updatedAt: new Date('2024-02-22 11:20:00'),
        },
        
        // Mike Portfolio - NDA and MTA
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[2].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'NDA').share_id,
          trade_type: 'BUY',
          quantity: 100,
          price: 485.09,
          price_type: 'MARKET',
          trade_date: new Date('2024-03-11 13:30:00'),
          createdAt: new Date('2024-03-11 13:30:00'),
          updatedAt: new Date('2024-03-11 13:30:00'),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[2].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'MTA').share_id,
          trade_type: 'BUY',
          quantity: 150,
          price: 334.92,
          price_type: 'MARKET',
          trade_date: new Date('2024-03-12 15:45:00'),
          createdAt: new Date('2024-03-12 15:45:00'),
          updatedAt: new Date('2024-03-12 15:45:00'),
        },
        
        // Emma Stocks - AMZ and FLX
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[3].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'AMZ').share_id,
          trade_type: 'BUY',
          quantity: 25,
          price: 151.94,
          price_type: 'MARKET',
          trade_date: new Date('2024-04-06 10:15:00'),
          createdAt: new Date('2024-04-06 10:15:00'),
          updatedAt: new Date('2024-04-06 10:15:00'),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[3].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'FLX').share_id,
          trade_type: 'BUY',
          quantity: 30,
          price: 485.09,
          price_type: 'MARKET',
          trade_date: new Date('2024-04-07 12:30:00'),
          createdAt: new Date('2024-04-07 12:30:00'),
          updatedAt: new Date('2024-04-07 12:30:00'),
        },
        
        // David Finance - Diversified portfolio
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[4].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'APL').share_id,
          trade_type: 'BUY',
          quantity: 200,
          price: 195.89,
          price_type: 'MARKET',
          trade_date: new Date('2024-05-13 09:00:00'),
          createdAt: new Date('2024-05-13 09:00:00'),
          updatedAt: new Date('2024-05-13 09:00:00'),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[4].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'TSL').share_id,
          trade_type: 'BUY',
          quantity: 100,
          price: 248.50,
          price_type: 'MARKET',
          trade_date: new Date('2024-05-14 14:20:00'),
          createdAt: new Date('2024-05-14 14:20:00'),
          updatedAt: new Date('2024-05-14 14:20:00'),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[4].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'GGL').share_id,
          trade_type: 'BUY',
          quantity: 150,
          price: 142.65,
          price_type: 'MARKET',
          trade_date: new Date('2024-05-15 11:45:00'),
          createdAt: new Date('2024-05-15 11:45:00'),
          updatedAt: new Date('2024-05-15 11:45:00'),
        },
      ];

      await queryInterface.bulkInsert('trades', tradesData, { ...options, transaction });

      // Insert portfolio holdings based on trades
      const portfolioHoldingsData = [
        // John Trader holdings
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[0].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'APL').share_id,
          quantity: 100,
          average_price: 195.89,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[0].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'TSL').share_id,
          quantity: 50,
          average_price: 248.50,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        
        // Sarah Investor holdings
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[1].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'GGL').share_id,
          quantity: 200,
          average_price: 142.65,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[1].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'MST').share_id,
          quantity: 75,
          average_price: 374.58,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        
        // Mike Portfolio holdings
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[2].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'NDA').share_id,
          quantity: 100,
          average_price: 485.09,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[2].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'MTA').share_id,
          quantity: 150,
          average_price: 334.92,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        
        // Emma Stocks holdings
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[3].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'AMZ').share_id,
          quantity: 25,
          average_price: 151.94,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[3].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'FLX').share_id,
          quantity: 30,
          average_price: 485.09,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        
        // David Finance holdings
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[4].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'APL').share_id,
          quantity: 200,
          average_price: 195.89,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[4].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'TSL').share_id,
          quantity: 100,
          average_price: 248.50,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[4].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'GGL').share_id,
          quantity: 150,
          average_price: 142.65,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      await queryInterface.bulkInsert('portfolio_holdings', portfolioHoldingsData, { ...options, transaction });

      // Insert some pending orders
      const ordersData = [
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[0].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'NDA').share_id,
          order_type: 'BUY',
          quantity: 25,
          remaining_quantity: 25,
          price: 480.00,
          order_date: new Date('2024-12-01 11:00:00'),
          status: 'PENDING',
          createdAt: new Date('2024-12-01 11:00:00'),
          updatedAt: new Date('2024-12-01 11:00:00'),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[1].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'APL').share_id,
          order_type: 'SELL',
          quantity: 50,
          remaining_quantity: 50,
          price: 200.00,
          order_date: new Date('2024-12-01 11:30:00'),
          status: 'PENDING',
          createdAt: new Date('2024-12-01 11:30:00'),
          updatedAt: new Date('2024-12-01 11:30:00'),
        },
        {
          portfolio_id: portfolioRows.find(p => p.user_id === userRows[2].id).portfolio_id,
          share_id: shareRows.find(s => s.symbol === 'TSL').share_id,
          order_type: 'BUY',
          quantity: 75,
          remaining_quantity: 75,
          price: 245.00,
          order_date: new Date('2024-12-01 12:00:00'),
          status: 'PENDING',
          createdAt: new Date('2024-12-01 12:00:00'),
          updatedAt: new Date('2024-12-01 12:00:00'),
        },
      ];

      await queryInterface.bulkInsert('orders', ordersData, { ...options, transaction });

      // Insert some withdrawals
      const transactionsWithdrawalData = [
        {
          user_id: userRows[0].id,
          transaction_type: 'WITHDRAWAL',
          amount: 5000.00,
          description: 'Personal withdrawal',
          transaction_date: new Date('2024-06-15 16:30:00'),
          createdAt: new Date('2024-06-15 16:30:00'),
          updatedAt: new Date('2024-06-15 16:30:00'),
        },
        {
          user_id: userRows[1].id,
          transaction_type: 'WITHDRAWAL',
          amount: 10000.00,
          description: 'Investment withdrawal',
          transaction_date: new Date('2024-07-20 14:15:00'),
          createdAt: new Date('2024-07-20 14:15:00'),
          updatedAt: new Date('2024-07-20 14:15:00'),
        },
        {
          user_id: userRows[3].id,
          transaction_type: 'WITHDRAWAL',
          amount: 3000.00,
          description: 'Partial withdrawal',
          transaction_date: new Date('2024-08-10 11:45:00'),
          createdAt: new Date('2024-08-10 11:45:00'),
          updatedAt: new Date('2024-08-10 11:45:00'),
        },
      ];

      await queryInterface.bulkInsert('transactions', transactionsWithdrawalData, { ...options, transaction });

      await transaction.commit();

      console.log('✅ Corrected seed data inserted successfully!');
      console.log('📊 Created 5 users with realistic portfolios');
      console.log('📈 Added 8 popular stocks with current market prices');
      console.log('💰 Generated realistic trading history and orders');

    } catch (error) {
      await transaction.rollback();
      console.error('❌ Seed data insertion failed:', error);
      throw error;
    }
  },

  down: async (queryInterface) => {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      // Rollback inserted data in the correct order (reverse of creation)
      await queryInterface.bulkDelete('orders', null, { ...options, transaction });
      await queryInterface.bulkDelete('portfolio_holdings', null, { ...options, transaction });
      await queryInterface.bulkDelete('trades', null, { ...options, transaction });
      await queryInterface.bulkDelete('transactions', null, { ...options, transaction });
      await queryInterface.bulkDelete('share_prices', null, { ...options, transaction });
      await queryInterface.bulkDelete('portfolios', null, { ...options, transaction });
      await queryInterface.bulkDelete('shares', null, { ...options, transaction });
      await queryInterface.bulkDelete('users', null, { ...options, transaction });

      await transaction.commit();
      console.log('✅ Seed data removed successfully!');
    } catch (error) {
      await transaction.rollback();
      console.error('❌ Seed data deletion failed:', error);
      throw error;
    }
  },
};
