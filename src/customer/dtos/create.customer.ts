import { IsNotEmpty, IsNumber, isNumber, IsString } from 'class-validator'

export class CreateCustomer{
    @IsNotEmpty()
    @IsString()
    name:string;

    @IsNotEmpty()
    @IsNumber()
    age:Number;
}


