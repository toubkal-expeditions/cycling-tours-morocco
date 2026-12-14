"use client";
import {responsive} from "@/data/photos";
import { useState, useEffect, useRef, type ReactNode } from "react";
export function Gallery({ photos }: { photos: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(0);
  function move(step: number) {
    set((i) => (i + step + photos.length) % photos.length);
  }
  return (
    <>
      <div className="gallery">
        {photos.map((src, i) => (
          <button
            key={i}
            type="button"
            aria-label={"Open ride photo " + (i + 1)}
            onClick={() => {
              set(i);
              dialog.current?.showModal();
            }}
          >
            <img loading="lazy" {...responsive(src,"32vw")} alt="" />
            <span>⤢</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Ride gallery"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <img loading="lazy" src={photos[index]} alt={"Cycling photo " + (index + 1)} />
        <div>
          <button aria-label="Previous image" onClick={() => move(-1)}>
            ←
          </button>
          <button onClick={() => dialog.current?.close()}>Close</button>
          <button aria-label="Next image" onClick={() => move(1)}>
            →
          </button>
        </div>
      </dialog>
    </>
  );
}
export function Enquiry({
  children,
  tour,
}: {
  children: ReactNode;
  tour?: string;
}) {
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const form = ref.current!;
    const params = new URLSearchParams(location.search);
    const t = params.get("tour"),
      area = params.get("area");
    const trip = form.querySelector<HTMLSelectElement>("select[name=Trip]");
    if (t !== null && trip?.options[Number(t) + 1])
      trip.selectedIndex = Number(t) + 1;
    if (area) {
      const dest = form.querySelector<HTMLSelectElement>(
        "select[name=Destination]",
      );
      const opt =
        dest &&
        Array.from(dest.options).find(
          (o) => o.value.toLowerCase().replaceAll(" ", "-") === area,
        );
      if (opt) opt.selected = true;
      else form.querySelector("textarea")!.value = area;
    }
    const date = form.querySelector<HTMLInputElement>("input[type=date]");
    if (date) {
      const now = new Date();
      date.min = new Date(+now - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10);
    }
  }, []);

  const [status,setStatus]=useState("");
  const busy=status==="Sending…";

  return (
    <form
      ref={ref}
      id={tour?"dates":undefined}
      method="post"

      onSubmit={async e=>{

        e.preventDefault();

        if(busy)return;

        const form=e.currentTarget;

        const data=Object.fromEntries(
          new FormData(form)
        );

        setStatus("Sending…");

        try{

          const r=await fetch("/api/contact/",{
            method:"POST",
            headers:{
              "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
          });

          const result = await r.json().catch(() => null);

          if (!r.ok || !result?.ok) {
            const messages: Record<number,string> = {
              400: "Check your name and email address.",
              413: "Please shorten your message.",
              415: "Invalid request format.",
              429: "Please wait a minute before trying again.",
              502: "Email delivery could not be confirmed.",
              503: "The email service is unavailable."
            };

            setStatus(
              (messages[r.status] || "Unexpected server response.")
              + " (" + r.status + ")"
            );
            return;
          }

          form.reset();

          setStatus(
            "Thank you. Your enquiry was sent. We’ll reply by email."
          );

        }catch{

          setStatus(
            "Connection interrupted. Delivery unconfirmed (network). Please email info@cycling-tours-morocco.com."
          );

        }

      }}>

      {children}

      <input
        hidden
        name="Website"
        autoComplete="off"
      />

      <button
        className="btn"
        type="submit"
        disabled={busy}
      >
        {busy?"Sending…":"Send"}
      </button>

      <div
        role="status"
        style={{overflowWrap:"anywhere"}}
      >
        {status}
      </div>

    </form>
  );
}

export function PlannerLink() {
  const [path, set] = useState("/plan-your-trip/?custom=1");
  useEffect(() => {
    if (new URLSearchParams(location.search).has("area"))
      set("/plan-your-trip/" + location.search);
  }, []);
  return (
    <a className="btn" href={path}>
      Build my itinerary <b>→</b>
    </a>
  );
}
