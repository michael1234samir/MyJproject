import { Component, OnInit, signal } from '@angular/core';
import { competition } from '../../IData';
import { JeServiceTs } from '../je-service.ts';

@Component({
  imports: [],
  selector: 'app-managecomps',
  styleUrl: './managecomps.css',
  templateUrl: './managecomps.html',
})
export class Managecomps implements OnInit {
  comps = signal<competition[]>([]);
  constructor(private myservice: JeServiceTs) {}
  ngOnInit(): void {
    this.myservice.getallcompetitions().subscribe({
      next: (res) => {
        this.comps.set(res);
      },
    });
  }
  index = signal<boolean>(false);
  close() {
    if (this.index() == false) {
      // this.myservice.closecomp();
    } else {
    }
    this.index.update((v) => !v);
  }
}
