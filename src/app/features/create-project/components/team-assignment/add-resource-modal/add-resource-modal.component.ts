import {Component, EventEmitter, Input, OnChanges, OnInit, Output, signal} from '@angular/core';
import {ModalComponent} from "../../../../../shared/components/modal/modal.component";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {ResourceModel} from "../model/resource.model";
import {AddResourceService} from "../service/add-resource.service";
import {NgForOf, NgIf} from "@angular/common";

@Component({
  selector: 'app-add-resource-modal',
  imports: [
    ModalComponent,
    ReactiveFormsModule,
    FormsModule,
    NgIf,
    NgForOf
  ],
  templateUrl: './add-resource-modal.component.html',
  styleUrl: './add-resource-modal.component.scss'
})
export class AddResourceModalComponent implements OnChanges, OnInit {
  searchTerm = signal('');
  selectedResource: ResourceModel | null = null;
  resource: ResourceModel[] = [];
  filteredResources: ResourceModel[] = [];

  @Input() show: boolean = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onAction = new EventEmitter<ResourceModel>();

  modalConfig = {
    show: false,
    title: 'Add Resource',
    showActionButton: true,
    actionLabel: 'Add'
  }

  constructor(private addResourceService: AddResourceService) {}

  ngOnInit() {
    this.loadResources();
  }

  ngOnChanges() {
    this.modalConfig.show = this.show;

    if (this.show) {
      this.selectedResource = null;
      this.searchTerm.set('');
      this.filteredResources = this.resource;
    }
  }

  loadResources() {
    this.addResourceService.getWorkLogData().subscribe(data => {
      this.resource = data;
      this.filteredResources = data;
    });
  }

  onSearchChanges(term: string) {
    this.searchTerm.set(term);

    if (term.trim() === '') {
      this.filteredResources = this.resource;
    } else {
      this.filteredResources = this.resource.filter(resource =>
        resource.userName?.toLowerCase().includes(term.toLowerCase()) ||
        resource.userId?.toString().includes(term.toLowerCase())
      );
    }
  }

  selectResource(resource: ResourceModel) {
    this.selectedResource = resource;
  }

  handleModalClose() {
    this.selectedResource = null;
    this.searchTerm.set('');
    this.filteredResources = this.resource;
    this.onClose.emit();
  }

  handleSubmit() {
    if (this.selectedResource) {
      this.onAction.emit(this.selectedResource);
      this.handleModalClose();
    }
  }
}
