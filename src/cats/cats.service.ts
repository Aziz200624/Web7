import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

export interface Cat {
  name: string;
  age: number;
  breed: string;
}

// A provider in NestJS is a class that can be injected as a dependency.
// It usually contains business logic or data access logic and is managed
// by Nest's IoC (Inversion of Control) container.
@Injectable()
export class CatsService {
  // Seed data for testing ParseIntPipe + service logic.
  // POST /cats is forbidden in this lab, so we keep initial values.
  private readonly cats: Cat[] = [
    { name: 'Erlin', age: 11, breed: 'ginger' },
  ];

  create(cat: Cat): void {
    this.cats.push(cat);
  }

  findAll(): Cat[] {
    return this.cats;
  }

  findOne(id: number): Cat {
    // Lab requirement: find a cat by "age" === id
    const cat = this.cats.find((c) => c.age === id);

    if (!cat) {
      throw new HttpException('Cat not found', HttpStatus.NOT_FOUND);
    }

    return cat;
  }
}

