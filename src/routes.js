const { Router } = require('express');
const UserModel = require('./apps/models/Users');
const routes = new Router();
const UserController = require('./apps/controllers/UserController');


routes.get('/users', async (req, res) => {
    return UserController.create(req, res);
});

routes.post('/users', async (req, res) => {
    return UserController.create(req, res);
});

routes.get('/', (req, res) => {
    return res.send({ message: 'connected with success' });
});

module.exports = routes;
