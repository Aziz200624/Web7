import { DogsService, Dog } from './dogs.service';
export declare class DogsController {
    private readonly dogsService;
    constructor(dogsService: DogsService);
    create(dog: Dog): void;
    findAll(): Dog[];
}
