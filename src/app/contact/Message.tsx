"use client";
import { company } from "@/data/contact";
import s from "./contact.module.css";

function choice(label: string, options: string[]) {
  return (
    <label>
      {label}
      <select name={label} defaultValue="">
        <option value="">Choose an option</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export default function Message() {
  return (
    <form
      className={s.form}
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const lines = ["Hello Cycling Tours Morocco,", ""];
        fields.forEach((value, key) => {
          const v = String(value).trim();
          if (v) lines.push(key + ": " + v);
        });
        const body = encodeURIComponent(lines.join("\n"));
        const channel = (
          event.nativeEvent as SubmitEvent
        ).submitter?.getAttribute("value");
        if (channel === "email")
          window.location.href =
            "mailto:" +
            company.email +
            "?subject=Cycling%20trip%20enquiry&body=" +
            body;
        else
          window.open(
            company.whatsapp + "?text=" + body,
            "_blank",
            "noopener,noreferrer",
          );
      }}
    >
      <h2>Your trip enquiry</h2>
      <p>
        Only your name is required. Share what you know so far, or just ask a
        question.
      </p>
      <fieldset>
        <legend>01　Your details</legend>
        <div className={s.fields}>
          <label>
            Full name *
            <input
              required
              pattern=".*\S.*"
              name="Name"
              autoComplete="name"
              maxLength={80}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="Email"
              autoComplete="email"
              maxLength={100}
            />
          </label>
          <label>
            Phone or WhatsApp
            <input
              type="tel"
              name="Phone"
              autoComplete="tel"
              placeholder="+212 …"
              maxLength={30}
            />
          </label>
          <label>
            Country
            <input name="Country" autoComplete="country-name" maxLength={60} />
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>02　Your ride</legend>
        <div className={s.fields}>
          {choice("Enquiry", [
            "Tour availability",
            "Private trip",
            "Tailor-made trip",
            "Bike rental",
            "Existing booking",
            "General question",
          ])}
          {choice("Cycling style", [
            "MTB",
            "E-MTB",
            "Gravel",
            "Road cycling",
            "Enduro",
            "Mixed styles",
            "Help me choose",
          ])}
          {choice("Destination", [
            "Atlas Mountains",
            "Imlil",
            "Toubkal",
            "Agafay",
            "Marrakech",
            "Essaouira",
            "Atlantic Coast",
            "Anti Atlas",
            "Desert",
            "Multiple regions",
            "Open to suggestions",
          ])}
          {choice("Riding level", [
            "Beginner",
            "Intermediate",
            "Advanced",
            "Expert",
            "Mixed group",
          ])}
          <label>
            Preferred start
            <input type="date" name="Start date" />
          </label>
          <label>
            Number of days
            <input type="number" min="1" name="Days" placeholder="e.g. 5" />
          </label>
          <label>
            Number of riders
            <input type="number" min="1" name="Riders" placeholder="e.g. 2" />
          </label>
          {choice("Bike rental", [
            "Rent bikes",
            "Bring our own",
            "Some rentals",
            "Need advice",
          ])}
        </div>
      </fieldset>
      <label>
        Your message
        <textarea
          name="Message"
          maxLength={700}
          rows={4}
          placeholder="Tell us the tour name, flexible dates, budget or any questions."
        />
      </label>
      <div className={s.actions}>
        <button type="submit" value="whatsapp">
          Open WhatsApp
        </button>
        <button type="submit" value="email">
          Open email
        </button>
      </div>
      <p>Review your enquiry and press Send in WhatsApp or your email app.</p>
    </form>
  );
}
