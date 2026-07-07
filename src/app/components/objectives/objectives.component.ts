import { Component, input } from '@angular/core';
import { LevelObjective } from '../../types/level-objective.interface';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-objectives',
  imports: [NgClass],
  templateUrl: './objectives.component.html',
  styleUrl: './objectives.component.scss',
})
export class ObjectivesComponent {

  objectives = input.required<LevelObjective[]>();

}
