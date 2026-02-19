import {UserModel} from "../../../../../shared/models/user.model";

export interface KeyIndividualsCardConfig {
  title?: string;
  captureManager?: UserModel | null;
  projectManager?: UserModel | null;
  deliveryManager?: UserModel | null;
  baLead?: UserModel | null;
  techLead?: UserModel | null;
  oaLead?: UserModel | null;
}
