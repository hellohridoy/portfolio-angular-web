import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Certificate } from '../../core/models/portfolio.models';
import { PortfolioApiService } from '../../core/services/portfolio-api.service';

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './certificates.component.html',
  styleUrl: './certificates.component.scss'
})
export class CertificatesComponent implements OnInit {
  certificates: Certificate[] = [];
  issuer = '';
  search = '';
  issuers: string[] = [];
  selected: Certificate | null = null;

  constructor(private readonly api: PortfolioApiService) {}

  ngOnInit(): void {
    this.loadCertificates();
  }

  loadCertificates(): void {
    this.api.getCertificates(0, 40, this.search, this.issuer).subscribe(res => {
      this.certificates = res.content;
      this.issuers = [...new Set(res.content.map(x => x.issuer).filter(Boolean))] as string[];
    });
  }

  openPreview(cert: Certificate): void {
    this.selected = cert;
  }

  closePreview(): void {
    this.selected = null;
  }

  downloadCertificate(id: number): void {
    this.api.downloadCertificate(id);
  }

  downloadAll(): void {
    this.api.downloadAllCertificates();
  }
}
