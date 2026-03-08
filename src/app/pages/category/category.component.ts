import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgFor, NgIf, TitleCasePipe  } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WordsService } from '../../services/words.service';
import { Word } from '../../models/word.model';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [NgFor, FormsModule, TitleCasePipe],
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {

  category = '';
  words: Word[] = [];

  spanish = '';
  pinyin = '';
  hanzi = '';

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private wordsService: WordsService
  ) {}

  ngOnInit() {
    this.category = this.route.snapshot.params['name'];
    this.load();
  }

  load() {
    this.words = this.wordsService.getWordsByCategory(this.category);
  }

  add() {
    if (!this.spanish.trim() || !this.pinyin.trim() || !this.hanzi.trim()) return;

    const w: Word = {
      spanish: this.spanish.trim(),
      pinyin: this.pinyin.trim(),
      hanzi: this.hanzi.trim(),
      category: this.category
    };

    this.wordsService.addWord(w);
    this.spanish = this.pinyin = this.hanzi = '';
    this.load();
  }

  remove(w: Word) {
    this.wordsService.deleteWord(w);
    this.load();
  }

  goStudy() {
    this.router.navigate(['/study', this.category]);
  }

  goExam() {
    this.router.navigate(['/exam', this.category]);
  }
}
