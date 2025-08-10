import { Component } from '@angular/core';
import { UserdataService } from 'src/app/services/userdata.service';

@Component({
  selector: 'app-comp2',
  templateUrl: './comp2.component.html',
  styleUrls: ['./comp2.component.css']
})
export class Comp2Component {
  inputValue: string = '';

  constructor(public userdataService: UserdataService) { }

  onInputChange() {
    this.userdataService.setDataFromComp2(this.inputValue);
  }
}
