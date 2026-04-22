export interface Cat {
    name: string;
    age: number;
    breed: string;
}
export declare class CatsService {
    private readonly cats;
    create(cat: Cat): void;
    findAll(): Cat[];
    findOne(id: number): Cat;
}
