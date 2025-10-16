import { Body, Controller, Get, Post } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomer } from './dtos/create.customer';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Get()
  getinformation() {
    return this.customerService.getAllCustomer();
  }

  @Post()
  addCustomer(@Body() CreateCustomerDto: CreateCustomer) {
    return this.customerService.createCustomer(CreateCustomerDto);
  }
}
