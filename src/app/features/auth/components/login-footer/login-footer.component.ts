import {Component, input, Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import {FooterConfig} from "./footer-config";

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login-footer.component.html',
  styleUrls: ['./login-footer.component.scss']
})
export class FooterComponent {

  config = input<FooterConfig>({
    companyName: 'bractIT',
    showTerms: true,
    showPrivacy: true,
    fixed: true,
    bgColor: 'bg-white',
    textColor: 'text-gray-500'
  });

  @Input() companyName = 'bractIT';
  @Input() showTerms: boolean = true;
  @Input() showPrivacy: boolean = true;
  @Input() fixed: boolean = true;
  @Input() bgColor: string = 'bg-white';
  @Input() textColor: string = 'text-gray-500';

  currentYear: number = new Date().getFullYear();

  get footerClasses(): string {
    return `${this.fixed ? 'fixed bottom-2 left-0' : ''} w-full border-t py-4 ${this.bgColor} text-center text-xs ${this.textColor}`;
  }
}
