import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-cinemax-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './cinemax-root.html',
  styleUrl: './cinemax-root.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CinemaxRoot {}
