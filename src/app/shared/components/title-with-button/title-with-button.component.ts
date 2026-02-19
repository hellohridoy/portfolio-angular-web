import {Component, OnDestroy, OnInit} from '@angular/core';
import {PageHeaderAction, PageHeaderConfig} from "../../models/title-with-button-config.model";
import {Subscription} from "rxjs";
import {TitleWithButtonService} from "../../services/title-with-button.service";

@Component({
  selector: 'app-title-with-button',
  imports: [],
  templateUrl: './title-with-button.component.html',
  styleUrl: './title-with-button.component.scss'
})
export class TitleWithButtonComponent implements OnInit, OnDestroy{
  config: PageHeaderConfig = {
    actions: []
  };
  private subscription?: Subscription;

  constructor(private titleWithButtonService: TitleWithButtonService) {}

  ngOnInit(): void {
    this.subscription = this.titleWithButtonService.config$.subscribe(data => {
      this.config = data;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  onActionClick(action: PageHeaderAction, event: Event) {
    event.stopPropagation();
    if (action.onClick) {
      action.onClick();
    }
  }
}
