import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import {NgIf, NgOptimizedImage} from '@angular/common';
import {ClientModel} from "../../../model/clientInformation.model";


@Component({
  selector: 'app-client-information-card',
  standalone: true,
  imports: [NgOptimizedImage, NgIf], // using ngSrc in template
  templateUrl: './client-information-card.component.html',
  styleUrls: ['./client-information-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientInformationCardComponent {
  @Input() clientInformation: ClientModel | null = null;

  get websiteUrl(): string | null {
    const raw = this.clientInformation?.clientWebsite?.trim();
    if (!raw) return null;
    return raw.startsWith('https://') || raw.startsWith('https://') ? raw : `https://${raw}`;
  }
}
