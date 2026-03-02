import express from "express";
import { changePin,AmountDeposit,AmountWithdraw,checkBalance, exitATM, loginUser, signUp, miniStatement, getProfile } from "../controller/user.controller.js";
import {Router} from "express";

const router = Router();


router.post("/login", loginUser);
router.post("/signup", signUp);
router.post("/checkbalance", checkBalance);
router.post("/ministatement", miniStatement);
router.post("/deposit", AmountDeposit);
router.post("/withdraw", AmountWithdraw);
router.put("/changepin", changePin);
router.post("/exit", exitATM);
router.post("/profile",getProfile);
export default  router;







