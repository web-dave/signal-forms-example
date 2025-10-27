import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

import {
  form,
  required,
  validate,
  validateAsync,
  validateHttp,
  submit,
  Field,
  minLength,
  customError,
  FormUiControl,
  FormValueControl,
  FormCheckboxControl,
} from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Field, JsonPipe, FormsModule],
  templateUrl: './app.html',
})
export class App {
  user = signal({
    fname: 'schmaiki',
    lname: '',
    country: '',
    subject: '',
  });
  contactForm = form(this.user, (fieldPath) => {
    required(fieldPath.fname);
    required(fieldPath.lname);
    minLength(fieldPath.fname, 3);
    validate(fieldPath.fname, (context) => {
      const test = context.value().includes('q');
      return !!test ? customError({ kind: 'noQ', message: 'No Q Allowed!' }) : null;
    });
  });

  save() {
    console.log(this.contactForm);
    submit(this.contactForm, async (form) => {
      const foo = await fetch('');
      return null;
    });
  }
}
