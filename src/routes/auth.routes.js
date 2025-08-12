const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/auth.controller');
const { isAuthenticated } = require('../middlewares/authMiddleware');

const router = express.Router();

// 注册验证规则
const registerValidation = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('用户名长度必须在3-30个字符之间'),
  body('email')
    .isEmail()
    .withMessage('请提供有效的电子邮件地址'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('密码长度必须至少为6个字符')
];

// 登录验证规则
const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('请提供有效的电子邮件地址'),
  body('password')
    .notEmpty()
    .withMessage('密码不能为空')
];

// 路由
router.post('/register', registerValidation, authController.register);
router.post('/login', loginValidation, authController.login);
router.get('/me', isAuthenticated, authController.getCurrentUser);

module.exports = router; 