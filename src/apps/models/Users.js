const { Model, DataTypes } = require('sequelize');

class users extends Model {
    static init(sequelize) {
        super.init(
            {
                name: DataTypes.STRING,
                user_name: DataTypes.STRING,
                email: DataTypes.STRING,
                avatar: DataTypes.STRING,
                bio: DataTypes.STRING,
                gender: DataTypes.STRING,
                password_hash: DataTypes.STRING,
            },
            {
                sequelize, // <-- É obrigatório passar esta propriedade aqui
            }
        );

        return this;
    }
}

module.exports = users;