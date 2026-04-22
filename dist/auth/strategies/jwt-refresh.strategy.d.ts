import { Strategy } from 'passport-jwt';
declare const JwtRefreshStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithoutRequest] | [opt: import("passport-jwt").StrategyOptionsWithRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtRefreshStrategy extends JwtRefreshStrategy_base {
    constructor();
    validate(payload: {
        sub: number;
        login: string;
        role: 'ADMIN' | 'CLIENT';
    }): Promise<{
        sub: number;
        login: string;
        role: "ADMIN" | "CLIENT";
    }>;
}
export {};
