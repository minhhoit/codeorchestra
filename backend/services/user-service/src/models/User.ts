import { DataTypes, Model } from 'sequelize'
import { sequelize } from '../config/database'

export interface UserAttributes {
  id?: number
  email: string
  username: string
  passwordHash: string
  firstName?: string
  lastName?: string
  createdAt?: Date
  updatedAt?: Date
}

export class User extends Model<UserAttributes> implements UserAttributes {
  public id!: number
  public email!: string
  public username!: string
  public passwordHash!: string
  public firstName?: string
  public lastName?: string
  public readonly createdAt!: Date
  public readonly updatedAt!: Date
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true,
  }
)
