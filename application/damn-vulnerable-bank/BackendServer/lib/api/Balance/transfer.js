const router = require("express").Router();
const Model = require("../../../models/index");
const Response = require("../../Response");
const statusCodes = require("../../statusCodes");
const { validateUserToken } = require("../../../middlewares/validateToken");
const { encryptResponse, decryptRequest } = require("../../../middlewares/crypt");
router.post("/", [validateUserToken, decryptRequest], async (req,res) => {
 const r = new Response();
 const from = req.account_number;
 const {to_account: to, amount} = req.body;
 try {
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 2147483647 || !Number.isSafeInteger(to) || to === from) {
   r.status = statusCodes.BAD_INPUT; r.data = {message:"Invalid transfer"}; return res.json(encryptResponse(r));
  }
  await Model.users.sequelize.transaction(async transaction => {
   const accounts = await Model.users.findAll({where:{account_number:[from,to]},order:[["account_number","ASC"]],transaction,lock:transaction.LOCK.UPDATE});
   const sender = accounts.find(a=>a.account_number===from);
   const receiver = accounts.find(a=>a.account_number===to);
   const beneficiary = await Model.beneficiaries.findOne({where:{account_number:from,beneficiary_account_number:to,approved:true},transaction,lock:transaction.LOCK.UPDATE});
   if (!sender || !receiver || !beneficiary || sender.balance < amount || receiver.balance + amount > 2147483647) throw new Error("TRANSFER_REJECTED");
   await sender.update({balance:sender.balance-amount},{transaction});
   await receiver.update({balance:receiver.balance+amount},{transaction});
   await Model.transactions.create({from_account:from,to_account:to,amount},{transaction});
  });
  r.status=statusCodes.SUCCESS; r.data={message:"Success"};
 } catch(error) {
  r.status=error.message==="TRANSFER_REJECTED"?statusCodes.BAD_INPUT:statusCodes.SERVER_ERROR;
  r.data={message:"Transfer rejected"};
 }
 return res.json(encryptResponse(r));
});
module.exports=router;
