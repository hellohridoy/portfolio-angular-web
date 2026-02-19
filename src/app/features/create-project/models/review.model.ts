export interface ReviewProjectInfo {
  contractName: string;
  projectName: string;
  client: string;
  projectCategory: string;
  clientOrgType: string;
  status: string;
  problemStatement: string;
  valuation: number;
  assignedDate: string;
  mondayLink: string;
  jiraLink: string;
}

export interface ContactPerson {
  name?: string;
  phone?: string;
  designation?: string;
  email?: string;
}

export interface ClientInfo {
  name?: string;
  industry?: string;
  address?: string;
  website?: string;
  contacts?: ContactPerson[];
}

export interface TimelineInfo {
  tentativeStartDate?: Date;
  tentativeEndDate?: Date;
  actualStartDate?: Date;
  actualEndDate?: Date;
}

export interface keyIndividuals {
  captureManager?:string,
  captureManagerPin?:number,
  projectManger?:string,
  projectMangerPin?:number
  deliveryManager?:string,
  deliveryManagerPin?:number,
  bALead?:string,
  bALeadPin?:number,
  techLead?: string,
  techLeadPin?:number,
  qALead?:string,
  qALeadPin?:number,
}

