import {UserModel} from "../../../shared/models/user.model";
import {ClientModel} from "./clientInformation.model";

export interface projectDetails {
  projectID : number;
  projectName: string;

  captureManager?: UserModel;
  deliveryManager?: UserModel;
  BA_Lead?: UserModel;
  OA_Lead?: UserModel;
  clientInformation? : ClientModel;
  milestoneList? : projectMilestone[];
}


export interface projectMilestone {
  milestoneID : number;
  milestoneName: string;
  category: string;
  status?: string;
  billable?: string;
  totalMilestone?: number;
  currentMilestone?: number;
  projectManager?: UserModel;
  techLead?: UserModel;
  resourceCount? : number;
  startDate? : string;
  endDate? : string;
}
