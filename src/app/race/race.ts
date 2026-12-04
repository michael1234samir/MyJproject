import {
  competition,
  Makhdoom,
  AnswerDto,
  CompQuestion,
  UserComp,
  MakhdoomResponse,
} from './../../IData';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  signal,
  ViewChild,
  viewChild,
} from '@angular/core';
import { Choice, Question } from '../../IData';
import { JeServiceTs } from '../je-service.ts';
import { Competitions } from '../competitions/competitions';
import { finalize } from 'rxjs';

@Component({
  standalone: true,
  imports: [],
  selector: 'app-race',
  styleUrl: './race.css',
  templateUrl: './race.html',
})
export class Race implements OnInit, AfterViewInit {
  payload: Makhdoom = {};
  @ViewChild('textcopy') copyElement!: ElementRef<HTMLElement>;
  @ViewChild('btn1') btn1!: ElementRef<HTMLElement>;
  @ViewChild('btn2') btn2!: ElementRef<HTMLElement>;
  @ViewChild('result') result2!: ElementRef<HTMLElement>;
  competition = signal<competition | null>(null);
  /**
   *
   */

  ordered_Makdhdooms = signal<UserComp[]>([]);
  questions = signal<CompQuestion[]>([]);
  level1 = signal<string | null>('المرحلة الأولى: اقرأ وافهم');
  level2 = signal<number>(0);
  level(event: MouseEvent, level2: number) {
    console.log(this.level2());
    this.level2.set(level2);
    const event1 = event.currentTarget as HTMLElement;
    this.level1.set(event1.textContent);
    // console.log(this.level1()?.includes('المرحلة الأولى: اقرأ وافهم'));
  }
  submit12 = signal<boolean>(false);
  submit1() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.submit12.set(true);
  }
  bool = signal(false);
  copiedtext = signal(false);
  bool2 = signal(false);
  bool3 = signal(true);
  correct = signal<number>(0);
  result = signal<UserComp>({});
  constructor(private myservice: JeServiceTs) {}
  @ViewChild('seconds') seconds!: ElementRef<HTMLSpanElement>;
  @ViewChild('seconds2') seconds2!: ElementRef<HTMLSpanElement>;
  @ViewChild('minutes') minutes!: ElementRef<HTMLSpanElement>;
  @ViewChild('minutes2') minutes2!: ElementRef<HTMLSpanElement>;
  bool4 = signal<boolean>(false);
  sec2 = signal<Number>(0);
  min2 = signal<Number>(0);
  res = signal<Number>(0);
  ngAfterViewInit(): void {
    var sec2 = Number(this.seconds2.nativeElement.textContent);
    var min2 = Number(this.minutes2.nativeElement.textContent);
    this.sec2.set(sec2);
    this.min2.set(min2);
    this.res.set(min2 * 60 + sec2);
    setInterval(() => {
      if (sec2 > 0) {
        sec2--;
        this.seconds2.nativeElement.textContent = sec2.toString().padStart(2, '0');
      } else if (sec2 == 0 && min2 == 0) {
        this.bool2.set(false);
      } else if (sec2 == 0) {
        min2--;
        sec2 = 59;
      }
      this.minutes2.nativeElement.textContent = min2.toString().padStart(2, '0');
      if (sec2 == 0 && min2 == 0) {
        console.log('submited');
        this.submit(1);
      }
    }, 1000);
  }
  bgchoice = '';
  num = signal<number>(0);
  loading = signal<boolean>(false);
  selectedChoices: { [questionindex: number]: number } = {};
  choicet = signal<number>(-1);
  rate = signal<Number>(0);
  choiceb = signal<number>(-1);
  selectedchoice(questionidex: number, index: number) {
    if (this.selectedChoices[questionidex] === undefined) {
      this.num.update((num) => num + 1);
      console.log('num' + this.num());
    }
    this.choicet.set(index);
    this.bgchoice = '#05061b';
    this.selectedChoices[questionidex] = index;
    console.log(questionidex);
  }
  public usercompetition = signal<UserComp>({});
  number = signal<number>(0);
  copy() {
    const text = this.copyElement.nativeElement.innerText;
    this.copiedtext.set(true);
    navigator.clipboard.writeText(text);
  }
  ngOnInit(): void {
    this.myservice.GetCompetitionToday().subscribe({
      next: (response) => {
        this.competition.set(response);
        this.questions.set(response?.questions ?? []);
        this.myservice.getorderbytime(this.competition()?.competition_id).subscribe((e: any) => {
          this.ordered_Makdhdooms.set(e);
          console.log(e);
        });
        console.log(this.competition());
        this.myservice
          .Iscomplete(this.competition()?.competition_id! as number)
          .subscribe((e: any) => {
            console.log(e);
            this.bool4.set(e);
            if (this.bool4()) {
              this.bool3.set(false);
              this.myservice
                .getusercompetition(this.competition()?.competition_id! as number)
                .subscribe((e: any) => {
                  this.result.set(e);
                  console.log(this.result());
                  this.rate.set(((this.result().score ?? 0) / 10) * 100);
                });
            }
          });
      },
    });

    console.log(this.bool4());

    console.log(this.bool4());
    console.log(this.result());
  }
  score: number = 0;
  index = signal<number>(0);
  set(index: number) {
    this.index.set(index);
    if (index <= this.questions().length) this.boolean.set(false);
    if (index >= 0) this.boolean1.set(false);
    this.choicet.set(-1);
  }
  boolrevise = signal<boolean>(false);
  revise() {
    this.boolrevise.update((value) => !value);
  }
  boolean = signal<boolean>(false);
  boolean1 = signal<boolean>(false);
  next(index: number) {
    console.log(this.questions().length);
    if (index < this.questions().length) this.index.set(index);
    else this.boolean.set(true);
    if (index >= 0) {
      this.boolean1.set(false);
    }

    this.click1.set(true);
    this.choicet.set(-1);
    setTimeout(() => {
      this.click1.set(false);
    }, 100);
  }
  click = signal<boolean>(false);
  click1 = signal<boolean>(false);
  click2 = signal<boolean>(false);
  before(index: number) {
    if (index >= 0) this.index.set(index);
    else this.boolean1.set(true);
    if (index <= this.questions().length) {
      this.boolean.set(false);
    }
    this.click.set(true);
    setTimeout(() => {
      this.click.set(false);
    }, 1000);
    this.choicet.set(-1);
  }
  responsecount = signal<number>(0);
  ordered = signal<Makhdoom[]>([]);
  answers: AnswerDto[] = [];
  submit(number: number = 0) {
    console.log(this.selectedChoices);
    this.answers = Object.entries(this.selectedChoices).map(([questionindex, answerindex]) => ({
      Question_Index: Number(questionindex),
      answer: answerindex,
    }));
    console.log(this.num());
    this.loading.set(false);

    if (number || this.num() == this.questions().length) {
      this.myservice.getallusers().subscribe({
        next: (response) => {
          this.responsecount.set(response.length);
        },
      });
      this.myservice
        .submit(this.competition()?.competition_id! as number, this.res(), this.answers)
        .pipe(
          finalize(() => {
            this.loading.set(false);
          }),
        )
        .subscribe({
          next: (response) => {
            this.bool3.set(false);
            this.click2.set(true);
            this.result.set(response);
            this.score = this.result().score!;
            this.correct.set(response.correct_answers ?? 1 / 3);
            console.log(this.rate());
            setTimeout(() => {
              this.result2.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
            setTimeout(() => {
              this.click2.set(false);
            }, 1000);
            console.log(response);
            console.log(this.bool3());
          },
          error: (err) => {
            this.loading.set(false);
            console.log(err);
          },
        });
    }
    this.myservice.getorderbytime(this.competition()?.competition_id).subscribe({
      next: (response) => {
        this.ordered.set(response);
        console.log(this.ordered());
      },
    });
  }
  // Racers = signal<Question[]>([
  //   {
  //     QuestionBody: '«إِذَا أَرَاغَكَ الْخُطَاةُ فَمَاذَا تَفْعَلُ حَسَبَ نَصِيحَةِ الْحَكِيمِ؟»',
  //     Choices: {
  //       A: 'أ) تَمْشِي مَعَهُمْ لِتُرْشِدَهُمْ',
  //       B: 'ب) فَلاَ تَرْضَ وَامْنَعْ رِجْلَكَ عَنْ مَسَالِكِهِمْ',
  //       C: 'ج) تُجَادِلُهُمْ طَوِيلاً',
  //       D: 'د) تَسْكُتُ فَقَطْ',
  //     },
  //     CorrectChoice: 'B',
  //     ref: '«يَا ابْنِي، إِنْ أَرَاغَكَ الْخُطَاةُ فَلاَ تَرْضَ... اِمْنَعْ رِجْلَكَ عَنْ مَسَالِكِهِمْ» (أم 1: 10، 15)',
  //   },
  //   {
  //     QuestionBody:
  //       '«الْحِكْمَةُ تُنَادِي فِي الْخَارِجِ...» أَيْنَ تَرْفَعُ صَوْتَهَا كَمَا جَاءَ بِالنَّصِّ؟»',
  //     Choices: {
  //       A: 'أ) فِي الْقُصُورِ فَقَطْ',
  //       B: 'ب) فِي الأَسْوَاقِ وَعِنْدَ مَدَاخِلِ الأَبْوَابِ',
  //       C: 'ج) فِي الْبَرَارِي وَالْقِفَارِ',
  //       D: 'د) بَيْنَ الْعُلَمَاءِ سِرّاً',
  //     },
  //     CorrectChoice: 'B',
  //     ref: '«الْحِكْمَةُ تُنَادِي فِي الْخَارِجِ. فِي الشَّوَارِعِ تُعْطِي صَوْتَهَا. تَدْعُو فِي رُؤُوسِ الأَسْوَاقِ، فِي مَدَاخِلِ الأَبْوَابِ» (أم 1: 20-21',
  //   },
  // ]);

  objectEntries(obj: Choice) {
    return Object.entries(obj).map(([key, value]) => ({ key, value }));
  }
}
