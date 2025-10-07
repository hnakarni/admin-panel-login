

module.exports.adminHome = (req,res)=>{
    // console.log("admin home");
    return res.render('adminHome')
}

module.exports.viewAdmin  = (req,res) =>{
    return res.render('viewAdmin');
}

module.exports.addAdmin = (req,res)=>{
    return res.render('AddAdmin');
}