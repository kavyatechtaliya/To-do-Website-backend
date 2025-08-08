import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Task } from './task.entity';
import { PassportModule } from '@nestjs/passport';
import { User } from './user.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([Task, User]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
