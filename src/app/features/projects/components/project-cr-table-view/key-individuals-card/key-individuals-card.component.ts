import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { UserModel } from '../../../../../shared/models/user.model';
import {KeyIndividualsCardConfig} from "../model/key-individual-config.model";

@Component({
  selector: 'app-key-individuals-card',
  standalone: true,
  imports: [],
  templateUrl: './key-individuals-card.component.html',
  styleUrls: ['./key-individuals-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KeyIndividualsCardComponent {
  @Input() config: KeyIndividualsCardConfig | null = null;

  hasPin(v: UserModel | null | undefined): boolean {
    const pin = v?.pin as any;
    return pin !== null && pin !== undefined && String(pin).trim() !== '';
  }
}
