const Sequelize = require('sequelize');
const Users = require('../apps/models/Users');
const  models = [Users];
const databaseConfig = require('../configs/db');

class Database {
    constructor() {
        this.init();
    }

    init() {
        this.sequelize = new Sequelize(databaseConfig);
        models.map((model) => model.init(this.sequelize));
    }
}

module.exports = new Database();