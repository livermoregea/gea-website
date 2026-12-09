import Image from "next/image";
import LeadershipPhotoNotice, { ProtectedLeadershipPhoto } from "@/components/LeadershipPhotoNotice";
import { createClient } from "@/lib/supabase/server";
import { getRoleLabel } from "@/lib/roles";
import { loadLeadershipRoles } from "@/lib/leadership-roles";

export const revalidate = 0;

type Member = {
  role: string;
  name: string;
  contact_email: string | null;
  bio: string | null;
  photo_url: string | null;
  display_order: number;
};

type FormerMember = Pick<Member, "role" | "name" | "photo_url"> & {
  id: string;
  school_year: string;
};

const photoBucket = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL("/storage/v1/object/public/leadership-photos/", process.env.NEXT_PUBLIC_SUPABASE_URL).href
  : null;

function LeadershipPhoto({ src, alt, sizes, eager = false }: {
  src: string;
  alt: string;
  sizes: string;
  eager?: boolean;
}) {
  const loading = eager ? "eager" : "lazy";
  if (photoBucket && src.startsWith(photoBucket) && !/[?#]/.test(src)) {
    return <Image src={src} alt={alt} fill sizes={sizes} loading={loading} draggable={false} className="object-cover" />;
  }
  // Keep older photos from external hosts usable with their original URLs.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading={loading} decoding="async" draggable={false} className="h-full w-full object-cover" />;
}

export default async function LeadershipPage() {
  const supabase = await createClient();
  const [{ data: members }, { data: formerMembers }, { roles }] = await Promise.all([
    supabase.from("leadership_members").select("role, name, contact_email, bio, photo_url, display_order"),
    supabase.from("leadership_history").select("id, school_year, role, name, photo_url").order("school_year", { ascending: false }).order("display_order"),
    loadLeadershipRoles(supabase),
  ]);
  const memberByRole = new Map<string, Member>((members ?? []).map((m: Member) => [m.role, m]));
  const orderedRoles = roles.filter((role) => role.active).sort((a, b) => {
    const aOrder = memberByRole.get(a.slug)?.display_order ?? a.display_order;
    const bOrder = memberByRole.get(b.slug)?.display_order ?? b.display_order;
    return aOrder - bOrder;
  });
  return (
    <LeadershipPhotoNotice>
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Student Leadership</p>
      <h1 className="mt-2 font-display text-2xl font-medium text-forest sm:text-3xl md:text-4xl">
        GEA Leadership Board
      </h1>
      <a
        href="#team-photo"
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-sm border border-forest/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-forest transition hover:border-forest hover:bg-forest/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
      >
        Jump to team photo
      </a>

      <div className="dim-divider my-8" />

      <div id="roles" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {orderedRoles.map((role, index) => {
          const member = memberByRole.get(role.slug);

          return (
            <div
              key={role.slug}
              className="flex flex-col overflow-hidden rounded-sm bg-forest/[0.03] ring-1 ring-forest/5"
            >
              {member?.photo_url ? (
                <div className="border-b border-forest/10 bg-paper/70">
                  <ProtectedLeadershipPhoto className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-forest/[0.02]">
                    <LeadershipPhoto
                      src={member.photo_url}
                      alt={member.name}
                      sizes="(min-width: 1280px) 296px, (min-width: 1024px) calc((100vw - 80px) / 3), (min-width: 640px) calc((100vw - 64px) / 2), calc(100vw - 32px)"
                      eager={index === 0}
                    />
                  </ProtectedLeadershipPhoto>
                </div>
              ) : null}

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h2 className="mt-1 font-display text-base text-forest">{role.label}</h2>
                  {member ? (
                    <div className="mt-3">
                      <p className="text-sm font-medium text-graphite">{member.name}</p>
                      {member.contact_email && (
                        <p className="mt-1 text-xs text-graphite/80">
                          Contact:{" "}
                          <a
                            href={`mailto:${member.contact_email}`}
                            className="text-forest underline decoration-gold underline-offset-4"
                          >
                            {member.contact_email}
                          </a>
                        </p>
                      )}
                      {member.bio && (
                        <p className="mt-1 text-xs leading-relaxed text-graphite/80">{member.bio}</p>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <figure id="team-photo" className="mx-auto mt-14 max-w-5xl scroll-mt-24">
        <ProtectedLeadershipPhoto className="overflow-hidden rounded-sm ring-1 ring-forest/10">
          <Image
            src="/images/leadership/Team2026.jpg"
            alt="The 2026 GEA leadership team holding the Green Engineering Academy banner"
            width={5574}
            height={3716}
            sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1072px) calc(100vw - 48px), 1024px"
            className="h-auto w-full"
            draggable={false}
          />
        </ProtectedLeadershipPhoto>
        <figcaption className="mt-3 text-center font-mono text-xs uppercase tracking-[0.15em] text-graphite/80">
          2026 Leadership Team
        </figcaption>
      </figure>

      {formerMembers && formerMembers.length > 0 ? (
        <section className="mt-14 border-t border-forest/10 pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Former Leadership</p>
          <h2 className="mt-2 font-display text-2xl text-forest sm:text-3xl">Past leadership teams</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite/80">
            A record of the students who helped lead GEA in previous school years.
          </p>
          <div className="mt-6 space-y-8">
            {Array.from(new Set((formerMembers as FormerMember[]).map((member) => member.school_year))).map((schoolYear) => (
              <div key={schoolYear}>
                <h3 className="font-display text-xl text-forest">{schoolYear}</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {(formerMembers as FormerMember[]).filter((member) => member.school_year === schoolYear).map((member) => (
                    <div key={member.id} className="flex items-center gap-3 rounded-sm bg-forest/[0.03] p-4 ring-1 ring-forest/5">
                      <div className="flex aspect-[4/5] w-12 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-forest/10 bg-paper">
                        {member.photo_url ? (
                          <ProtectedLeadershipPhoto className="relative h-full w-full">
                            <LeadershipPhoto src={member.photo_url} alt={member.name} sizes="48px" />
                          </ProtectedLeadershipPhoto>
                        ) : (
                          <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent">{member.name.split(" ").filter(Boolean).map((part) => part[0]).slice(0, 2).join("")}</span>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-forest">{member.name}</p>
                        <p className="mt-1 text-xs text-graphite/80">{getRoleLabel(member.role, roles)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
    </LeadershipPhotoNotice>
  );
}
