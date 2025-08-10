import { Component } from '@angular/core';
import { UserdataService } from 'src/app/services/userdata.service';

@Component({
  selector: 'app-comp1',
  templateUrl: './comp1.component.html',
  styleUrls: ['./comp1.component.css']
})
export class Comp1Component {

  inputValue: string = '';

  constructor(public userdataService: UserdataService) { }

  onInputChange() {
    this.userdataService.setDataFromComp1(this.inputValue);
  }

}
