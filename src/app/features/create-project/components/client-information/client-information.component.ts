import { Component } from '@angular/core';
import {DataTableComponent} from "../../../../shared/components/data-table/data-table.component";
import {NgIf} from "@angular/common";
import {PrimaryButtonComponent} from "../../../../shared/components/primary-button/primary-button.component";
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {TextBoxComponent} from "../../../../shared/components/text-box/text-box.component";
import {TitleComponent} from "../../../../shared/components/title/title.component";
import {TableConfiguration} from "../../../../shared/models/table-config.model";
import {AddModalComponent} from "./add-modal/add-modal.component";
import {addPeopleModelPayload} from "./add-modal/model/add-people.model";
import {NoDataComponent} from "../../../../shared/components/no-data/no-data.component";

@Component({
  selector: 'app-client-information',
  imports: [
    AddModalComponent,
    DataTableComponent,
    NgIf,
    PrimaryButtonComponent,
    ReactiveFormsModule,
    TextBoxComponent,
    TitleComponent,
    NoDataComponent
  ],
  templateUrl: './client-information.component.html',
  styleUrl: './client-information.component.scss'
})
export class ClientInformationComponent {
  mainForm: FormGroup;
  showModal=false;
  contactPersons: addPeopleModelPayload[] = [];
  titleConfig = {
    title: 'Client Contact Persons',
  };

  constructor(private formBuilder:FormBuilder) {
    this.mainForm=this.formBuilder.group({
      ClientName:['',Validators.required],
      Program:['',Validators.required],
      Contact:['',Validators.required],
      email:['',Validators.required],
    })
  }

  noDataConfig = {
    icon: 'assets/svg/user-client.svg',
    label: 'No client contact persons yet'
  };

  tableConfig:TableConfiguration={
    columns:[
      {name:'name', label:'Name', type:'text'},
      {name:'Designation', label:'Designation', type:'text'},
      {name:'number', label:'Phone Number', type:'text'},
      {name:'email', label:'Email Address', type:'text'},
    ],
    data:[],
    actions:[
      {
        name: 'edit',
        label: 'Edit',
        icon: 'assets/svg/edit.svg',
      },
      {
        name:'delete',
        label:'Delete',
        icon:'assets/svg/delete.svg'
      }

    ],
    actionsAlign: 'right',
    rowClickable: false,
    loading: false,
    isPagination: false

  }


  addContact():void{
    this.showModal=true;
  }

  handleModalClose() {
    this.showModal=false;
  }

  handleModalSubmit(formData:addPeopleModelPayload){
    console.log("form data: ",formData)
    this.contactPersons.push(formData);

    this.tableConfig={
      ...this.tableConfig,
      data:[...this.contactPersons]
    };
    this.showModal=false;
  }

  onActionClick(event:{action :string, row:any}){
    if (event.action === 'edit') {
      console.log("edit event clicked :", event.row)
    }else if(event.action==='delete'){
      console.log("delete event clicked: ",event.row)
      this.deleteContact(event.row);
    }
  }

  private deleteContact(contactToDelete: addPeopleModelPayload) {
    const index = this.contactPersons.findIndex(contact =>
      contact.name === contactToDelete.name &&
      contact.email === contactToDelete.email &&
      contact.number === contactToDelete.number
    );

    if (index > -1) {
      this.contactPersons.splice(index, 1);
      this.tableConfig = {
        ...this.tableConfig,
        data: [...this.contactPersons]
      };
    }
  }


}
