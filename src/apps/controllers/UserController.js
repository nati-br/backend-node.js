const Users = require('../models/Users');
class UserController { 
    async create(req, res) {
        const { name, email } = req.body;
        const user = await Users.create({ name, email });
        return res.send({ user });
    }
}

module.exports = new UserController;
