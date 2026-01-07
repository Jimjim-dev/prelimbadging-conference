import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-our-partners',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './our-partners.html',
  styleUrls: ['./our-partners.css']
})
export class OurPartnersComponent {
  partners = [
    {
      company: 'Microsoft',
      trademark: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png',
      sponsorship: 'Platinum',
      website: 'https://commons.wikimedia.org/wiki/File:Microsoft_logo.svg'
    },
    {
      company: 'Apple, Inc.',
      trademark: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
      sponsorship: 'Gold',
      website: 'https://www.apple.com'
    },
    {
      company: 'Amazon',
      trademark: 'https://upload.wikimedia.org/wikipedia/commons/0/06/Amazon_2024.svg',
      sponsorship: 'Silver',
      website: 'https://www.amazon.com'
    },
    {
      company: 'Google, Inc.',
      trademark: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png',
      sponsorship: 'Bronze',
      website: 'https://www.google.com'
    }
  ];
}
