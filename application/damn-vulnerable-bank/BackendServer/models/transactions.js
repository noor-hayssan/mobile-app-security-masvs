module.exports = function(sequelize, DataTypes) {
	var Transactions = sequelize.define("transactions", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        from_account: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        to_account: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        amount: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: { isInt: true, min: 1 }
        }
    }, {
        timestamps: false
    });
	return Transactions;
};
