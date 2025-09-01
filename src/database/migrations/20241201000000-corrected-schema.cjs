'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // ========================================
    // STEP 1: CREATE ALL TABLES
    // ========================================

    // 1. Create Users table (no dependencies)
    await queryInterface.createTable('users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      username: {
        type: Sequelize.STRING(127),
        allowNull: false,
        unique: true
      },
      email: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: true
      },
      password: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      balance: {
        type: Sequelize.DECIMAL(15, 2),
        defaultValue: 0.00,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // 2. Create Shares table (no dependencies)
    await queryInterface.createTable('shares', {
      share_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      symbol: {
        type: Sequelize.STRING(5),
        allowNull: false,
        unique: true
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      latest_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // 3. Create Portfolios table (depends on Users)
    await queryInterface.createTable('portfolios', {
      portfolio_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      balance: {
        type: Sequelize.DECIMAL(15, 2),
        defaultValue: 0.00,
        allowNull: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // 4. Create SharePrices table (depends on Shares)
    await queryInterface.createTable('share_prices', {
      price_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      share_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'shares',
          key: 'share_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      recorded_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // 5. Create Transactions table (depends on Users)
    await queryInterface.createTable('transactions', {
      transaction_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      transaction_type: {
        type: Sequelize.ENUM('DEPOSIT', 'WITHDRAWAL'),
        allowNull: false
      },
      amount: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false
      },
      description: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      transaction_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // 6. Create Orders table (depends on Users, Shares, Portfolios)
    await queryInterface.createTable('orders', {
      order_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      portfolio_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'portfolios',
          key: 'portfolio_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      share_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'shares',
          key: 'share_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      order_type: {
        type: Sequelize.ENUM('BUY', 'SELL'),
        allowNull: false
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      remaining_quantity: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      order_date: {
        type: Sequelize.DATE,
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('PENDING', 'COMPLETED', 'PARTIALLY_COMPLETED', 'CANCELLED'),
        allowNull: false,
        defaultValue: 'PENDING'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // 7. Create Trades table (depends on Users, Shares, Portfolios)
    await queryInterface.createTable('trades', {
      trade_id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      portfolio_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'portfolios',
          key: 'portfolio_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      share_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'shares',
          key: 'share_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      trade_type: {
        type: Sequelize.ENUM('BUY', 'SELL'),
        allowNull: false
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      price: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false
      },
      price_type: {
        type: Sequelize.ENUM('LIMIT', 'MARKET'),
        allowNull: false
      },
      trade_date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // 8. Create PortfolioHoldings table (depends on Portfolios, Shares)
    await queryInterface.createTable('portfolio_holdings', {
      portfolio_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'portfolios',
          key: 'portfolio_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      share_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: 'shares',
          key: 'share_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      average_price: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false,
        defaultValue: 0.00
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // ========================================
    // STEP 2: CREATE FUNCTIONS
    // ========================================

    // 1. Update timestamp function
    await queryInterface.sequelize.query(`
      CREATE OR REPLACE FUNCTION update_timestamp()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW."updatedAt" = NOW();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
    `);

    // 2. Update user balance function
    await queryInterface.sequelize.query(`
      CREATE OR REPLACE FUNCTION "public"."update_user_balance"()
        RETURNS "pg_catalog"."trigger" AS $BODY$
      DECLARE
          portfolio_user_id INT;
      BEGIN

          -- 1. Update user balance when a transaction occurs (DEPOSIT or WITHDRAWAL)
          IF TG_TABLE_NAME = 'transactions' THEN
              IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
                  IF NEW.transaction_type = 'DEPOSIT' THEN
                      UPDATE users
                      SET balance = balance + NEW.amount
                      WHERE id = NEW.user_id;
                  
                  ELSIF NEW.transaction_type = 'WITHDRAWAL' THEN
                      IF (SELECT balance FROM users WHERE id = NEW.user_id) < NEW.amount THEN
                          RAISE EXCEPTION 'Insufficient balance for withdrawal';
                      END IF;

                      UPDATE users
                      SET balance = balance - NEW.amount
                      WHERE id = NEW.user_id;
                  END IF;
              END IF;
          END IF;

          -- 2. Update balance based on changes to trades in portfolios
          IF TG_TABLE_NAME = 'trades' AND (TG_OP = 'INSERT' OR TG_OP = 'UPDATE' OR TG_OP = 'DELETE') THEN
              SELECT user_id INTO portfolio_user_id FROM portfolios WHERE portfolio_id = NEW.portfolio_id;

              IF NEW.trade_type = 'BUY' THEN
                  UPDATE users
                  SET balance = balance - (NEW.quantity * NEW.price)
                  WHERE id = portfolio_user_id;
              ELSIF NEW.trade_type = 'SELL' THEN
                  UPDATE users
                  SET balance = balance + (NEW.quantity * NEW.price)
                  WHERE id = portfolio_user_id;
              END IF;
          END IF;

          RETURN NEW;
      END;
      $BODY$
        LANGUAGE plpgsql VOLATILE
        COST 100
    `);

    // 3. Prevent negative balance function
    await queryInterface.sequelize.query(`
      CREATE OR REPLACE FUNCTION prevent_negative_balance()
      RETURNS TRIGGER AS $$
      BEGIN
          IF ((SELECT balance FROM users WHERE id = NEW.user_id) < NEW.amount) THEN
              RAISE EXCEPTION 'Insufficient balance for this transaction. Cannot proceed. Please deposit more funds.';
          END IF;
          RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
    `);

    // ========================================
    // STEP 3: CREATE TRIGGERS
    // ========================================

    // 1. Update timestamp triggers for all tables
    const tables = ['users', 'portfolios', 'shares', 'portfolio_holdings', 'transactions', 'trades', 'share_prices', 'orders'];
    for (const table of tables) {
      await queryInterface.sequelize.query(`
        CREATE TRIGGER trg_update_${table}_timestamp
        BEFORE UPDATE ON "${table}"
        FOR EACH ROW
        EXECUTE PROCEDURE update_timestamp();
      `);
    }

    // 2. User balance update triggers
    await queryInterface.sequelize.query(`
      CREATE TRIGGER update_user_balance_transactions_trigger
      AFTER INSERT OR UPDATE ON "transactions"
      FOR EACH ROW
      EXECUTE FUNCTION update_user_balance();
    `);

    await queryInterface.sequelize.query(`
      CREATE TRIGGER update_user_balance_trades_trigger
      AFTER INSERT OR UPDATE OR DELETE ON "trades"
      FOR EACH ROW
      EXECUTE FUNCTION update_user_balance();
    `);

    // 3. Prevent negative balance trigger
    await queryInterface.sequelize.query(`
      CREATE TRIGGER prevent_negative_balance_trigger
      BEFORE UPDATE OR INSERT ON "transactions"
      FOR EACH ROW
      WHEN (NEW.transaction_type = 'WITHDRAWAL')
      EXECUTE FUNCTION prevent_negative_balance();
    `);

    // ========================================
    // STEP 4: CREATE INDEXES
    // ========================================

    // User indexes
    await queryInterface.addIndex('users', ['username']);
    await queryInterface.addIndex('users', ['email']);

    // Share indexes
    await queryInterface.addIndex('shares', ['symbol']);

    // Portfolio indexes
    await queryInterface.addIndex('portfolios', ['user_id']);

    // Transaction indexes
    await queryInterface.addIndex('transactions', ['user_id']);
    await queryInterface.addIndex('transactions', ['transaction_type']);

    // Trade indexes
    await queryInterface.addIndex('trades', ['portfolio_id']);
    await queryInterface.addIndex('trades', ['share_id']);

    // Order indexes
    await queryInterface.addIndex('orders', ['portfolio_id']);
    await queryInterface.addIndex('orders', ['share_id']);
    await queryInterface.addIndex('orders', ['status']);

    // PortfolioHoldings indexes
    await queryInterface.addIndex('portfolio_holdings', ['portfolio_id']);
    await queryInterface.addIndex('portfolio_holdings', ['share_id']);

    // SharePrices indexes
    await queryInterface.addIndex('share_prices', ['share_id']);
    await queryInterface.addIndex('share_prices', ['recorded_at']);

    // Unique constraint for portfolio_holdings
    await queryInterface.addConstraint('portfolio_holdings', {
      fields: ['portfolio_id', 'share_id'],
      type: 'unique',
      name: 'portfolio_holdings_portfolio_share_unique'
    });
  },

  async down(queryInterface, Sequelize) {
    // ========================================
    // STEP 1: DROP TRIGGERS
    // ========================================
    
    // Drop all update timestamp triggers
    const tables = ['users', 'portfolios', 'shares', 'portfolio_holdings', 'transactions', 'trades', 'share_prices', 'orders'];
    for (const table of tables) {
      await queryInterface.sequelize.query(`
        DROP TRIGGER IF EXISTS trg_update_${table}_timestamp ON "${table}";
      `);
    }

    // Drop user balance triggers
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS update_user_balance_transactions_trigger ON "transactions";
    `);

    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS update_user_balance_trades_trigger ON "trades";
    `);

    // Drop prevent negative balance trigger
    await queryInterface.sequelize.query(`
      DROP TRIGGER IF EXISTS prevent_negative_balance_trigger ON "transactions";
    `);

    // ========================================
    // STEP 2: DROP FUNCTIONS
    // ========================================
    
    await queryInterface.sequelize.query(`
      DROP FUNCTION IF EXISTS update_timestamp();
    `);

    await queryInterface.sequelize.query(`
      DROP FUNCTION IF EXISTS update_user_balance();
    `);

    await queryInterface.sequelize.query(`
      DROP FUNCTION IF EXISTS prevent_negative_balance();
    `);

    // ========================================
    // STEP 3: DROP TABLES (in reverse order)
    // ========================================
    
    await queryInterface.dropTable('portfolio_holdings');
    await queryInterface.dropTable('trades');
    await queryInterface.dropTable('orders');
    await queryInterface.dropTable('transactions');
    await queryInterface.dropTable('share_prices');
    await queryInterface.dropTable('portfolios');
    await queryInterface.dropTable('shares');
    await queryInterface.dropTable('users');
  }
};
