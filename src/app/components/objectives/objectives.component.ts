import { Component, input, computed, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Mode } from '../../constants/mode.enum';
import { LevelObjective } from '../../types/level-objective.interface';

@Component({
  selector: 'app-objectives',
  imports: [NgClass],
  templateUrl: './objectives.component.html',
  styleUrl: './objectives.component.scss',
})
export class ObjectivesComponent {

  readonly Mode = Mode;

  mode = input.required<Mode>();
  objectives = input.required<LevelObjective[]>();
  currentObjectiveIndex = input.required<number>();

  currentNumber = computed<number>(() => this.objectives()[this.currentObjectiveIndex()]?.n || 0);

}
