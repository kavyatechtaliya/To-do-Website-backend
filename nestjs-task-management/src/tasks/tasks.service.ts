import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskStatus } from './task-status.enum';
import { CreateTaskDto } from './dto/create-task.dto';
import { getFilterDto } from './dto/filter-task.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Task } from './task.entity';
import { Where } from 'sequelize/types/utils';
import { Op, or } from 'sequelize';
import { GetUser } from 'src/auth/get-user.decorator';
import { User } from './user.entity';

@Injectable()
export class TasksService {
  tasksModel: any;
  constructor(
    @InjectModel(Task)
    private taskModel: typeof Task,
  ) {}

  getAllTasks(user: User): Promise<Task[]> {
    return this.taskModel.findAll({ where: { userId: user.id } });
  }

  async getAllTaskByFilter(filterDto: getFilterDto): Promise<Task[]> {
    const { status, search } = filterDto;
    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (search) {
      where[Op.or] = [
        {
          title: { [Op.iLike]: `%${search}%` },
        },
        {
          status: { [Op.iLike]: `%${search}%` },
        },
      ];
    }

    return this.taskModel.findAll({ where });
  }

  async getTaskById(id: string): Promise<Task> {
    const task = await this.taskModel.findByPk(id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  async DeleteTaskById(id: string): Promise<{ message: string }> {
    const taskIndex = await this.taskModel.destroy({
      where: { id },
    });
    if (taskIndex === 0) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return { message: `Task with ID ${id} has been deleted.` };
  }

  async updateTask(id: string, status: TaskStatus) {
    const taskes = await this.taskModel.update({ status }, { where: { id } }); 
    if (!taskes) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return `Task with ID ${id} updated successfully.`;
  }

  async createTask(
    CreateTaskDto: CreateTaskDto,
    @GetUser() user: User,
  ): Promise<Task> {
    const { title, description } = CreateTaskDto;
    const task = await this.taskModel.create({
      title,
      description,
      status: TaskStatus.OPEN,
      userId: user.id,
    });
    return task;
  }
}
