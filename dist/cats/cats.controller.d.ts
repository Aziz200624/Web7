import { CatsService, Cat } from './cats.service';
export declare class CatsController {
    private readonly catsService;
    constructor(catsService: CatsService);
    create(cat: Cat): Cat;
    findAll(): Cat[];
    findOne(id: number): Cat;
}
