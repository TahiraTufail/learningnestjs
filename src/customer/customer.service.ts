import { Injectable } from '@nestjs/common';
import { Customer } from './interfaces/customer.interfaces';
import { CreateCustomer } from './dtos/create.customer';

@Injectable()
export class CustomerService {
  private customer: Customer[] = [];

  getAllCustomer(): Customer[] {
    return this.customer;
  }

  createCustomer(createCustomer: CreateCustomer): Customer {
    const newCustomer: Customer = {
      id: Date.now(),
      ...createCustomer,
    };
    this.customer.push(newCustomer);
    return newCustomer;
  }

  

  //  createNewCustomer(id:number,name:string,age,string):Customer{
  //     const newCustomer:Customer= {
  //         id:id,
  //         name:name,
  //         age:age
  //     }
  //  }
}
