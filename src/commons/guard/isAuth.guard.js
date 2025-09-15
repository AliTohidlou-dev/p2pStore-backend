const jwt = require('jsonwebtoken');
const isAuthMessages = require('../messages/isAuth.message');
const Users = require('../../modules/user/user.model');
const cookiesName = require('../messages/cookiesName.enum');
const isAuth = (req, res, next) => {
  try {
    const token = req.signedCookies[cookiesName.AccessToken];        
    if(!token) return res.status(401).json({message: isAuthMessages.loginAgain})
    jwt.verify(token, process.env.JWT_TOKEN,(err,decoded) => {
      if(err) return res.status(403).json({message: isAuthMessages.invalidToken})
      Users.findOne({_id:decoded.id},{OTP:0,verification:0}).lean()
    .then((user) => {
      if(!user) return res.status(403).json({message: isAuthMessages.invalidToken});
      req.user=user
      return next();
    })
    .catch((err) => {
      next(err)
    })
  })
  } catch (error) {
    next(error)
  }
}

module.exports=isAuth;