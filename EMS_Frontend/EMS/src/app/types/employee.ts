export interface Employee{
    id: number;
    name: string;
    email: string;
    phone: string;
    jobTitle: string;
    gender: Gender;
    departmentId: number;
    dOJ: string;
    lastWorkingDate: string;
    dOB: string;
}

export enum Gender{
    Male = 1,
    Female = 2,
    Other = 3
}