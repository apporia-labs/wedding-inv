"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { type Resolver, useForm } from "react-hook-form";
import { ALLERGY_OPTIONS } from "@/constants/allergies";
import { COPY } from "@/lib/copy";
import { formatWeddingDate } from "@/lib/utils";
import { createRSVPSchema, type RSVPFormValues } from "@/lib/validators/rsvp";
import { useRSVP } from "@/hooks/useRSVP";
import type {
  InvitationConfig,
  InvitationRenderMode,
} from "@/types/invitation";
import type { AllergyOption, RSVPData, RSVPStatus } from "@/types/rsvp";

interface RSVPSectionProps {
  invitation: InvitationConfig;
  mode: InvitationRenderMode;
}

export function RSVPSection({ invitation, mode }: RSVPSectionProps) {
  const schema = createRSVPSchema(invitation.rsvpMaxGuests);
  const { state, submit } = useRSVP({ mode, slug: invitation.slug });
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
  } = useForm<RSVPFormValues>({
    resolver: zodResolver(schema) as Resolver<RSVPFormValues>,
    defaultValues: {
      status: "attending",
      guestCount: 1,
      allergies: [],
    },
  });

  async function onSubmit(values: RSVPFormValues) {
    const payload: RSVPData = {
      invitationId: invitation.slug,
      fullName: values.fullName,
      status: values.status as RSVPStatus,
      guestCount: values.guestCount,
      phone: values.phone,
      email: values.email,
      note: values.note,
      allergies: values.allergies as AllergyOption[] | undefined,
    };

    await submit(payload);
  }

  return (
    <section className="inv-section" data-section="rsvp">
      <div className="inv-section-heading">
        <span>Yanıtınız</span>
        <h2>{COPY.rsvp.sectionTitle}</h2>
        <p>{COPY.rsvp.subtitle} Lütfen katılım durumunuzu bildirin.</p>
      </div>

      <form className="inv-rsvp-form" onSubmit={handleSubmit(onSubmit)}>
        {state.message && (
          <div className={`inv-rsvp-message inv-rsvp-message--${state.status}`}>
            <p>{state.message}</p>
            {state.status === "demo" && (
              <Link href="/fiyatlar">Siz de böyle bir davetiye ister misiniz? →</Link>
            )}
          </div>
        )}

        <label>
          <span>Ad Soyad *</span>
          <input autoComplete="name" {...register("fullName")} />
          {errors.fullName && <small>{errors.fullName.message}</small>}
        </label>

        <fieldset>
          <legend>Katılım Durumu *</legend>
          <label>
            <input type="radio" value="attending" {...register("status")} />
            <span>{COPY.rsvp.attending}</span>
          </label>
          <label>
            <input type="radio" value="not_attending" {...register("status")} />
            <span>{COPY.rsvp.notAttending}</span>
          </label>
          {errors.status && <small>{errors.status.message}</small>}
        </fieldset>

        <label>
          <span>Kişi Sayısı *</span>
          <input
            inputMode="numeric"
            max={invitation.rsvpMaxGuests ?? undefined}
            min={1}
            type="number"
            {...register("guestCount")}
          />
          {errors.guestCount && <small>{errors.guestCount.message}</small>}
        </label>

        {invitation.rsvpShowPhone && (
          <label>
            <span>Telefon</span>
            <input autoComplete="tel" inputMode="tel" {...register("phone")} />
            {errors.phone && <small>{errors.phone.message}</small>}
          </label>
        )}

        {invitation.rsvpShowEmail && (
          <label>
            <span>E-posta</span>
            <input autoComplete="email" inputMode="email" {...register("email")} />
            {errors.email && <small>{errors.email.message}</small>}
          </label>
        )}

        {invitation.rsvpShowAllergy && (
          <fieldset className="inv-rsvp-allergies">
            <legend>Beslenme tercihleri / Alerjiler</legend>
            {ALLERGY_OPTIONS.map((option) => (
              <label key={option.id}>
                <input type="checkbox" value={option.id} {...register("allergies")} />
                <span>{option.label}</span>
              </label>
            ))}
          </fieldset>
        )}

        <label>
          <span>Mesaj / Not</span>
          <textarea rows={4} {...register("note")} />
        </label>

        {invitation.rsvpDeadline && (
          <p className="inv-rsvp-deadline">
            Son yanıt tarihi: {formatWeddingDate(invitation.rsvpDeadline)}
            {"'e kadar"}
          </p>
        )}

        <button className="inv-primary-button" disabled={isSubmitting} type="submit">
          {COPY.rsvp.submitButton}
        </button>
      </form>
    </section>
  );
}
