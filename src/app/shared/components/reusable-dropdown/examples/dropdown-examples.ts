// Example usage of ReusableDropdownComponent

import { ReusableDropdownConfig } from '../models/reusable-dropdown.model';

// Example 1: Simple string array
export const stringDropdownExample = (): ReusableDropdownConfig<string> => {
  return {
    title: 'Select Option',
    options: ['Option 1', 'Option 2', 'Option 3'],
    placeholder: 'Choose an option'
  };
};

// Example 2: Object array with label and value keys
export const objectDropdownExample = (): ReusableDropdownConfig<{id: number, name: string, code: string}> => {
  const users = [
    { id: 1, name: 'John Doe', code: 'JD001' },
    { id: 2, name: 'Jane Smith', code: 'JS002' },
    { id: 3, name: 'Bob Johnson', code: 'BJ003' }
  ];

  return {
    title: 'Select User',
    options: users,
    labelKey: 'name',
    valueKey: 'id',
    allowClear: true,
    clearText: 'No User Selected'
  };
};

// Example 3: Status dropdown (like approval status)
export const statusDropdownExample = (): ReusableDropdownConfig<{value: string | null, label: string}> => {
  const statusOptions = [
    { value: null, label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'pending', label: 'Pending' }
  ];

  return {
    title: 'Filter by Status',
    options: statusOptions,
    labelKey: 'label',
    valueKey: 'value',
    customClasses: ['min-w-[140px]']
  };
};

// Example 4: Complex object with nested properties
export const complexObjectExample = (): ReusableDropdownConfig<{
  id: string,
  profile: {
    firstName: string,
    lastName: string
  },
  department: string,
  active: boolean
}> => {
  const employees = [
    {
      id: 'emp001',
      profile: { firstName: 'Alice', lastName: 'Wilson' },
      department: 'Engineering',
      active: true
    },
    {
      id: 'emp002', 
      profile: { firstName: 'Mark', lastName: 'Davis' },
      department: 'Marketing',
      active: false
    }
  ];

  return {
    title: 'Select Employee',
    options: employees,
    // For complex objects, you might need custom label handling in the component
    // or prepare the data beforehand with proper label/value structure
    labelKey: 'department', // This would show department names
    valueKey: 'id'
  };
};

/*
Usage in component:

// In your component.ts file:
export class MyComponent {
  // String dropdown
  stringDropdownConfig = stringDropdownExample();
  
  // Object dropdown  
  userDropdownConfig = objectDropdownExample();
  
  // Status dropdown
  statusDropdownConfig = statusDropdownExample();

  // Handle selection
  onStringSelected(selectedValue: string | null): void {
    console.log('Selected string:', selectedValue);
  }

  onUserSelected(selectedUser: {id: number, name: string, code: string} | null): void {
    console.log('Selected user:', selectedUser);
    if (selectedUser) {
      console.log('User ID:', selectedUser.id);
      console.log('User Name:', selectedUser.name);
    }
  }

  onStatusSelected(selectedStatus: {value: string | null, label: string} | null): void {
    console.log('Selected status:', selectedStatus?.value);
  }
}

// In your component.html file:
<app-reusable-dropdown
  [config]="stringDropdownConfig"
  (onTap)="onStringSelected($event)">
</app-reusable-dropdown>

<app-reusable-dropdown
  [config]="userDropdownConfig"
  (onTap)="onUserSelected($event)">
</app-reusable-dropdown>

<app-reusable-dropdown
  [config]="statusDropdownConfig"
  (onTap)="onStatusSelected($event)">
</app-reusable-dropdown>

// With reactive forms:
<app-reusable-dropdown
  [config]="statusDropdownConfig"
  formControlName="status"
  (onTap)="onStatusSelected($event)">
</app-reusable-dropdown>
*/