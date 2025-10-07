const express = require('express');

const routes = express.Router();

const adminCtl = require('../controllers/adminCtl');

routes.get("/",adminCtl.adminHome);

routes.get("/viewAdmin",adminCtl.viewAdmin);

routes.get("/addAdmin", adminCtl.addAdmin);

module.exports = routes;