const notFound=(req, res, next)=>{
  return res.status(404).json({
    status:404,
    error:{
      type: "Not Found",
      message: "This route does not exist"
    }
  })
}
const internal=(error, req, res, next)=>{
  return res.status(error.status || 500).json({
    status:error.status || 500,
    error:{
      type:"Internal Error",
      message:error.message || "Internal server error"
    }
  })
}

module.exports={
  notFound,
  internal
}