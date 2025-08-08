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
import { TaskStatus } from './task-status.enum';
import { UUIDV4 } from 'sequelize';
import { User } from './user.entity';

@Table({ tableName: 'tasks', paranoid: true, timestamps: true })
export class Task extends Model {
  static findIndex(id: string) {
    throw new Error('Method not implemented.');
  }
  static save(task: Promise<Task>) {
    throw new Error('Method not implemented.');
  }
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({ allowNull: false })
  title: string;

  @Column({ allowNull: false })
  description: string;

  @Column({
    type: DataType.ENUM(...Object.values(TaskStatus)),
    allowNull: false,
    defaultValue: TaskStatus.OPEN,
  })
  status: TaskStatus;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  userId: string;

  @BelongsTo(() => User)
  user: User;
}
