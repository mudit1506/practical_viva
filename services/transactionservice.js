const Account = require('../models/Account');

async function checkBalance(userId, accountId, amount) {
  const account = await Account.findOne({ _id: accountId, userId });

  if (!account) throw new Error("Account not found");

  if (account.balance < amount) {
    throw new Error("Insufficient funds");
  }

  return account;
}

module.exports = { checkBalance };