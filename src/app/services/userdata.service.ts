import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserdataService {

  dataFromComp1: string = '';
  dataFromComp2: string = '';

  constructor() { }

  setDataFromComp1(value: string) {
    this.dataFromComp1 = value;
  }

  getDataFromComp1(): string {
    return this.dataFromComp1;
  }

  setDataFromComp2(value: string) {
    this.dataFromComp2 = value;
  }

  getDataFromComp2(): string {
    return this.dataFromComp2;
  }
}
