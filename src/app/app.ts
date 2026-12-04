import { competition } from './../IData';
import {
  Component,
  inject,
  Input,
  OnInit,
  input,
  NgModule,
  signal,
  HostListener,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { RollOfHonor } from './roll-of-honor/roll-of-honor';
import { CompLogin } from './comp-login/comp-login';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { JeServiceTs } from './je-service.ts';
import { Makhdoom } from '../IData';
import { Comps } from './comps/comps';
import { filter } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterOutlet, RollOfHonor, CompLogin, Comps, FormsModule, CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
/**
 *
 */
export class App implements OnInit {
  private router = inject(Router);
  race = signal<boolean>(false);
  page = signal<boolean>(false);
  competition = signal<boolean>(false);
  main = signal<boolean>(false);
  comps = signal<boolean>(false);
  saintab = signal<boolean>(false);
  protected readonly title = signal('MyJProject');
  constructor(
    private myservice: JeServiceTs,
    router: Router,
  ) {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  ngOninit(): any {
    console.log('the');
  }
  mousex = signal<number>(0);
  mousey = signal<number>(0);
  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.mousex.set(event.clientX);
    this.mousey.set(event.clientY);
  }
  boolean = signal<boolean>(false);
  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    this.boolean.set(true);

    setTimeout(() => {
      this.boolean.set(false);
    }, 100);
    setTimeout(() => {
      this.boolean.set(true);
    }, 1000);

    setTimeout(() => {
      this.boolean.set(false);
    }, 1100);
  }
  goToRacePage() {
    this.router.navigate(['race']);
    this.saintab.set(false);
    this.main.set(false);
    this.page.set(false);
    this.race.set(true);
    this.comps.set(false);
    this.competition.set(false);
  }

  gotosaints() {
    this.comps.set(false);
    this.router.navigate(['saint']);
    this.main.set(false);
    this.page.set(false);
    this.race.set(false);
    this.saintab.set(true);
    this.competition.set(false);
  }

  compsfun() {
    this.router.navigate(['comps']);
    this.saintab.set(false);
    this.main.set(false);
    this.page.set(false);
    this.competition.set(false);
    this.race.set(false);
    this.comps.set(true);
  }
  goToMainPage() {
    this.comps.set(false);

    this.router.navigateByUrl('/main');
    console.log('true');
    this.main.set(true);
    this.page.set(false);
    this.race.set(false);
    this.competition.set(false);
  }
  goToCompetitionPage() {
    this.comps.set(false);

    this.router.navigate(['competition']);
    this.saintab.set(false);
    this.main.set(false);
    this.page.set(false);
    this.race.set(false);
    this.competition.set(true);
  }
  goToPage() {
    this.comps.set(false);

    this.router.navigate(['roll']);
    this.saintab.set(false);
    this.main.set(false);
    this.page.set(true);
    this.race.set(false);
    this.competition.set(false);
  }
  @Input() token?: Makhdoom | null;
  Tokens = signal<Makhdoom | null>({});
  LoginMakhdoom = signal<any>(null);
  // token: any;
  login = signal<boolean>(false);
  user = signal<boolean>(false);
  admincheck = signal<boolean>(true);
  ngOnInit() {
    this.myservice.getuser().subscribe({
      next: (res) => {
        if (res.roles == 'admin') {
          this.admincheck.set(true);
        }
        this.user.set(true);
        this.router.navigate(['race']);
      },
    });
    this.myservice.isllogedIn$.subscribe((isloggedIn) => {
      this.login.set(isloggedIn);
      if (isloggedIn) {
        this.token = this.myservice.GetDecodedToken();
        this.Tokens.set(this.token);
      } else {
        this.token = null;
        this.Tokens.set(null);
      }
    });
    this.token = this.myservice.GetDecodedToken();
  }
  logout() {
    this.myservice.logout();
    this.router.navigateByUrl('/login');

    // this.login = false;
  }
  registered: boolean = false;
  onActivate(compref: any) {
    const token = this.myservice.GetDecodedToken();
    console.log(this.token);
    if (token) {
      compref.payload = token;
    }
  }
}
