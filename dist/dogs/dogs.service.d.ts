export interface Dog {
    name: string;
    age: number;
    breed: string;
}
export declare class DogsService {
    private readonly dogs;
    create(dog: Dog): void;
    findAll(): Dog[];
}
