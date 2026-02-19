import {UserModel} from "../../../shared/models/user.model";

export interface ClientModel {
  id: number;
  clientName: string;
  clientDescription: string;
  clientAddress : string;
  clientWebsite : string;
  contactPersons : UserModel[];
}
