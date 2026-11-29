import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { profile } from './portfolio.data';

@Component({
    selector: 'app-contact',
    imports: [FormsModule],
    template: `
    <section id="contact" class="section contact-section">
      <div class="shell contact-grid">

        <div>
          <p class="eyebrow">
            <span></span> 07 / CONTACT
          </p>

          <h2>Let's build something <em>together.</em></h2>

          <p class="section-copy">
            Interested in my work? I'm happy to connect
            with software development teams, recruiters
            and businesses.
          </p>

          <div class="contact-method">
            <span class="contact-icon">&#64;</span>

            <div>
              <small>EMAIL ME</small>
              <a [href]="'mailto:' + profile.email">
                {{ profile.email }}
              </a>
            </div>

            <button
              class="icon-btn"
              type="button"
              (click)="copy()"
              aria-label="Copy email address"
              title="Copy email">
              {{ copied() ? '✓' : '⧉' }}
            </button>
          </div>

          <div class="contact-method">
            <span class="contact-icon">☎</span>

            <div>
              <small>PHONE</small>
              <a [href]="'tel:' + profile.phone.replace(' ', '')">
                {{ profile.phone }}
              </a>
            </div>
          </div>

          <div class="contact-method">
            <span class="contact-icon">⌖</span>

            <div>
              <small>LOCATION</small>
              <span>{{ profile.location }}</span>
            </div>
          </div>

          <p class="muted" role="status">
            {{ copyStatus() }}
          </p>
        </div>

        <form
          #form="ngForm"
          class="panel contact-form"
          (ngSubmit)="submit(form)">

          <h3>Send a message</h3>

          <p class="muted">
            Have a job opportunity, project idea, or question?
            Send me a message directly.
          </p>

          <div class="form-row">

            <label>
              Full name
              <input
                name="name"
                [(ngModel)]="model.name"
                required
                minlength="2"
                maxlength="100"
                placeholder="Your name"
                autocomplete="name">
            </label>

            <label>
              Email address
              <input
                type="email"
                name="email"
                [(ngModel)]="model.email"
                required
                email
                maxlength="254"
                placeholder="you@example.com"
                autocomplete="email">
            </label>

          </div>

          <label>
            Subject
            <input
              name="subject"
              [(ngModel)]="model.subject"
              required
              minlength="3"
              maxlength="150"
              placeholder="Job opportunity, project, or hello">
          </label>

          <label>
            Message
            <textarea
              name="message"
              [(ngModel)]="model.message"
              required
              minlength="10"
              maxlength="3000"
              rows="5"
              placeholder="Tell me what you have in mind...">
            </textarea>
          </label>

          <!-- Spam protection -->
          <div class="honeypot" aria-hidden="true">
            <label>
              Website
              <input
                name="_gotcha"
                [(ngModel)]="model.website"
                tabindex="-1"
                autocomplete="off">
            </label>
          </div>

          @if (form.submitted && form.invalid) {
            <p class="form-status error" role="alert">
              Please enter a valid name, email, subject
              and message (at least 10 characters).
            </p>
          }

          <button
            class="button primary"
            type="submit"
            [disabled]="busy()">

            {{ busy() ? 'Sending...' : 'Send message' }}

            <span aria-hidden="true">↗</span>
          </button>

          @if (status()) {
            <p
              class="form-status"
              [class.error]="error()"
              role="status">
              {{ status() }}
            </p>
          }

        </form>

      </div>
    </section>
  `
})

export class ContactComponent {

    profile = profile;

    private readonly formEndpoint =
        'https://formspree.io/f/moedzbzj';

    model = {
        name: '',
        email: '',
        subject: '',
        message: '',
        website: ''
    };

    busy = signal(false);
    status = signal('');
    error = signal(false);
    copied = signal(false);
    copyStatus = signal('');

    async copy() {
        try {
            await navigator.clipboard.writeText(profile.email);

            this.copied.set(true);
            this.copyStatus.set('Email copied.');

        } catch {
            this.copyStatus.set(
                'Copy is unavailable. Select the email address manually.'
            );
        }
    }

    async submit(form: NgForm) {

        if (this.busy()) {
            return;
        }

        this.status.set('');
        this.error.set(false);

        if (form.invalid) {
            return;
        }

        this.busy.set(true);

        try {

            const response = await fetch(this.formEndpoint, {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },

                body: JSON.stringify({
                    name: this.model.name.trim(),
                    email: this.model.email.trim(),
                    subject: this.model.subject.trim(),
                    message: this.model.message.trim(),
                    _gotcha: this.model.website
                })
            });

            if (!response.ok) {

                if (response.status === 429) {
                    throw new Error(
                        'Too many requests. Please try again later.'
                    );
                }

                throw new Error(
                    'Unable to send your message. Please try again or email me directly.'
                );
            }

            this.status.set(
                'Thank you! Your message has been submitted successfully.'
            );

            form.resetForm({
                name: '',
                email: '',
                subject: '',
                message: '',
                website: ''
            });

        } catch (e) {

            this.error.set(true);

            this.status.set(
                e instanceof Error
                    ? e.message
                    : 'Something went wrong. Please try again.'
            );

        } finally {

            this.busy.set(false);

        }
    }
}    