import { Injectable } from '@nestjs/common';

export interface Dog {
  name: string;
  age: number;
  breed: string;
}

@Injectable()
export class DogsService {
  // For this lab we keep data in memory, similar to CatsService.
  private readonly dogs: Dog[] = [];

  create(dog: Dog): void {
    this.dogs.push(dog);
  }

  findAll(): Dog[] {
    return this.dogs;
  }
}

