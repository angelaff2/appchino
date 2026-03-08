import { Component, OnInit } from '@angular/core';
import { NgIf, TitleCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WordsService } from '../../services/words.service';
import { Word } from '../../models/word.model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-study',
  standalone: true,
  imports: [NgIf, TitleCasePipe, RouterLink],
  templateUrl: './study.component.html',
  styleUrls: ['./study.component.css']
})
export class StudyComponent implements OnInit {

  category = '';
  words: Word[] = [];
  index = 0;
  showBack = false;

  // ⭐ MODO DE ESTUDIO
  studyMode: 'es-first' | 'zh-first' | 'only-zh' = 'es-first';

  shuffleMode = false;

  constructor(
    private route: ActivatedRoute,
    public router: Router,

    private wordsService: WordsService
  ) {}

  
ngOnInit() {
    this.category = this.route.snapshot.params['name'];
    this.words = this.wordsService.getWordsByCategory(this.category);

    if (this.shuffleMode) this.shuffleWords();
  }

  // ⭐ FUNCIONES DE SHUFFLE
  shuffleWords() {
    this.words = [...this.words].sort(() => Math.random() - 0.5);
    this.index = 0;
    this.showBack = false;
  }

  toggleShuffle() {
    this.shuffleMode = !this.shuffleMode;
    if (this.shuffleMode) this.shuffleWords();
  }

  // ⭐ FRONT SEGÚN MODO
  get front(): string {
    const w = this.words[this.index];
    if (!w) return '';

    switch (this.studyMode) {
      case 'es-first': return w.spanish;
      case 'zh-first': return `${w.hanzi} (${w.pinyin})`;
      case 'only-zh': return w.hanzi;
    }
  }

  // ⭐ BACK SEGÚN MODO
  get back(): string {
    const w = this.words[this.index];
    if (!w) return '';

    switch (this.studyMode) {
      case 'es-first': return `${w.hanzi} — ${w.pinyin}`;
      case 'zh-first': return w.spanish;
      case 'only-zh': return `${w.pinyin} — ${w.spanish}`;
    }
  }

  flip() { this.showBack = !this.showBack; }

  next() {
    this.index = (this.index + 1) % this.words.length;
    this.showBack = false;
  }

  prev() {
    this.index = (this.index - 1 + this.words.length) % this.words.length;
    this.showBack = false;
  }
}
