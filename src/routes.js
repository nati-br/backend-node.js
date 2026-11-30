const { Router } = require('express');
const UserModel = require('./apps/models/Users');
const routes = new Router();


routes.get('/users', async (req, res) => {
    const users = await UserModel.findAll();
    res.send({ users: allUsers })
});


routes.get('/', (req, res) => {
    return res.send({ message: 'connected with success' });
});

module.exports = routes;
