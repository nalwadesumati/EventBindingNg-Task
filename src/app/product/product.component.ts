import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';

import { todoArr } from '../shared/todo';
import { Itodo } from '../model/todo';
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
  encapsulation: ViewEncapsulation.Emulated,
})
export class ProductComponent implements OnInit {
  title = 'practice';
  isFormValid: boolean = false;
  product_name: string = 'Nokia';
  product_id: string = '123';

  skill_name: string = 'Angular';
  skill_id: string = '234';

  phoneValue!: string;
  cityValue!: string;
  usernameValue!: string;
  skillValue!: string;
  searchValue!: string;
  demoHtml: string = `
    <p class="alert alert-info">
      <strong>i love Angular</strong>
    </p>
  `;

  demoproductHtml: string = `
    <p class="alert alert-primary">
      <strong>
        Angular is a powerful, open-source front-end framework and platform,
        maintained by Google
      </strong>
    </p>
  `;

  demoHtml2: string = `<p class="alert alert-dark">23344454555</p>`;
  imageSrc: string = `https://images.unsplash.com/photo-1765871319838-87af1367e323?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDh8NnNNVmpUTFNrZVF8fGVufDB8fHx8fA%3D%3D`;

  ngOnInit(): void {
    setTimeout(() => {
      this.isFormValid = true;
    }, 3000);
  }
  //   ngOnDestroy(): void {
  //     console.log(`component destroy!!`);
  //   }

  onSearch(ele: HTMLInputElement) {
    // let val = (eve.target as HTMLInputElement).value;
    // console.log(val);
    console.log(ele.value);
    this.searchValue = ele.value;
    ele.value = '';
  }

  onSearchskill(ele: HTMLInputElement) {
    console.log(ele.value);
    this.searchValue = ele.value;
    ele.value = '';
  }

  emailValue: string = '';

  onSearchEmail(ele: HTMLInputElement): void {
    this.emailValue = ele.value;
    ele.value = '';
  }

  onSearchSkill(ele: HTMLInputElement): void {
    this.skillValue = ele.value;
    ele.value = '';
  }
  onSearchUsername(ele: HTMLInputElement): void {
    this.usernameValue = ele.value;
    ele.value = '';
  }
  onSearchPhone(ele: HTMLInputElement): void {
    this.phoneValue = ele.value;
    ele.value = '';
  }

  onSearchCity(ele: HTMLInputElement): void {
    this.cityValue = ele.value;
    ele.value = '';
  }
}
