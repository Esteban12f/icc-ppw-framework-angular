import { Component } from '@angular/core';

@Component({
  selector: 'app-home-page',
template: `
    <section>
      <h1>PPW Angular 21</h1>
      <p>Proyecto incremental listo para crecer.</p>

      <a href="/profile">Ir a Profile</a>
    </section>
  `,
})
export class HomePage {}