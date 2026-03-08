import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor, TitleCasePipe } from '@angular/common';  // ← TitleCasePipe
import { FormsModule } from '@angular/forms';
import { WordsService } from '../../services/words.service';
import { Word } from '../../models/word.model';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterLink } from '@angular/router';


type QuestionType = 'mc' | 'input';
interface MCOption { label: string; correct: boolean; }
interface Question { type: QuestionType; prompt: string; correct: Word; options?: MCOption[]; }

@Component({
  selector: 'app-exam',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, TitleCasePipe, RouterLink],  // ← añade TitleCasePipe
  templateUrl: './exam.component.html',
  styleUrls: ['./exam.component.css']
})
export class ExamComponent implements OnInit {
  category = '';
  pool: Word[] = [];
  questions: Question[] = [];
  index = 0;
  selected?: MCOption;
  typed = '';
  checked = false;
  correctCount = 0;
  answered: { q: Question; ok: boolean; user?: string }[] = [];

constructor(
    private route: ActivatedRoute,
    public router: Router,
    private wordsService: WordsService
  ) {}
  ngOnInit() {
    this.category = this.route.snapshot.params['name'];
    // si tu WordsService devuelve arrays (como has dejado), usa directo:
    this.pool = this.wordsService.getWordsByCategory(this.category);
    this.questions = this.buildQuestions(this.pool);
  }

 


  // --- Utilidades ---
  shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  stripTones(s: string): string {
    // Normaliza pinyin con/ sin tonos para comparar
    return s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // quita diacríticos
      .replace(/\s+/g, '')
      .toLowerCase();
  }

  buildQuestions(words: Word[]): Question[] {
    const qs: Question[] = [];
    const shuffled = this.shuffle(words);
    for (let i = 0; i < shuffled.length; i++) {
      const w = shuffled[i];

      // Alternar tipo: par -> test, impar -> input
      const type: QuestionType = i % 2 === 0 ? 'mc' : 'input';

      if (type === 'mc') {
        // Construir opciones (hasta 4)
        const distractors = this.shuffle(
          words.filter(x => x !== w)
        ).slice(0, Math.max(1, Math.min(3, words.length - 1)));

        const optionsRaw = [w, ...distractors];
        const options: MCOption[] = optionsRaw.map(x => ({
          label: `${x.hanzi} / ${x.pinyin}`,
          correct: x === w
        }));

        qs.push({
          type: 'mc',
          prompt: `¿Cuál es la forma correcta de "${w.spanish}"?`,
          correct: w,
          options: this.shuffle(options)
        });
      } else {
        // input: dar hanzi, pedir pinyin
        qs.push({
          type: 'input',
          prompt: `Escribe el pinyin para: ${w.hanzi}`,
          correct: w
        });
      }
    }
    return qs;
  }

  get q(): Question { return this.questions[this.index]; }
  get progress(): string { return `${this.index + 1} / ${this.questions.length}`; }

  // --- Interacción ---
  choose(opt: MCOption) {
    if (this.checked) return;
    this.selected = opt;
  }

  check() {
    if (this.checked) return;
    let ok = false;

    if (this.q.type === 'mc') {
      ok = !!this.selected?.correct;
    } else {
      const expected = this.stripTones(this.q.correct.pinyin);
      const user = this.stripTones(this.typed);
      ok = user === expected;
    }

    this.answered.push({
      q: this.q,
      ok,
      user: this.q.type === 'input' ? this.typed : this.selected?.label
    });

    if (ok) this.correctCount++;
    this.checked = true;
  }

  next() {
    if (!this.checked) return;
    this.index++;
    this.selected = undefined;
    this.typed = '';
    this.checked = false;
  }

  restart() {
    this.index = 0;
    this.selected = undefined;
    this.typed = '';
    this.checked = false;
    this.correctCount = 0;
    this.answered = [];
    this.questions = this.buildQuestions(this.pool);
  }

  // Repetir sólo fallos
  retryWrong() {
    const wrongWords = this.answered.filter(a => !a.ok).map(a => a.q.correct);
    if (wrongWords.length === 0) return this.restart();
    this.pool = wrongWords;
    this.restart();
  }
}