/* eslint-disable prettier/prettier */
import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  DataType,
  BelongsTo,
  ForeignKey,
  AllowNull,
} from 'sequelize-typescript';
import { Task } from './task.entity';
import { HasMany } from 'sequelize-typescript';

@Table({ tableName: 'user_auth', paranoid: true, timestamps: true })
export class User extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({ allowNull: false, unique: true })
  declare username: string;

  @Column({ allowNull: false })
  declare password: string;

  @HasMany(() => Task)
  tasks: Task[];
}
