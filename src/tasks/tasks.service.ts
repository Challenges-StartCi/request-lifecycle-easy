import { Injectable, NotFoundException } from '@nestjs/common';

export interface Task {
  id: number;
  name: string;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [
    { id: 1, name: 'Task 1' },
    { id: 2, name: 'Task 2' },
    { id: 3, name: 'Task 3' },
  ];

  findAll(): Task[] {
    return this.tasks;
  }

  findById(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }
}
